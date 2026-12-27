#!/usr/bin/env node
// Imports 100 synthetic resources into a temporary project and validates them.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdtemp, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

const USAGE = `Usage: node scripts/smoke-import.mjs [--scripts <dir>] [--keep]

  --scripts <dir>  Directory with import.mjs and validate.mjs (default: this one)
  --keep           Keep the temporary project for inspection`;

const COUNT = 100;
const TYPES = ['prompt', 'workflow', 'skill'];

// Each full resource uses one of these, so every kind of text appears many times.
const BODIES = {
  long: (n) => Array.from({ length: 400 }, (_, i) =>
    `Paragraph ${i + 1} of long resource ${n}. Read {{input}} closely, then explain each finding.`).join('\n\n'),
  xml: (n) => `<task id="${n}">\n  <!-- literal comment -->\n  <input>{{input}}</input>\n  <![CDATA[ a < b && c > d ]]>\n</task>\n\n<script>alert("text, not code")</script>`,
  code: (n) => `    indented first line ${n}\n\n\`\`\`js\nconst run = (x) => \`\${x}: {{input}}\`;\n\tif (a && b) { return { "k": [1, 2] }; }\n\`\`\`\n\n---\nkey: value\n---`,
  brackets: (n) => `[TOPIC ${n}] [[wiki]] {single} \${shell} <angle> (paren) [link](#anchor) - [ ] todo\n\nUse {{input}} and {{output_format}}. Regex: ^[^\\]]+\\\\d{2,}$`,
  unicode: (n) => `例 ${n}: 日本語 العربية עברית Ελληνικά हिन्दी\nCafé, cafe\u0301, naïve, 👩‍💻 🇨🇦 “quotes” … → ≠ 𝒳\n\n{{input}}`,
};

function makeBatch() {
  const kinds = Object.keys(BODIES);
  return Array.from({ length: COUNT }, (_, index) => {
    const n = String(index + 1).padStart(3, '0');
    const isLink = index % 4 === 3;
    const kind = isLink ? 'link' : kinds[index % kinds.length];
    return {
      id: `smoke-${n}`,
      title: `Smoke ${n}: "${kind}" [test] <b> & 日本語 # é`,
      description: `Synthetic ${kind} resource ${n}; key: value, 'single', \\ backslash.`,
      type: TYPES[index % TYPES.length],
      category: 'Smoke test',
      tags: ['smoke', kind, 'yes', '1.0'],
      tools: index % 2 ? ['Any chat model'] : [],
      author: 'PromptShelf',
      license: isLink ? 'See source' : 'CC0-1.0',
      access: isLink ? 'link' : 'full',
      // example.com is reserved for documentation, and nothing here is fetched.
      ...(isLink ? { source: `https://example.com/smoke/${n}` } : { body: BODIES[kind](n) }),
    };
  });
}

let options;
try {
  ({ values: options } = parseArgs({
    options: {
      scripts: { type: 'string', default: path.dirname(fileURLToPath(import.meta.url)) },
      keep: { type: 'boolean', default: false },
      help: { type: 'boolean', short: 'h', default: false },
    },
  }));
} catch (error) {
  console.error(`${error.message}\n\n${USAGE}`);
  process.exit(2);
}
if (options.help) {
  console.log(USAGE);
  process.exit(0);
}
for (const name of ['import.mjs', 'validate.mjs']) {
  if (!existsSync(path.join(options.scripts, name))) {
    console.error(`${name} not found in ${path.resolve(options.scripts)}\n\n${USAGE}`);
    process.exit(2);
  }
}

function run(name, ...args) {
  const result = spawnSync(process.execPath, [path.resolve(options.scripts, name), ...args], {
    encoding: 'utf8', timeout: 60_000,
  });
  if (result.error) throw result.error;
  assert.equal(result.status, 0, `${name} exited with ${result.status}:\n${result.stderr}`);
  return result.stdout;
}

const root = await mkdtemp(path.join(tmpdir(), 'promptshelf-smoke-'));
const directory = path.join(root, 'content', 'resources');
const batchFile = path.join(root, 'batch.json');

async function readCollection() {
  const names = (await readdir(directory)).sort();
  return new Map(await Promise.all(names.map(async (name) =>
    [name, await readFile(path.join(directory, name), 'utf8')])));
}

try {
  const batch = makeBatch();
  await writeFile(batchFile, JSON.stringify(batch, null, 2));

  assert.match(run('import.mjs', batchFile, '--root', root), /^100 to create, 0 skipped\.$/m);
  assert.equal(existsSync(path.join(root, 'content')), false, 'the dry run wrote files');

  assert.match(run('import.mjs', batchFile, '--root', root, '--write'), /^100 created, 0 skipped\.$/m);
  const files = await readCollection();
  assert.deepEqual([...files.keys()], batch.map(({ id }) => `${id}.md`));
  for (const { id, title, access, source, body } of batch) {
    const text = files.get(`${id}.md`);
    const end = text.indexOf('\n---\n', 4);
    const frontmatter = text.slice(0, end).split('\n');
    const expected = [`title: ${JSON.stringify(title)}`, `access: "${access}"`, 'status: "draft"'];
    if (source) expected.push(`source: "${source}"`);
    for (const line of expected) assert.ok(frontmatter.includes(line), `${id}: missing ${line}`);
    assert.equal(text.slice(end + 5), body ? `\n${body}\n` : '', `${id}: body changed`);
  }

  assert.match(run('validate.mjs', '--root', root), /^100 resource\(s\) valid\.$/m);

  assert.match(run('import.mjs', batchFile, '--root', root, '--write'), /^0 created, 100 skipped\.$/m);
  assert.deepEqual(await readCollection(), files, 'the second import changed files');

  const links = batch.filter(({ access }) => access === 'link').length;
  console.log(`Smoke test passed: ${COUNT} resources (${COUNT - links} full, ${links} link).`);
} catch (error) {
  console.error(`Smoke test failed: ${error.message}`);
  process.exitCode = 1;
} finally {
  if (options.keep) console.log(`Kept ${root}`);
  else await rm(root, { recursive: true, force: true });
}
