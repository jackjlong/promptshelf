import { mkdir, unlink, writeFile } from 'node:fs/promises';
import path from 'node:path';
import {
  checkResource, cleanBody, DuplicateIndex, extractVariables, isObject,
  loadCollection, locateResources, serializeResource, slugify,
} from './resources.mjs';

function toResource(item) {
  const { id, body = '', ...data } = item;
  const text = typeof body === 'string' ? cleanBody(body) : body;
  if (data.variables === undefined && typeof text === 'string') {
    data.variables = extractVariables(text);
  }
  if (data.status === undefined) data.status = 'draft';
  const fallbackId = typeof data.title === 'string' ? slugify(data.title) : '';
  return { id: id === undefined ? fallbackId : id, data, body: text };
}

/** Decides what a batch would do without writing anything. */
export async function planImport(batch, root) {
  const plan = { files: [], skipped: [], problems: [] };
  if (!Array.isArray(batch) || batch.length === 0) {
    plan.problems.push('batch must be a non-empty JSON array');
    return plan;
  }

  const { directory, exists } = await locateResources(root);
  const existing = exists ? await loadCollection(directory) : { resources: [], problems: [] };
  plan.problems.push(...existing.problems.map((problem) => `existing ${problem}`));

  const index = new DuplicateIndex();
  const featured = new Map();
  for (const resource of existing.resources) {
    index.add(resource);
    if (resource.data.featured) featured.set(resource.data.featured, resource.id);
  }

  batch.forEach((item, position) => {
    const label = `item ${position + 1}`;
    if (!isObject(item)) {
      plan.problems.push(`${label}: must be an object`);
      return;
    }
    const resource = toResource(item);
    const problems = checkResource(resource);
    if (resource.data.status === 'published') {
      problems.push('status must be draft; publish after review');
    }
    if (problems.length) {
      plan.problems.push(...problems.map((problem) => `${label}: ${problem}`));
      return;
    }
    const duplicates = index.find(resource);
    if (duplicates.length) {
      const reasons = duplicates.map(({ kind, other }) => `same ${kind} as ${other}`);
      plan.skipped.push(`${label} (${resource.id}): ${reasons.join(', ')}`);
      return;
    }
    const slot = resource.data.featured;
    if (slot && featured.has(slot)) {
      plan.problems.push(`${label}: featured slot ${slot} is already used by ${featured.get(slot)}`);
      return;
    }
    if (slot) featured.set(slot, resource.id);
    index.add(resource);
    plan.files.push({
      path: path.join(directory, `${resource.id}.md`),
      text: serializeResource(resource),
    });
  });
  return plan;
}

/** Writes a clean plan. If any file fails, removes the ones this call created. */
export async function writePlan(plan, root) {
  if (plan.problems.length) throw new Error('refusing to write a batch that has problems');
  if (!plan.files.length) return;
  const { directory } = await locateResources(root);
  await mkdir(directory, { recursive: true });
  const created = [];
  try {
    for (const file of plan.files) {
      // "wx" fails if the path exists, including as a symlink.
      await writeFile(file.path, '', { flag: 'wx' });
      created.push(file.path);
      await writeFile(file.path, file.text);
    }
  } catch (error) {
    await Promise.allSettled(created.map((file) => unlink(file)));
    throw error;
  }
}
