import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdir, mkdtemp, readdir, readFile, rm, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { planImport, writePlan } from '../scripts/lib/import-batch.mjs';
import {
  checkResource, HOSTABLE_LICENSES, parseResource, serializeResource,
} from '../scripts/lib/resources.mjs';
import { validateCollection } from '../scripts/lib/validate-collection.mjs';

const script = (name) => fileURLToPath(new URL(`../scripts/${name}`, import.meta.url));
const run = (name, ...args) => spawnSync(process.execPath, [script(name), ...args], { encoding: 'utf8' });
const EXAMPLE = fileURLToPath(new URL('../docs/examples/import-batch.json', import.meta.url));

const item = (overrides = {}) => ({
  id: 'review-code',
  title: 'Review code',
  description: 'Find bugs.',
  type: 'prompt',
  category: 'Review',
  tags: ['review'],
  tools: [],
  author: 'PromptShelf',
  license: 'CC0-1.0',
  access: 'full',
  body: 'Review this: {{code}}',
  ...overrides,
});
const link = (overrides = {}) => item({
  id: 'linked', title: 'Linked', access: 'link', license: 'See source',
  source: 'https://example.com/a', body: '', ...overrides,
});
const resource = (overrides = {}) => {
  const { id, body, ...data } = item({ variables: ['code'], status: 'draft', ...overrides });
  return { id, body, data };
};

async function project(t) {
  const root = await mkdtemp(path.join(tmpdir(), 'promptshelf-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const directory = path.join(root, 'content', 'resources');
  return {
    root,
    directory,
    async add(...resources) {
      await mkdir(directory, { recursive: true });
      for (const entry of resources) {
        await writeFile(path.join(directory, `${entry.id}.md`), serializeResource(entry));
      }
    },
  };
}

function assertProblem(problems, pattern) {
  assert.ok(problems.some((problem) => pattern.test(problem)), `${pattern} not in ${JSON.stringify(problems)}`);
}

test('CLI previews by default, writes with --write, and skips on a second run', async (t) => {
  const { root, directory } = await project(t);

  const preview = run('import.mjs', EXAMPLE, '--root', root);
  assert.equal(preview.status, 0, preview.stderr);
  assert.match(preview.stdout, /Would create .*explain-a-stack-trace\.md/);
  assert.equal(existsSync(path.join(root, 'content')), false);

  const write = run('import.mjs', EXAMPLE, '--root', root, '--write');
  assert.equal(write.status, 0, write.stderr);
  assert.deepEqual((await readdir(directory)).sort(), ['example-release-workflow.md', 'explain-a-stack-trace.md']);
  const text = await readFile(path.join(directory, 'explain-a-stack-trace.md'), 'utf8');
  const { data } = parseResource('explain-a-stack-trace', text);
  assert.equal(data.status, 'draft');
  assert.deepEqual(data.variables, ['language', 'stack_trace']);

  const valid = run('validate.mjs', '--root', root);
  assert.equal(valid.status, 0, valid.stderr);

  const again = run('import.mjs', EXAMPLE, '--root', root, '--write');
  assert.equal(again.status, 0, again.stderr);
  assert.match(again.stdout, /0 created, 2 skipped/);
  assert.equal(await readFile(path.join(directory, 'explain-a-stack-trace.md'), 'utf8'), text);
});

test('CLI reports bad usage and bad JSON', async (t) => {
  const { root } = await project(t);
  const file = path.join(root, 'bad.json');
  await writeFile(file, '{');
  assert.equal(run('import.mjs').status, 2);
  assert.equal(run('import.mjs', EXAMPLE, '--force').status, 2);
  assert.equal(run('import.mjs', file, '--root', root).status, 1);
});

test('one invalid entry blocks the whole batch', async (t) => {
  const { root } = await project(t);
  const file = path.join(root, 'batch.json');
  await writeFile(file, JSON.stringify([item(), link({ source: 'http://example.com' })]));
  const result = run('import.mjs', file, '--root', root, '--write');
  assert.equal(result.status, 1);
  assert.match(result.stderr, /item 2: source must be a plain https/);
  assert.equal(existsSync(path.join(root, 'content')), false);
});

test('unsafe IDs are rejected', async (t) => {
  const { root } = await project(t);
  for (const id of ['../escape', '/tmp/escape', 'a/b', 'a\\b', 'Upper', 'a--b', 'a.md', '', null, 7]) {
    const plan = await planImport([item({ id })], root);
    assertProblem(plan.problems, /must be lower-kebab-case/);
    assert.equal(plan.files.length, 0);
  }
});

test('IDs default to the title', async (t) => {
  const { root } = await project(t);
  const plan = await planImport([item({ id: undefined, title: 'Résumé: Review!' })], root);
  assert.equal(path.basename(plan.files[0].path), 'resume-review.md');
  assertProblem((await planImport([item({ id: undefined, title: '日本語' })], root)).problems, /kebab/);
});

test('published, unknown, and non-object entries are rejected', async (t) => {
  const { root } = await project(t);
  assertProblem((await planImport([item({ status: 'published' })], root)).problems, /must be draft/);
  assertProblem((await planImport([item({ path: 'x' })], root)).problems, /unknown field/);
  assertProblem((await planImport([null], root)).problems, /must be an object/);
  assertProblem((await planImport({}, root)).problems, /JSON array/);
});

test('duplicates are skipped by ID, title, source, and content', async (t) => {
  const { root, add } = await project(t);
  await add(resource({ source: 'https://www.example.com/a/?utm_source=x' }));
  const fresh = { id: 'new', title: 'New', body: 'New text' };
  const cases = {
    id: { ...fresh, id: 'review-code' },
    title: { ...fresh, title: 'REVIEW: code' },
    source: { ...fresh, source: 'https://example.com/a' },
    content: { ...fresh, body: 'review  this:\n{{snippet}}' },
  };
  for (const [kind, overrides] of Object.entries(cases)) {
    const plan = await planImport([item(overrides)], root);
    assert.deepEqual(plan.problems, []);
    assert.equal(plan.files.length, 0);
    assert.deepEqual(plan.skipped, [`item 1 (${overrides.id}): same ${kind} as review-code`]);
  }
});

test('duplicates inside a batch keep the first entry', async (t) => {
  const { root } = await project(t);
  const plan = await planImport([item(), item({ id: 'other' })], root);
  assert.equal(plan.files.length, 1);
  assert.match(plan.skipped[0], /same title as review-code, same content as review-code/);
});

test('similar language names and different page sections stay distinct', async (t) => {
  const { root } = await project(t);
  const plan = await planImport([
    link({ id: 'c', title: 'Review C', source: 'https://example.com/a#c' }),
    link({ id: 'cpp', title: 'Review C++', source: 'https://example.com/a#cpp' }),
    link({ id: 'csharp', title: 'Review C#', source: 'https://example.com/a#csharp' }),
  ], root);
  assert.equal(plan.files.length, 3);
});

test('a GitHub skill directory and its SKILL.md are the same source', async (t) => {
  const { root } = await project(t);
  const repo = 'https://github.com/obra/superpowers';
  const skill = 'skills/systematic-debugging';
  const directory = `${repo}/tree/main/${skill}`;
  const file = `${repo}/blob/main/${skill}/SKILL.md`;
  const plan = (first, second) => planImport([
    link({ id: 'first', title: 'First', source: first }),
    link({ id: 'second', title: 'Second', source: second }),
  ], root);

  for (const [first, second] of [
    [directory, file],
    [file, directory],
    [`${directory}/`, `${file}?utm_source=x`],
    ['https://github.com/a/b/tree/v1/tools/lint', 'https://www.github.com/a/b/blob/v1/tools/lint/SKILL.md'],
  ]) {
    const { problems, files, skipped } = await plan(first, second);
    assert.deepEqual(problems, []);
    assert.equal(files.length, 1, `${first} and ${second}`);
    assert.deepEqual(skipped, ['item 2 (second): same source as first']);
  }

  for (const [first, second] of [
    [directory, `${repo}/blob/dev/${skill}/SKILL.md`],
    [file, `${repo}/blob/dev/${skill}/SKILL.md`],
    [directory, `${repo}/blob/main/skills/other/SKILL.md`],
    [directory, `${repo}/blob/main/${skill}/README.md`],
    [directory, `${repo}/blob/main/${skill}`],
    [directory, `${file}#overview`],
    [`${repo}/tree/main`, `${repo}/blob/main/SKILL.md`],
    [directory.replace('github.com', 'example.com'), file.replace('github.com', 'example.com')],
  ]) {
    const { problems, files } = await plan(first, second);
    assert.deepEqual(problems, []);
    assert.equal(files.length, 2, `${first} and ${second}`);
  }
});

test('writing never overwrites, and a failure removes earlier files', async (t) => {
  const { root, directory } = await project(t);
  const plan = await planImport([item(), link()], root);
  await mkdir(directory, { recursive: true });
  await writeFile(path.join(directory, 'linked.md'), 'keep me');
  await assert.rejects(writePlan(plan, root), { code: 'EEXIST' });
  assert.deepEqual(await readdir(directory), ['linked.md']);
  assert.equal(await readFile(path.join(directory, 'linked.md'), 'utf8'), 'keep me');
});

test('symlinked content directories are refused', async (t) => {
  const { root } = await project(t);
  const outside = await project(t);
  await symlink(outside.root, path.join(root, 'content'));
  await assert.rejects(planImport([item()], root), /not a file or symlink/);
  await assert.rejects(validateCollection(root), /not a file or symlink/);
});

test('an unreadable existing file blocks an import', async (t) => {
  const { root, directory } = await project(t);
  await mkdir(directory, { recursive: true });
  await writeFile(path.join(directory, 'broken.md'), 'no frontmatter');
  assertProblem((await planImport([item()], root)).problems, /existing broken\.md: missing YAML/);
});

test('awkward values survive a round trip', () => {
  const original = resource({
    title: 'no: "quotes" # and --- dashes', category: '2026-01-01', tags: ['yes', 'null', '1.0'],
    body: '    indented {{code}}\n\n---\nkey: value\n---\n{"a":{"b":1}}',
  });
  assert.deepEqual(checkResource(original), []);
  assert.deepEqual(parseResource(original.id, serializeResource(original)), original);
});

test('resource policies', () => {
  assert.deepEqual(checkResource(resource({ variables: ['base branch'], body: 'Review {{base branch}}' })), []);
  assert.deepEqual(checkResource(resource()), []);
  for (const body of ['if (x) { y({{code}}) }}}', 'const f = () => { return {{code}}}', '{ {{code}} }']) {
    assert.deepEqual(checkResource(resource({ body })), [], body);
  }
  assert.deepEqual(checkResource(resource(link({ variables: [] }))), []);
  const cases = [
    [{ body: '', variables: [] }, /body is required/],
    [link({ variables: [], body: 'Text' }), /body must be empty/],
    [link({ variables: [], source: undefined }), /source is required/],
    [{ variables: [] }, /\{\{code\}\} is not listed/],
    [{ variables: ['code', 'extra'] }, /"extra" is not used/],
    [{ variables: ['code', 'code'] }, /contains duplicates/],
    [{ body: '{{code}} {{ spaced }}' }, /malformed placeholder/],
    [{ body: '{{code}} {{open}' }, /malformed placeholder/],
    [{ body: '{{{code}}}' }, /malformed placeholder/],
    [{ body: '{{{code}}' }, /malformed placeholder/],
    [{ body: '{{code}} {{{code}}}' }, /malformed placeholder/],
    [{ variables: ['base branch'], body: 'Review {{{base branch}}}' }, /malformed placeholder/],
    [{ body: '{{code}} \u202Ehidden' }, /hidden control/],
    [{ title: 'Two\nlines' }, /one trimmed line/],
    [{ title: '!!!' }, /letter or number/],
    [{ type: 'agent' }, /type must be one of/],
    [{ featured: 'other' }, /featured must be one of/],
    [{ tags: 'review' }, /tags must be a list/],
    [{ author: undefined }, /author is required/],
  ];
  for (const [overrides, pattern] of cases) assertProblem(checkResource(resource(overrides)), pattern);
});

test('full resources need a hostable license, and a source unless original', () => {
  const external = { author: 'Someone Else', source: 'https://example.com/a' };
  for (const status of ['draft', 'published']) {
    for (const license of HOSTABLE_LICENSES) {
      assert.deepEqual(checkResource(resource({ status, license })), []);
      assert.deepEqual(checkResource(resource({ ...external, status, license })), []);
    }
    for (const license of ['See source', 'Unknown', 'All rights reserved', 'cc0-1.0']) {
      for (const origin of [{}, external]) {
        const problems = checkResource(resource({ ...origin, status, license }));
        assert.equal(problems.length, 1, JSON.stringify(problems));
        assertProblem(problems, /^license .* does not allow access full/);
      }
    }
    for (const author of ['Someone Else', 'promptshelf']) {
      assertProblem(checkResource(resource({ status, author })), /source is required when access is full/);
    }
  }
});

test('link-only resources accept any stated license', () => {
  for (const license of ['See source', 'All rights reserved', 'MIT']) {
    assert.deepEqual(checkResource(resource(link({ author: 'Someone Else', license, variables: [] }))), []);
  }
});

test('an external full resource without rights blocks an import', async (t) => {
  const { root } = await project(t);
  const plan = await planImport([item({ author: 'Someone Else', license: 'Unknown' })], root);
  assert.equal(plan.files.length, 0);
  assertProblem(plan.problems, /item 1: source is required/);
  assertProblem(plan.problems, /item 1: license "Unknown"/);
});

test('unsafe source URLs are rejected', () => {
  for (const source of [
    'http://example.com', 'javascript:alert(1)', 'data:text/html,x', 'file:///etc/passwd', '//example.com',
    'https:example.com', 'https://user:pass@example.com', 'https://localhost/x', 'https://127.0.0.1/',
    'https://0x7f.1/', 'https://[::1]/', 'https://printer.local/', 'https://example.com/a b', 'nope',
  ]) {
    assertProblem(checkResource(resource({ source })), /^source /);
  }
});

test('validator finds duplicates, featured conflicts, and stray files', async (t) => {
  const { root, directory, add } = await project(t);
  assertProblem((await validateCollection(root)).problems, /does not exist/);
  await add(
    resource({ featured: 'review' }),
    resource({ id: 'second', title: 'Second', featured: 'review' }),
    resource({ id: 'third', title: 'Third', body: 'Other {{code}}', featured: 'trace' }),
  );
  await writeFile(path.join(directory, 'notes.txt'), 'x');
  await writeFile(path.join(directory, 'twice.md'), '---\ntitle: a\ntitle: b\n---\n');
  const { problems } = await validateCollection(root);
  assert.equal(problems.length, 4, JSON.stringify(problems));
  assertProblem(problems, /second\.md: same content as review-code\.md/);
  assertProblem(problems, /second\.md: featured slot review is already used/);
  assertProblem(problems, /notes\.txt: only regular/);
  assertProblem(problems, /twice\.md: invalid YAML/);
  assert.equal(run('validate.mjs', '--root', root).status, 1);
});

test('featured conflicts block an import', async (t) => {
  const { root, add } = await project(t);
  await add(resource({ featured: 'trace' }));
  const plan = await planImport([link({ featured: 'trace' })], root);
  assertProblem(plan.problems, /featured slot trace is already used by review-code/);
});
