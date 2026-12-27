import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { parse } from 'yaml';
import { FALLBACK, GROUPS, groupOf, groupResources, INITIALLY_OPEN, SHELF } from '../src/components/collections.ts';

const directory = new URL('../content/resources/', import.meta.url);
const files = (await readdir(directory)).filter((name) => name.endsWith('.md'));
const resources = await Promise.all(files.map(async (name) => {
  const [, frontmatter] = (await readFile(new URL(name, directory), 'utf8')).split(/^---\r?$/m);
  return { id: name.slice(0, -3), ...parse(frontmatter) };
}));
const published = resources.filter((r) => r.status === 'published');

test('groups hold every published resource exactly once', () => {
  const ids = groupResources(published).flatMap((g) => g.items.map((r) => r.id));
  assert.ok(ids.length > 0);
  assert.deepEqual(ids.sort(), published.map((r) => r.id).sort());
});

test('no category belongs to two groups', () => {
  const categories = GROUPS.flatMap((g) => g.categories);
  assert.equal(new Set(categories).size, categories.length);
});

test('an unknown category falls back to the last group, and empty groups are left out', () => {
  const groups = groupResources([{ category: 'Brand new' }, { category: 'Testing' }]);
  assert.deepEqual(groups.map((g) => g.name), ['Testing', FALLBACK]);
});

test('Shelf picks are published, in their own group, and never repeated', () => {
  const ids = SHELF.flatMap((s) => s.ids);
  assert.equal(new Set(ids).size, ids.length);
  for (const { group, ids } of SHELF) {
    assert.equal(ids.length, 3, group);
    for (const id of ids) {
      const resource = published.find((r) => r.id === id);
      assert.ok(resource, `${id} is not published`);
      assert.equal(groupOf(resource.category), group, id);
      assert.ok(!resource.featured, `${id} is already featured`);
    }
  }
});

test('groups that start open exist', () => {
  const names = groupResources(published).map((g) => g.name);
  for (const name of INITIALLY_OPEN) assert.ok(names.includes(name), name);
});
