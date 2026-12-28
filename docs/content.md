# Content

Each resource is one Markdown file in `content/resources/`. The filename without `.md` is its ID, so `review.md` has the ID `review`. Use lowercase words separated by hyphens, and avoid renaming published files.

The schema is in [`src/lib/schema.ts`](../src/lib/schema.ts). Astro loads the files as the `resources` collection through [`src/content.config.ts`](../src/content.config.ts).

## Example

```md
---
title: Explain a function
description: Get a plain explanation of what a function does.
type: prompt
category: Understand
tags: [onboarding]
tools: []
author: PromptShelf
license: CC0-1.0
variables: [function]
status: draft
access: full
---

Explain what {{function}} does, including its inputs, output, and side effects.
```

## Fields

| Field | Required | Value |
| --- | --- | --- |
| `title` | Yes | Short name |
| `description` | Yes | One-sentence summary |
| `type` | Yes | `prompt`, `workflow`, or `skill` |
| `category` | Yes | One category, such as `Debug`. [`collections.ts`](../src/components/collections.ts) maps it to an Index group; unlisted categories appear under Other |
| `tags` | Yes | List of unique tags, or `[]` |
| `tools` | Yes | Tools the resource is specific to, or `[]` if it is not tied to one |
| `source` | Required for links and third-party text, optional for original PromptShelf methods | Full `https://` URL without a username or password |
| `author` | Yes | Creator's name; `PromptShelf` for originals |
| `license` | Yes | License name; `CC0-1.0` for originals |
| `variables` | Yes | Every variable name used in the body, or `[]` |
| `status` | Yes | `draft` or `published`. [Test it on a real project](../CONTRIBUTING.md#3-test) before publishing |
| `access` | Yes | `full` or `link` |
| `featured` | No | Illustrated slot: `review` or `trace` |

Omit optional fields that do not apply. The prebuild validator rejects unknown fields. Each `featured` slot should have only one resource; the schema checks files individually and cannot detect a second one.

## Body and access

- **`full`:** The body is the complete text people copy. Mark each value to fill in as `{{variable}}`, and list its name in `variables` without the braces.
- **`link`:** The body is empty, `variables` is `[]`, and `source` is required. Use this when redistribution rights are unclear. `license` may be `See source`, which is not accepted for `full` resources.

Astro does not pass the body to the collection schema. `getBodyIssues(data, body)` in `src/lib/schema.ts` checks the body rules and returns a list of problems. Content validation must call it; an Astro build alone does not enforce them.

## Reading resources

Drafts are part of the collection. Filter them out on public pages:

```ts
import { getCollection } from 'astro:content';

const resources = await getCollection('resources', ({ data }) => data.status === 'published');
```

Use `entry.body` for the text to copy. Its placeholders stay in `{{variable}}` form.
