# PromptShelf

A free, open-source library of prompts, agentic workflows, and AI skills for developers and power users.

## Status

PromptShelf is in development and has no live site yet.

**Works now, when run locally:**

- Browse 100 curated prompts, workflows, and skills through a handpicked shelf or a complete index grouped by category, and search them.
- Fill in placeholders and copy the result, or follow a link to the original source.
- Save favorites in your browser without an account.
- Import resources from JSON as drafts, validate them, and publish them by editing a file.

**Planned for launch:**

- Filters and more featured collections.
- Creating and organizing your own prompts by hand.
- Automated help with discovery and classification. Current checks validate the resource format and flag duplicates, but can miss reworded copies.

AI-assisted creation and social media imports are outside the first release.

## Contribute

[CONTRIBUTING.md](CONTRIBUTING.md) covers adding a resource, quality criteria, attribution, and licensing. New and materially changed resources must [prove useful on a real project](CONTRIBUTING.md#3-test) before they are published, and a person reviews usefulness, sources, and reuse permissions.

**Drafts are public.** They stay off the site, but anyone can read them in this repository.

## Development

PromptShelf is a static [Astro](https://astro.build) site with strict TypeScript, React islands, and Tailwind CSS 4. It needs Node 22.23.4 or later in the 22 line; `.nvmrc` pins the version used in CI and deployment.

```sh
nvm install
npm ci
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run check` | Type-check Astro and TypeScript files; fails on errors |
| `npm run lint` | Run the same `astro check` diagnostics, but also fail on warnings |
| `npm test` | Run `tests/*.test.mjs` with Node's built-in test runner |
| `npm run import -- <batch.json>` | Preview a JSON import; add `--write` to create draft files |
| `npm run validate` | Check every resource in `content/resources/` |
| `npm run build` | Validate content, build the static site into `dist/`, and check that only published resources have pages |
| `npm run smoke` | Test importing and validating 100 synthetic resources in a temporary project |
| `npm run canary` | Build a temporary copy with a synthetic draft and check that none of it reaches the output |
| `npm run preview` | Serve the built site locally |

There is no separate style linter. Dependency versions are exact, and `package-lock.json` is committed. GitHub Actions runs check, lint, test, build, smoke, and canary on every push and pull request.

Tailwind loads through `src/styles/global.css`, which a page or layout must import.

More detail:

- [Content format](docs/content.md)
- [Import and validation](docs/import.md)
- [Design decisions](docs/design-decisions.md)

## Deployment

The site is configured for Cloudflare Pages but is not connected to a Cloudflare project yet. To connect it, create a Pages project from this GitHub repository with:

- **Framework preset:** Astro
- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Production branch:** `main`

Name the project `promptshelf`, or change `name` in `wrangler.jsonc` to match. Cloudflare reads the Node version from `.nvmrc`. No environment variables or secrets are needed. Set `site` in `astro.config.mjs` once the production URL is known.

## License

- **Software:** PromptShelf's code is available under the [MIT License](LICENSE).
- **Original prompts:** Original prompt text published by this project, including original text prompts within workflows and skills, is dedicated to the public domain under [CC0 1.0 Universal](LICENSE-CC0).
- **Third-party content:** Third-party content retains its own terms. Linking to a resource does not relicense it.
