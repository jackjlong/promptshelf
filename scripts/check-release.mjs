#!/usr/bin/env node
// Checks that a build publishes exactly the resources it should.
//
//   node scripts/check-release.mjs            Check an existing dist/ (run `astro build` first)
//   node scripts/check-release.mjs --canary   Build a temporary copy with a synthetic draft and
//                                             check that none of it reaches the output
//
// Add `--root <dir>` to check another project directory. Neither mode changes the project.
import { spawnSync } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { realpathSync } from 'node:fs';
import { cp, mkdir, mkdtemp, readdir, readFile, realpath, rm, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { parse } from 'yaml';

const CONTENT_DIR = path.join('content', 'resources');

/** Lists every file under `dir` as a `/`-separated relative path. */
async function listFiles(dir) {
  const entries = await readdir(dir, { recursive: true, withFileTypes: true });
  return entries
    .filter((entry) => !entry.isDirectory())
    .map((entry) => path.relative(dir, path.join(entry.parentPath, entry.name)).split(path.sep).join('/'))
    .sort();
}

/** Reads the ID and status of every resource. Throws if any status cannot be determined. */
export async function readResources(root) {
  const dir = path.join(root, CONTENT_DIR);
  const names = (await readdir(dir)).filter((name) => name.endsWith('.md') && !name.startsWith('.')).sort();
  if (names.length === 0) throw new Error(`No resources found in ${dir}`);

  return Promise.all(
    names.map(async (name) => {
      const source = await readFile(path.join(dir, name), 'utf8');
      const match = source.match(/^\uFEFF?---[ \t]*\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/);
      if (!match) throw new Error(`${name}: missing frontmatter`);
      let status;
      try {
        status = parse(match[1])?.status;
      } catch (error) {
        throw new Error(`${name}: invalid frontmatter: ${error.message}`);
      }
      if (status !== 'draft' && status !== 'published') {
        throw new Error(`${name}: status must be draft or published`);
      }
      return { id: name.slice(0, -'.md'.length), status };
    }),
  );
}

/** Compares dist/resources with the source files. Returns one message per problem. */
export async function checkRoutes(root) {
  const resources = await readResources(root);
  const published = new Set(resources.filter((r) => r.status === 'published').map((r) => r.id));
  const drafts = new Set(resources.filter((r) => r.status === 'draft').map((r) => r.id));

  // Compare listed names, not file lookups, which ignore case on some systems.
  const files = (await listFiles(path.join(root, 'dist')))
    .filter((file) => file.startsWith('resources/'))
    .map((file) => file.slice('resources/'.length));
  const found = new Set(files);

  const problems = [...published]
    .filter((id) => !found.has(`${id}/index.html`))
    .map((id) => `Missing page: /resources/${id}/index.html`);

  for (const file of files) {
    const nested = file.includes('/');
    const id = nested ? file.split('/')[0] : path.parse(file).name;
    if (file === 'index.html' || (published.has(id) && file === `${id}/index.html`)) continue;
    if (drafts.has(id)) problems.push(`Draft in build: /resources/${file}`);
    else if (file.endsWith('.html') || (nested && !published.has(id))) {
      problems.push(`No published resource for: /resources/${file}`);
    }
  }
  return problems;
}

/** Returns the files under `dir` whose path or contents include the ASCII `marker`, in any case. */
export async function findMarker(dir, marker) {
  const needle = marker.toLowerCase();
  const hits = [];
  for (const file of await listFiles(dir)) {
    // latin1 maps bytes one to one, so binary files are searched too.
    const contents = await readFile(path.join(dir, file), 'latin1');
    if (file.toLowerCase().includes(needle) || contents.toLowerCase().includes(needle)) hits.push(file);
  }
  return hits;
}

/** Copies the project into `target`, without build output, Git data, or env files. */
async function copyProject(root, target) {
  const skipped = new Set(['node_modules', 'dist', 'coverage', '.git', '.astro', '.wrangler']);
  await cp(root, target, {
    recursive: true,
    // Copy what links point to, so writing to the copy can never reach the original.
    dereference: true,
    filter: (source) => !skipped.has(path.relative(root, source)) && !/^\.env(\.|$)/.test(path.basename(source)),
  });

  // Link packages one by one. Astro and Vite write caches such as node_modules/.astro, and
  // linking the whole directory would put the synthetic draft in the project's real cache.
  const modules = path.join(root, 'node_modules');
  await mkdir(path.join(target, 'node_modules'));
  for (const name of await readdir(modules)) {
    if (name.startsWith('.')) continue;
    await symlink(path.join(modules, name), path.join(target, 'node_modules', name), 'junction');
  }
}

async function build(root) {
  await rm(path.join(root, 'dist'), { recursive: true, force: true });
  const astro = path.join(root, 'node_modules', 'astro');
  const { bin } = JSON.parse(await readFile(path.join(astro, 'package.json'), 'utf8'));
  const result = spawnSync(process.execPath, [path.join(astro, typeof bin === 'string' ? bin : bin.astro), 'build'], {
    cwd: root,
    env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1' },
    encoding: 'utf8',
  });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(`Canary build failed:\n${result.stdout}${result.stderr}`);
}

function canarySource(marker, status) {
  return `---
title: Title ${marker}
description: Description ${marker}
type: prompt
category: Category ${marker}
tags: [tag-${marker}]
tools: [tool-${marker}]
source: https://example.com/${marker}
author: Author ${marker}
license: CC0-1.0
variables: [variable ${marker}]
status: ${status}
access: full
---

Body ${marker} {{variable ${marker}}}
`;
}

/** Builds a temporary copy containing a synthetic draft. Returns one message per problem. */
export async function checkCanary(root) {
  const temp = await realpath(await mkdtemp(path.join(tmpdir(), 'check-release-')));
  try {
    const project = path.join(temp, 'project');
    await copyProject(await realpath(root), project);

    const marker = `canary${randomBytes(12).toString('hex')}`;
    const canary = path.join(project, CONTENT_DIR, `${marker}.md`);
    const dist = path.join(project, 'dist');

    await writeFile(canary, canarySource(marker, 'draft'), { flag: 'wx' });
    await build(project);
    const problems = [
      ...(await checkRoutes(project)),
      ...(await findMarker(dist, marker)).map((file) => `Draft canary found in: dist/${file}`),
    ];

    // Publish the same file to prove the build reads it. Otherwise a clean result means nothing.
    await writeFile(canary, canarySource(marker, 'published'));
    await build(project);
    if (!(await findMarker(dist, marker)).includes(`resources/${marker}/index.html`)) {
      problems.push('Canary check is inconclusive: the canary did not appear even when published');
    }
    return problems;
  } finally {
    await rm(temp, { recursive: true, force: true });
  }
}

async function main() {
  const { values } = parseArgs({
    options: { canary: { type: 'boolean', default: false }, root: { type: 'string' } },
  });
  const root = path.resolve(values.root ?? fileURLToPath(new URL('..', import.meta.url)));
  const problems = values.canary ? await checkCanary(root) : await checkRoutes(root);
  if (problems.length > 0) throw new Error(problems.join('\n'));
  console.log(values.canary ? 'Canary check passed: no draft content in the build.' : 'Release check passed.');
}

// Node resolves links in import.meta.url but not in argv.
if (process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
