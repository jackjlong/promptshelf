import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdir, mkdtemp, readdir, readFile, rm, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { checkRoutes, findMarker, readResources } from '../scripts/check-release.mjs';

const script = fileURLToPath(new URL('../scripts/check-release.mjs', import.meta.url));

async function fixture(t, files) {
  const root = await mkdtemp(path.join(tmpdir(), 'release-test-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  await write(root, files);
  return root;
}

async function write(root, files) {
  for (const [name, contents] of Object.entries(files)) {
    await mkdir(path.dirname(path.join(root, name)), { recursive: true });
    await writeFile(path.join(root, name), contents);
  }
}

async function snapshot(root) {
  const entries = await readdir(root, { recursive: true, withFileTypes: true });
  const files = entries.filter((entry) => entry.isFile()).map((entry) => path.join(entry.parentPath, entry.name));
  return Object.fromEntries(await Promise.all(files.sort().map(async (file) => [file, await readFile(file, 'utf8')])));
}

const resource = (status) => `---\ntitle: Example\nstatus: ${status}\n---\n\nBody\n`;
const content = {
  'content/resources/live.md': resource('published'),
  'content/resources/hidden.md': resource('draft'),
};

test('accepts published pages, their assets, and a resources index', async (t) => {
  const root = await fixture(t, {
    ...content,
    'dist/index.html': 'home',
    'dist/resources/index.html': 'index',
    'dist/resources/live/index.html': 'live',
    'dist/resources/live/card.png': 'image',
  });
  assert.deepEqual(await checkRoutes(root), []);
});

test('reports missing, draft, and orphan pages', async (t) => {
  const root = await fixture(t, {
    ...content,
    'dist/resources/LIVE/index.html': 'wrong case',
    'dist/resources/hidden/index.html': 'draft',
    'dist/resources/hidden.json': 'draft data',
    'dist/resources/removed/index.html': 'orphan',
    'dist/resources/flat.html': 'orphan',
  });
  assert.deepEqual((await checkRoutes(root)).sort(), [
    'Draft in build: /resources/hidden.json',
    'Draft in build: /resources/hidden/index.html',
    'Missing page: /resources/live/index.html',
    'No published resource for: /resources/LIVE/index.html',
    'No published resource for: /resources/flat.html',
    'No published resource for: /resources/removed/index.html',
  ]);
});

test('reads YAML statuses and rejects ones it cannot determine', async (t) => {
  const file = 'content/resources/one.md';
  const root = await fixture(t, { [file]: '---\r\nstatus: "draft" # not ready\r\n---\r\nstatus: published\r\n' });
  assert.deepEqual(await readResources(root), [{ id: 'one', status: 'draft' }]);

  for (const [contents, error] of [
    ['no frontmatter', /one\.md: missing frontmatter/],
    [resource('Published'), /one\.md: status must be/],
    ['---\ntitle: [\n---\n', /one\.md: invalid frontmatter/],
  ]) {
    await write(root, { [file]: contents });
    await assert.rejects(readResources(root), error);
  }
});

test('finds a marker in nested, binary, and renamed files', async (t) => {
  const root = await fixture(t, {
    '_astro/app.js': 'const x="CANARY1"',
    'data.bin': Buffer.concat([Buffer.from([0, 255, 254]), Buffer.from('canary1')]),
    'canary1/index.html': '',
    'clean.html': 'nothing',
  });
  assert.deepEqual(await findMarker(root, 'canary1'), ['_astro/app.js', 'canary1/index.html', 'data.bin']);
});

test('the command exits with 1 when dist is missing or wrong', async (t) => {
  const root = await fixture(t, content);
  const run = () => spawnSync(process.execPath, [script, '--root', root], { encoding: 'utf8' });
  assert.equal(run().status, 1);
  await write(root, { 'dist/index.html': 'home' });
  const failed = run();
  assert.equal(failed.status, 1);
  assert.match(failed.stderr, /Missing page: \/resources\/live\/index\.html/);
  await write(root, { 'dist/resources/live/index.html': 'live' });
  assert.equal(run().status, 0);
});

// Stands in for Astro. MODE selects a bug for the canary check to catch.
const fakeAstro = `
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
const mode = process.env.MODE;
if (mode === 'crash') { console.error('build exploded'); process.exit(1); }
if (existsSync('.env')) throw new Error('.env was copied');
mkdirSync('node_modules/.astro', { recursive: true });
mkdirSync('dist/_astro', { recursive: true });
let bundle = '';
for (const name of mode === 'ignore' ? ['live.md'] : readdirSync('content/resources')) {
  const text = readFileSync('content/resources/' + name, 'utf8');
  writeFileSync('node_modules/.astro/store', text);
  if (mode === 'leak') bundle += JSON.stringify(text);
  if (!text.includes('status: published')) continue;
  const dir = 'dist/resources/' + name.slice(0, -3);
  mkdirSync(dir, { recursive: true });
  writeFileSync(dir + '/index.html', text);
}
writeFileSync('dist/_astro/app.js', bundle);
`;

test('the canary check', async (t) => {
  const root = await fixture(t, {
    ...content,
    '.env': 'SECRET=1',
    'dist/keep.txt': 'existing build',
    'node_modules/.astro/store': 'real cache',
    'node_modules/astro/package.json': JSON.stringify({ type: 'module', bin: { astro: './cli.js' } }),
    'node_modules/astro/cli.js': fakeAstro,
  });
  // Resources reached through a link must be left alone too.
  const shared = await fixture(t, { 'extra.md': resource('draft') });
  await symlink(path.join(shared, 'extra.md'), path.join(root, 'content/resources/extra.md'));
  const temp = await fixture(t, {});
  const before = [await snapshot(root), await snapshot(shared)];

  for (const [mode, status, output] of [
    ['ok', 0, /Canary check passed/],
    ['leak', 1, /Draft canary found in: dist\/_astro\/app\.js/],
    ['ignore', 1, /inconclusive/],
    ['crash', 1, /build exploded/],
  ]) {
    await t.test(mode, async () => {
      const result = spawnSync(process.execPath, [script, '--canary', '--root', root], {
        encoding: 'utf8',
        env: { ...process.env, MODE: mode, TMPDIR: temp, TEMP: temp },
      });
      assert.equal(result.status, status, result.stderr);
      assert.match(result.stdout + result.stderr, output);
      assert.deepEqual([await snapshot(root), await snapshot(shared)], before, 'project files changed');
      assert.deepEqual(await readdir(temp), [], 'temporary files left behind');
    });
  }
});
