import type { Resource } from './resource';

/** Index groups, in display order. Each resource `category` belongs to one group. */
export const GROUPS = [
  { name: 'Development', categories: ['Review', 'API', 'Debug', 'Build', 'Coding', 'Refactor', 'Understand', 'Engineering', 'Secure', 'Optimize', 'Performance'] },
  { name: 'Testing', categories: ['Testing'] },
  { name: 'Design', categories: ['Design', 'Frontend'] },
  { name: 'Research', categories: ['Research', 'Analyze'] },
  { name: 'Workflows', categories: ['Operations', 'CI', 'Automate', 'Orchestration'] },
  { name: 'Productivity', categories: ['Productivity', 'Files', 'Documentation'] },
  { name: 'Business', categories: ['Business', 'Planning', 'Product', 'Plan'] },
] as const satisfies readonly { name: string; categories: readonly string[] }[];

/** Collects any category not listed above, so a new one is never hidden. */
export const FALLBACK = 'Other';

export type GroupName = (typeof GROUPS)[number]['name'] | typeof FALLBACK;

/** Groups that start open in Index. */
export const INITIALLY_OPEN: readonly GroupName[] = ['Testing'];

/** Handpicked Shelf sections, by resource id. The featured pair is set in each resource's frontmatter. */
export const SHELF: readonly { group: GroupName; ids: readonly string[] }[] = [
  { group: 'Development', ids: ['debug', 'refactor', 'dev-cli-compatibility-review'] },
  { group: 'Testing', ids: ['dev-keyboard-test-script', 'tests', 'dev-time-zone-test-cases'] },
  { group: 'Research', ids: ['power-claim-verification', 'power-research-plan', 'power-source-synthesis'] },
];

const groupByCategory = new Map<string, GroupName>(GROUPS.flatMap((g) => g.categories.map((c) => [c, g.name] as const)));

export const groupOf = (category: string): GroupName => groupByCategory.get(category) ?? FALLBACK;

/** Every resource exactly once, in group order. Empty groups are left out. */
export function groupResources<T extends Pick<Resource, 'category'>>(resources: readonly T[]): { name: GroupName; items: T[] }[] {
  const names: GroupName[] = [...GROUPS.map((g) => g.name), FALLBACK];
  return names
    .map((name) => ({ name, items: resources.filter((r) => groupOf(r.category) === name) }))
    .filter((g) => g.items.length > 0);
}
