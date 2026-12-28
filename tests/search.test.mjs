import assert from 'node:assert/strict';
import { test } from 'node:test';
import { currentOf, moveFrom, splitMatches, titleMatchesFirst, wordsOf } from '../src/components/search.ts';

const item = (id, title = id) => ({ id, title });
const ids = (groups) => groups.map((g) => [g.name, g.items.map((i) => i.id)]);
const groups = [
  { name: 'Development', items: [item('a', 'Review an API'), item('b', 'Review code')] },
  { name: 'Testing', items: [item('c', 'Write a plan'), item('d', 'Test the Keyboard'), item('e', 'Keyboard test script')] },
];

test('queries become lowercase words without blanks', () => {
  assert.deepEqual(wordsOf('  API   Review '), ['api', 'review']);
  assert.deepEqual(wordsOf('   '), []);
});

test('title matches lead their group, and their group leads the results', () => {
  assert.deepEqual(ids(titleMatchesFirst(groups, ['keyboard', 'test'])), [['Testing', ['d', 'e', 'c']], ['Development', ['a', 'b']]]);
});

test('order is kept without a query or a title match, and the input is not changed', () => {
  const before = structuredClone(groups);
  assert.deepEqual(titleMatchesFirst(groups, []), before);
  assert.deepEqual(titleMatchesFirst(groups, ['zebra']), before);
  titleMatchesFirst(groups, ['keyboard']);
  assert.deepEqual(groups, before);
  assert.deepEqual(titleMatchesFirst([], ['api']), []);
});

test('selection falls back to the first result', () => {
  const items = [item('a'), item('b')];
  assert.equal(currentOf(items, 'b').id, 'b');
  assert.equal(currentOf(items, null).id, 'a');
  assert.equal(currentOf(items, 'filtered-out').id, 'a');
  assert.equal(currentOf([], 'a'), undefined);
});

test('moving the selection wraps at both ends', () => {
  const items = [item('a'), item('b'), item('c')];
  assert.equal(moveFrom(items, null, 1).id, 'b');
  assert.equal(moveFrom(items, 'c', 1).id, 'a');
  assert.equal(moveFrom(items, 'a', -1).id, 'c');
  assert.equal(moveFrom([item('a')], 'a', 1).id, 'a');
  assert.equal(moveFrom([], 'a', 1), undefined);
});

test('matches are split out literally, ignoring case, longest word first', () => {
  assert.deepEqual(splitMatches('Review an API', ['api', 'review']), ['', 'Review', ' an ', 'API', '']);
  assert.deepEqual(splitMatches('testing', ['test', 'testing']), ['', 'testing', '']);
  assert.deepEqual(splitMatches('Use C++ (fast)', ['c++', '(']), ['Use ', 'C++', ' ', '(', 'fast)']);
  assert.deepEqual(splitMatches('Plain', []), ['Plain']);
});
