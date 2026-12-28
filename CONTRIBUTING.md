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

### 3. Test

Run every new or materially changed prompt, workflow, or skill before it is published, including ones that only link to an external source. A change is material if it could alter what the AI does, such as new instructions, placeholders, or a different linked version. Fixing a tag or a typo usually isn't.

1. **Choose inputs.** Use realistic examples that are safe to share. Run anything that changes files or systems in a disposable copy.
2. **Write down the expected outcome first.** Make it specific enough that someone else could say whether the output met it.
3. **Run the final wording.** Use exactly what people will copy, with the placeholders filled in. For a link, run the prompt or skill at its source.
4. **Check the output.** Compare it with the expected outcome, and verify its facts, code, and claimed actions yourself. The AI saying it succeeded is not proof.
5. **Fix and repeat.** After any material change, run the new wording again.

If you can't access or run it, or it doesn't meet the expected outcome, leave it as a draft and say why.

Record each resource's test in the pull request, or in a review note linked from it:

```md
**Resource:** ID, plus the source version or commit for a link
**Date:**
**Model and tool:** with versions, if known
**Inputs:**
**Expected outcome:** written before the run
**Result:** what happened, how you checked it, and any failed runs and fixes
**Limits:** what you did not test
```

Include enough detail for someone else to repeat the test. Pull requests are public, so remove secrets and private data, and quote only what you may share.

Some existing resources were added before this rule. Don't describe a resource as tested unless it has a test record.

### 4. Review

Read each file and check it yourself:

- **Useful:** It solves a specific, recurring task and adds something the library lacks.
- **Clear:** It says what to do, what to return, and what to do when information is missing.
- **Tested:** You read the full prompt or linked source, and its test record matches the final wording.
- **Reusable:** Values that change are `{{placeholders}}` with descriptive names. `tools` lists only tools it depends on.
- **Accurate:** The title and description match what it does, without inflated claims.
- **Safe:** It contains no private data, hidden instructions, or unexplained destructive steps.
- **Properly credited:** It meets the rules in [Attribution and licensing](#attribution-and-licensing).

### 5. Publish

Once the test passes, change `status: draft` to `status: published` in the file, then run `npm run validate` again. The importer writes the value in quotes, which is also fine. There is no publish command.

Before merging, someone who didn't write or test the resource checks it and its test record. You don't need to find a reviewer; the maintainer arranges this.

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

### Search palette in a browser

The automated tests do not cover focus. After changing search, the palette, or the preview, run these steps in Chromium with `npm run dev`. Use Ctrl K in place of ⌘K outside macOS. Start each one from a fresh reload.

1. **Selection survives closing.** Search for `test`, press Tab until the second result's title has focus, then press ⌘K, Down 20 times, and Escape. The prompt that was selected in the palette is focused, highlighted, and in view.
2. **Unchanged selection.** Search for `test`, focus a result's star, then press ⌘K and Escape. The same star has focus.
3. **Closed group.** Search for `test`, close the last group, and focus a result in the first group. Press ⌘K, then Up until a prompt from the closed group is selected, then Escape. The search field has focus and the group is still closed.
4. **Row is gone.** On Shelf, search for `test`, focus a result, press ⌘K, clear the query, and press Escape. The search field has focus.
5. **From the header.** Search for `test`, press ⌘K, Down 20 times, and Escape. The search field has focus, and the selected row is highlighted and in view.
6. **Escape order.** Search for `test`, focus a result, and press ⌘K, Down, and Enter. Escape closes the preview, then the palette, then clears the search.
7. **Tab order.** In the palette, Tab goes from the search field to "Back to list" without stopping on the results.
8. **Announcements.** With a screen reader, or by watching the two `role="status"` elements, change the query in the palette. The count is announced once, from inside the dialog. Opening and closing the palette announces nothing.

## Open a pull request

Keep it to one topic. Say what changed and how you checked it. For resources, include the source and the [test record](#3-test) for each one.
