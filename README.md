# PromptShelf

A free, open-source library of prompts, agentic workflows, and AI skills for developers and power users.

## Launch plan

- Browse 100 curated resources with search, filters, and featured collections.
- Copy reusable content or follow a link to the original source.
- Save favorites in your browser without creating an account.
- Create and organize prompts manually.

## Curation

Automate discovery, classification, and duplicate detection. Review usefulness, sources, and reuse permissions before publishing. Link to the source when redistribution rights are unclear.

AI-assisted creation and social media imports are outside the first release.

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
| `npm run build` | Build the static site into `dist/` |
| `npm run preview` | Serve the built site locally |

There is no separate style linter. Dependency versions are exact, and `package-lock.json` is committed. GitHub Actions runs check, lint, test, and build on every push and pull request.

Tailwind loads through `src/styles/global.css`, which a page or layout must import.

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
