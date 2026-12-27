import { getCollection, type CollectionEntry } from 'astro:content';
import type { Resource } from './resource';

/** Only web links may be rendered, never `javascript:` or other schemes. */
function webUrl(value?: string) {
  if (!value || !URL.canParse(value)) return undefined;
  const url = new URL(value);
  return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : undefined;
}

function toResource({ id, body, data }: CollectionEntry<'resources'>): Resource {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return {
    id,
    href: `${base}/resources/${encodeURIComponent(id)}/`,
    title: data.title,
    description: data.description,
    type: data.type,
    category: data.category,
    tags: data.tags,
    tools: data.tools,
    source: webUrl(data.source),
    author: data.author,
    license: data.license,
    variables: data.variables.map((v: string) => v.trim()),
    access: data.access,
    featured: data.featured,
    // Link-only text may not be ours to redistribute, so it must not reach the built page.
    text: data.access === 'full' ? (body ?? '').trim() : '',
  };
}

/** Published resources in a stable order: featured first, then by title. */
export async function getPublished(): Promise<Resource[]> {
  const entries = await getCollection('resources', ({ data }) => data.status === 'published');
  const rank = (r: Resource) => (r.featured === 'review' ? 0 : r.featured === 'trace' ? 1 : 2);
  return entries
    .map(toResource)
    .sort((a, b) => rank(a) - rank(b) || a.title.localeCompare(b.title, 'en') || (a.id < b.id ? -1 : 1));
}
