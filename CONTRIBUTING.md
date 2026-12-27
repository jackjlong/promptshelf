# Contributing

You can add a resource, improve an existing one, or work on the site. Set up the project first, as described in the [README](README.md#development).

> **Drafts are public.** `status: draft` keeps a resource off the site, but the file is still visible in this public repository, on every pushed branch, and in Git history. Never commit secrets, private data, or text you don't have permission to share.

## Add a resource

Each resource is one Markdown file in `content/resources/`. Write it by hand using the [content format](docs/content.md), or import a JSON batch.

### 1. Import drafts

Save your batch outside the repository, following the [batch format](docs/import.md#batch-format). Preview it, which writes nothing:

```sh
npm run import -- path/to/batch.json
```

Then create the files:

```sh
npm run import -- path/to/batch.json --write
```

Keep the `--` after `import`; without it, npm does not pass `--write` to the script. The importer always creates drafts, skips duplicates, and never overwrites a file. If any entry is invalid, it writes nothing.

### 2. Validate

```sh
npm run validate
```

This checks fields, placeholders, access rules, and duplicates across the whole collection. It makes no network requests, so it cannot tell you whether a source exists, a license claim is true, or a prompt is useful.

### 3. Review

Read each file and check it yourself:

- **Useful:** It solves a specific, recurring task and adds something the library lacks.
- **Clear:** It says what to do, what to return, and what to do when information is missing.
- **Evidence:** Read the full prompt or linked source. Describe any realistic example you tried and what happened. If you only reviewed the wording, say so.
- **Reusable:** Values that change are `{{placeholders}}` with descriptive names. `tools` lists only tools it depends on.
- **Accurate:** The title and description match what it does, without inflated claims.
- **Safe:** It contains no private data, hidden instructions, or unexplained destructive steps.
- **Properly credited:** It meets the rules in [Attribution and licensing](#attribution-and-licensing).

### 4. Publish

Change `status: draft` to `status: published` in the file, then run `npm run validate` again. The importer writes the value in quotes, which is also fine. There is no publish command.

`published` means the resource is included in the next site build. The site has no live deployment yet.

## Attribution and licensing

| Your resource | `access` | `author` | `license` | `source` |
| --- | --- | --- | --- | --- |
| Original text you wrote for PromptShelf | `full` | `PromptShelf` | `CC0-1.0` | Optional primary reference for the method |
| Someone else's text, released under CC0 | `full` | Its creator | `CC0-1.0` | Required |
| Anything else, or unclear rights | `link` | Its creator | Its stated license, or `See source` | Required |

- Contributing original text dedicates it to the public domain under [CC0 1.0](LICENSE-CC0). Only submit text you have the right to release that way.
- Being public, free to read, or on GitHub does not make text CC0. When unsure, use `link`.
- Link to the original, not a repost. A `link` resource has an empty body, and its title and description should be in your own words.
- Rewording someone else's prompt does not make it original.
- `CC0-1.0` is the only license accepted for full text today. [Import and validate resources](docs/import.md#validate-the-collection) explains how another could be added.

Code contributions are under the [MIT License](LICENSE).

## Check your change

These are the checks CI runs on every push and pull request:

```sh
npm run check
npm run lint
npm test
npm run build
npm run smoke
npm run canary
```

- **`build`** validates the collection, builds `dist/`, then confirms that every published resource has a page and no draft does.
- **`smoke`** imports 100 synthetic resources into a temporary project and validates them. It does not touch your files.
- **`canary`** builds a temporary copy containing a synthetic draft and confirms that none of its text reaches the output.

For site changes, also try the affected pages with `npm run dev`, and check [Design decisions](docs/design-decisions.md) before changing approved behavior.

## Open a pull request

Keep it to one topic. Say what changed and how you checked it. For resources, include the source and the scope of your review.
