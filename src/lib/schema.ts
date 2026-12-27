import { z } from 'astro/zod';

export const RESOURCE_TYPES = ['prompt', 'workflow', 'skill'] as const;
export const RESOURCE_STATUSES = ['draft', 'published'] as const;
export const RESOURCE_ACCESS = ['full', 'link'] as const;
export const FEATURED_SLOTS = ['review', 'trace'] as const;

/** License value for link-only resources whose terms live at the source. */
export const SEE_SOURCE = 'See source';

const text = z.string().trim().min(1);
const uniqueList = z.array(text).refine((items) => new Set(items).size === items.length, {
  error: 'Remove duplicate values',
});

/** Accepts absolute https URLs only, without embedded credentials. */
export function isSafeSource(value: string): boolean {
  if (!/^https:\/\/[^\s\\]+$/i.test(value) || !URL.canParse(value)) return false;
  const url = new URL(value);
  return url.protocol === 'https:' && !url.username && !url.password;
}

export const resourceSchema = z
  .object({
    title: text,
    description: text,
    type: z.enum(RESOURCE_TYPES),
    category: text,
    tags: uniqueList,
    tools: uniqueList,
    source: z
      .string()
      .refine(isSafeSource, { error: 'Use a full https:// URL without a username or password' })
      .optional(),
    author: text,
    license: text,
    variables: uniqueList,
    status: z.enum(RESOURCE_STATUSES),
    access: z.enum(RESOURCE_ACCESS),
    featured: z.enum(FEATURED_SLOTS).optional(),
  })
  .superRefine((data, ctx) => {
    if (data.access === 'link' && !data.source) {
      ctx.addIssue({ code: 'custom', path: ['source'], message: 'Link-only resources need a source' });
    }
    if (data.access === 'link' && data.variables.length > 0) {
      ctx.addIssue({ code: 'custom', path: ['variables'], message: 'Link-only resources have no variables' });
    }
    if (data.access === 'full' && data.license === SEE_SOURCE) {
      ctx.addIssue({ code: 'custom', path: ['license'], message: `"${SEE_SOURCE}" is for link-only resources` });
    }
  });

export type Resource = z.infer<typeof resourceSchema>;

/** Returns each unique {{variable}} name in order of first appearance. */
export function extractVariables(body: string): string[] {
  return [...new Set([...body.matchAll(/{{(.+?)}}/g)].map((match) => match[1].trim()))];
}

/**
 * Checks the rules that need the Markdown body, which Astro does not pass to
 * collection schemas. Returns one message per problem, or an empty array.
 */
export function getBodyIssues(data: Pick<Resource, 'access' | 'variables'>, body = ''): string[] {
  const hasBody = body.trim().length > 0;
  if (data.access === 'link') {
    return hasBody ? ['Link-only resources must have an empty body'] : [];
  }
  if (!hasBody) return ['Full resources need a body'];

  const used = extractVariables(body);
  return [
    ...used.filter((name) => !data.variables.includes(name)).map((name) => `Undeclared variable: ${name}`),
    ...data.variables.filter((name) => !used.includes(name)).map((name) => `Unused variable: ${name}`),
  ];
}
