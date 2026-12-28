export type ResourceType = 'prompt' | 'workflow' | 'skill';
export type Featured = 'review' | 'trace';

/** The serializable shape sent to the browser. Link-only resources never carry their text. */
export interface Resource {
  id: string;
  href: string;
  title: string;
  description: string;
  type: ResourceType;
  category: string;
  tags: string[];
  tools: string[];
  source?: string;
  author: string;
  license: string;
  variables: string[];
  access: 'full' | 'link';
  featured?: Featured;
  text: string;
}

/** Typed values by variable label. */
export type Values = Record<string, string>;

export type Token = { text: string } | { variable: string; after: string };

const PLACEHOLDER = /{{(.+?)}}([.,;:]?)/g;

/**
 * Split prompt text into plain text and editable variables. Only declared
 * variables become fields, so literal braces such as `${{ secrets.KEY }}` survive.
 */
export function tokenize(resource: Resource): Token[] {
  const tokens: Token[] = [];
  let last = 0;
  for (const match of resource.text.matchAll(PLACEHOLDER)) {
    const variable = match[1].trim();
    if (!resource.variables.includes(variable)) continue;
    if (match.index > last) tokens.push({ text: resource.text.slice(last, match.index) });
    tokens.push({ variable, after: match[2] });
    last = match.index + match[0].length;
  }
  if (last < resource.text.length) tokens.push({ text: resource.text.slice(last) });
  return tokens;
}

export const valueOf = (values: Values, variable: string) =>
  Object.hasOwn(values, variable) ? values[variable] : '';

export const isEdited = (values: Values) => Object.values(values).some(Boolean);

export const hasMissing = (resource: Resource, values: Values) =>
  tokenize(resource).some((t) => 'variable' in t && !valueOf(values, t.variable).trim());

/** The text to copy: entered values, with `[label]` for anything still empty. */
export const fillText = (resource: Resource, values: Values = {}) =>
  tokenize(resource)
    .map((t) => {
      if ('text' in t) return t.text;
      const value = valueOf(values, t.variable);
      return (value.trim() ? value : `[${t.variable}]`) + t.after;
    })
    .join('');

export const searchText = (r: Resource) =>
  [r.title, r.category, r.description, r.type, r.author, r.license, r.source?.replace(/^https?:\/\/(www\.)?/, ''), ...r.tags, ...r.tools, fillText(r)]
    .join(' ')
    .toLowerCase();
