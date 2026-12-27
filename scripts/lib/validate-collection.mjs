import { checkResource, DuplicateIndex, loadCollection, locateResources } from './resources.mjs';

export async function validateCollection(root) {
  const { directory, exists } = await locateResources(root);
  if (!exists) return { count: 0, problems: [`${directory} does not exist`] };

  const { resources, problems } = await loadCollection(directory);
  const index = new DuplicateIndex();
  const featured = new Map();
  for (const resource of resources) {
    const report = (problem) => problems.push(`${resource.id}.md: ${problem}`);
    checkResource(resource).forEach(report);
    for (const { kind, other } of index.find(resource)) report(`same ${kind} as ${other}.md`);
    index.add(resource);
    const slot = resource.data.featured;
    if (slot === undefined) continue;
    if (featured.has(slot)) report(`featured slot ${slot} is already used by ${featured.get(slot)}.md`);
    else featured.set(slot, resource.id);
  }
  return { count: resources.length, problems };
}
