// Shared resource contract: parsing, per-resource checks, and duplicate detection.
import { lstat, readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { parseDocument, stringify } from 'yaml';

export const RESOURCE_DIR = ['content', 'resources'];

/** Author name that marks original work, which needs no source. */
export const ORIGINAL_AUTHOR = 'PromptShelf';
/** Licenses (SPDX IDs) whose text may be hosted in full. Add one here to allow it. */
export const HOSTABLE_LICENSES = ['CC0-1.0'];

const ENUMS = {
  type: ['prompt', 'workflow', 'skill'],
  status: ['draft', 'published'],
  access: ['full', 'link'],
  featured: ['review', 'trace'],
};
const TEXT_FIELDS = ['title', 'description', 'category', 'author', 'license'];
const LIST_FIELDS = ['tags', 'tools', 'variables'];
const OPTIONAL_FIELDS = ['source', 'featured'];
// Also the order in which frontmatter is written.
export const FIELDS = [
  'title', 'description', 'type', 'category', 'tags', 'tools', 'source',
  'author', 'license', 'variables', 'status', 'access', 'featured',
];

const ID_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const VARIABLE_PATTERN = /^[A-Za-z][A-Za-z0-9_-]*(?: [A-Za-z0-9_-]+)*$/;
const PLACEHOLDER = /\{\{([A-Za-z][A-Za-z0-9_-]*(?: [A-Za-z0-9_-]+)*)\}\}/g;
// Control characters (tab and newline are handled separately), bidirectional
// overrides, and invisible tag characters can hide text from a reviewer.
const HIDDEN = /[\u0000-\u0008\u000b-\u001f\u007f-\u009f\u2028-\u202e\u2066-\u2069\u{e0000}-\u{e007f}]/u;

const show = (value) => JSON.stringify(value);
export const isObject = (value) =>
  value !== null && typeof value === 'object' && !Array.isArray(value);

export function slugify(text) {
  return text.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export function extractVariables(body) {
  return [...new Set(Array.from(body.matchAll(PLACEHOLDER), (match) => match[1]))];
}

/** LF line endings, with no blank lines around the text. */
export function cleanBody(body) {
  return body.replace(/\r\n?/g, '\n').replace(/^(?:[ \t]*\n)+/, '').trimEnd();
}

function sourceProblem(source) {
  let url;
  try {
    url = new URL(source);
  } catch {
    return 'is not a valid URL';
  }
  if (url.protocol !== 'https:' || !/^https:\/\//i.test(source) || /[\s\\]/.test(source)) {
    return 'must be a plain https:// URL';
  }
  if (url.username || url.password) return 'must not contain credentials';
  const host = url.hostname.replace(/\.$/, '');
  if (!host.includes('.') || /^[\d.]+$/.test(host) || /\.(?:localhost|local|internal)$/.test(host)) {
    return 'must use a public domain name';
  }
  return null;
}

/** Returns every contract violation in one resource: { id, data, body }. */
export function checkResource({ id, data, body }) {
  const problems = [];
  if (typeof id !== 'string' || !ID_PATTERN.test(id)) {
    problems.push(`id ${show(id)} must be lower-kebab-case`);
  }
  for (const key of Object.keys(data)) {
    if (!FIELDS.includes(key)) problems.push(`unknown field ${show(key)}`);
  }
  for (const field of FIELDS) {
    if (data[field] === undefined && !OPTIONAL_FIELDS.includes(field)) {
      problems.push(`${field} is required`);
    }
  }

  const checkText = (label, value) => {
    if (typeof value !== 'string' || !value.trim()) {
      problems.push(`${label} must be a non-empty string`);
    } else if (value !== value.trim() || /[\t\n]/.test(value) || HIDDEN.test(value)) {
      problems.push(`${label} must be one trimmed line without hidden characters`);
    } else {
      return true;
    }
    return false;
  };

  for (const field of TEXT_FIELDS) {
    if (data[field] !== undefined) checkText(field, data[field]);
  }
  if (typeof data.title === 'string' && data.title.trim() && !/[\p{L}\p{N}]/u.test(data.title)) {
    problems.push('title must contain a letter or number');
  }
  for (const [field, allowed] of Object.entries(ENUMS)) {
    if (data[field] !== undefined && !allowed.includes(data[field])) {
      problems.push(`${field} must be one of: ${allowed.join(', ')}`);
    }
  }
  for (const field of LIST_FIELDS) {
    const list = data[field];
    if (list === undefined) continue;
    if (!Array.isArray(list)) {
      problems.push(`${field} must be a list`);
      continue;
    }
    list.forEach((value, index) => checkText(`${field}[${index}]`, value));
    if (new Set(list).size !== list.length) problems.push(`${field} contains duplicates`);
  }
  if (data.source !== undefined && checkText('source', data.source)) {
    const problem = sourceProblem(data.source);
    if (problem) problems.push(`source ${problem}`);
  }

  if (typeof body !== 'string') {
    problems.push('body must be a string');
    return problems;
  }
  if (HIDDEN.test(body)) problems.push('body contains hidden control characters');

  if (data.access === 'link') {
    if (body.trim()) problems.push('body must be empty when access is link');
    if (data.source === undefined) problems.push('source is required when access is link');
  }
  if (data.access === 'full') {
    if (!body.trim()) problems.push('body is required when access is full');
    if (data.source === undefined && data.author !== ORIGINAL_AUTHOR) {
      problems.push(`source is required when access is full, unless author is ${ORIGINAL_AUTHOR}`);
    }
    if (typeof data.license === 'string' && data.license.trim() && !HOSTABLE_LICENSES.includes(data.license)) {
      problems.push(`license ${show(data.license)} does not allow access full; use link, or one of: ${HOSTABLE_LICENSES.join(', ')}`);
    }
  }

  // The preview reads {{{name}}} as a variable called "{name", so it could not be edited.
  // An extra closing brace is fine: it may end surrounding code.
  if (body.includes('{{{') || body.replace(PLACEHOLDER, '').includes('{{')) {
    problems.push('body has a malformed placeholder; use {{variable}} with exactly two opening braces and no leading or trailing spaces');
  }
  if (Array.isArray(data.variables)) {
    const used = extractVariables(body);
    for (const name of data.variables) {
      if (typeof name !== 'string') continue;
      if (!VARIABLE_PATTERN.test(name)) problems.push(`variable ${show(name)} has an invalid name`);
      else if (!used.includes(name)) problems.push(`variable ${show(name)} is not used in the body`);
    }
    for (const name of used) {
      if (!data.variables.includes(name)) {
        problems.push(`placeholder {{${name}}} is not listed in variables`);
      }
    }
  }
  return problems;
}

function normalizeSource(source) {
  if (typeof source !== 'string' || sourceProblem(source)) return '';
  const url = new URL(source);
  for (const key of [...url.searchParams.keys()]) {
    if (/^(?:utm_.*|fbclid|gclid)$/i.test(key)) url.searchParams.delete(key);
  }
  url.searchParams.sort();
  const host = url.host.replace(/^www\./, '');
  const hash = url.hash.replace(/:~:.*$/, '').replace(/^#$/, '');
  let pathname = url.pathname.replace(/\/+$/, '');
  if (host === 'github.com' && !url.search && !hash) {
    // A skill's SKILL.md page and its directory page are the same source.
    pathname = pathname.replace(/^(\/[^/]+\/[^/]+)\/blob\/([^/]+\/.+)\/SKILL\.md$/, '$1/tree/$2');
  }
  return `${host}${pathname}${url.search}${hash}`;
}

function duplicateKeys({ id, data, body }) {
  const text = (value) => (typeof value === 'string' ? value : '');
  return {
    id: slugify(text(id)),
    // Keep + and # so that C, C++, and C# stay distinct.
    title: text(data.title).normalize('NFKC').toLowerCase()
      .replace(/[^\p{L}\p{M}\p{N}+#]+/gu, ' ').trim(),
    source: normalizeSource(data.source),
    // Renaming a placeholder does not make a prompt new.
    content: text(body).replace(PLACEHOLDER, '{{}}').normalize('NFKC').toLowerCase()
      .replace(/\s+/g, ' ').trim(),
  };
}

/** Remembers resources and reports which earlier one a new resource repeats. */
export class DuplicateIndex {
  #seen = { id: new Map(), title: new Map(), source: new Map(), content: new Map() };

  find(resource) {
    return Object.entries(duplicateKeys(resource))
      .filter(([kind, key]) => key && this.#seen[kind].has(key))
      .map(([kind, key]) => ({ kind, other: this.#seen[kind].get(key) }));
  }

  add(resource) {
    for (const [kind, key] of Object.entries(duplicateKeys(resource))) {
      if (key && !this.#seen[kind].has(key)) this.#seen[kind].set(key, resource.id);
    }
  }
}

export function parseResource(id, text) {
  const match = /^---\n([\s\S]*?)\n---(?:\n([\s\S]*))?$/
    .exec(text.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n'));
  if (!match) throw new Error('missing YAML frontmatter');
  const document = parseDocument(match[1]);
  const [issue] = [...document.errors, ...document.warnings];
  if (issue) throw new Error(`invalid YAML: ${issue.message.split('\n')[0]}`);
  const data = document.toJS();
  if (!isObject(data)) throw new Error('frontmatter must be a mapping');
  return { id, data, body: cleanBody(match[2] ?? '') };
}

export function serializeResource({ id, data, body }) {
  const ordered = Object.fromEntries(
    FIELDS.filter((field) => data[field] !== undefined).map((field) => [field, data[field]]),
  );
  // Quote strings so values such as "no" or "2026-01-01" stay strings in any YAML parser.
  const yaml = stringify(ordered, {
    defaultStringType: 'QUOTE_DOUBLE', defaultKeyType: 'PLAIN', lineWidth: 0,
  });
  const text = `---\n${yaml}---\n${body ? `\n${body}\n` : ''}`;
  if (!isDeepStrictEqual(parseResource(id, text), { id, data: ordered, body })) {
    throw new Error(`${id} would not survive being written and read back`);
  }
  return text;
}

/** Finds content/resources under root, refusing symlinks that could lead elsewhere. */
export async function locateResources(root) {
  let directory = path.resolve(root);
  for (const segment of RESOURCE_DIR) {
    directory = path.join(directory, segment);
    try {
      if (!(await lstat(directory)).isDirectory()) {
        throw new Error(`${directory} must be a real directory, not a file or symlink`);
      }
    } catch (error) {
      if (error.code !== 'ENOENT') throw error;
      return { directory: path.join(path.resolve(root), ...RESOURCE_DIR), exists: false };
    }
  }
  return { directory, exists: true };
}

/** Reads the collection. Unreadable files become problems instead of being skipped. */
export async function loadCollection(directory) {
  const resources = [];
  const problems = [];
  const entries = await readdir(directory, { withFileTypes: true });
  for (const entry of entries.sort((a, b) => (a.name < b.name ? -1 : 1))) {
    if (entry.name.startsWith('.')) continue;
    if (!entry.isFile() || !entry.name.endsWith('.md')) {
      problems.push(`${entry.name}: only regular .md files belong here`);
      continue;
    }
    try {
      const text = await readFile(path.join(directory, entry.name), 'utf8');
      resources.push(parseResource(entry.name.slice(0, -3), text));
    } catch (error) {
      problems.push(`${entry.name}: ${error.message}`);
    }
  }
  return { resources, problems };
}
