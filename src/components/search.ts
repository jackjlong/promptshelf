/** Search and selection logic shared by the inline results and the palette. */

export const wordsOf = (query: string) => query.toLowerCase().split(/\s+/).filter(Boolean);

/**
 * Title matches first, both within a group and between groups, so the first
 * result is a title match whenever there is one. Otherwise order is kept.
 */
export function titleMatchesFirst<G extends { items: { title: string }[] }>(groups: readonly G[], words: readonly string[]): G[] {
  const rank = ({ title }: { title: string }) => (words.every((w) => title.toLowerCase().includes(w)) ? 0 : 1);
  return groups
    .map((g) => ({ ...g, items: g.items.toSorted((a, b) => rank(a) - rank(b)) }))
    .sort((a, b) => rank(a.items[0]) - rank(b.items[0]));
}

/** The selected item, or the first one if the selection is not in the list. */
export const currentOf = <T extends { id: string }>(items: readonly T[], selected: string | null): T | undefined =>
  items.find((item) => item.id === selected) ?? items[0];

/** The item `step` places after the current one, wrapping at both ends. */
export function moveFrom<T extends { id: string }>(items: readonly T[], selected: string | null, step: 1 | -1): T | undefined {
  const current = currentOf(items, selected);
  return current && items[(items.indexOf(current) + step + items.length) % items.length];
}

/** Splits text around the searched words. Every second part is a match. */
export function splitMatches(text: string, words: readonly string[]): string[] {
  if (words.length === 0) return [text];
  const escaped = words.toSorted((a, b) => b.length - a.length).map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  return text.split(new RegExp(`(${escaped.join('|')})`, 'gi'));
}
