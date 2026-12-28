# Import and validate resources

Resources live in `content/resources/<id>.md`. The importer turns a JSON batch into draft files, and the validator checks the whole collection. Neither one makes network requests.

Both scripts need Node 22 or later and the `yaml` package.

## Import a batch

Preview first. This writes nothing:

```sh
node scripts/import.mjs docs/examples/import-batch.json
```

Then create the files:

```sh
node scripts/import.mjs path/to/batch.json --write
```

The [example batch](examples/import-batch.json) shows the format. Its second entry is a placeholder, so don't write it to the real collection.

- **Invalid entries stop the batch.** Every problem is listed and nothing is written.
- **Duplicates are skipped.** The rest of the batch continues, so an extended batch can be run again. Read the skipped list: a match on ID or title alone may be a different resource that needs a new name.
- **Existing files are never overwritten.** Edit them directly to make changes.
- **Everything arrives as a draft.** After [testing and reviewing](../CONTRIBUTING.md#3-test) each one, change `status` to `published` in the file.

## Batch format

A batch is a JSON array. Each entry uses the fields below plus `body` and an optional `id`. Unknown fields are errors.

| Field | Required | Value |
| --- | --- | --- |
| `id` | No | Lower-kebab-case filename. Defaults to one made from the title. |
| `title`, `description`, `category` | Yes | One line of text |
| `type` | Yes | `prompt`, `workflow`, or `skill` |
| `tags`, `tools` | Yes | List of strings, which may be empty |
| `author`, `license` | Yes | One line of text |
| `access` | Yes | `full` or `link` |
| `source` | For `link`, and for `full` unless `author` is `PromptShelf` | Public `https://` URL |
| `variables` | No | Defaults to the placeholders in `body` |
| `status` | No | Only `draft` is accepted |
| `featured` | No | `review` or `trace` |
| `body` | For `full` | Resource text |

In the Markdown files, the ID is the filename, the body follows the frontmatter, and `variables` and `status` are required.

## Validate the collection

```sh
node scripts/validate.mjs
```

It exits with an error if any file breaks these rules:

- **Full access:** The body has text, and the license allows hosting. Only `CC0-1.0` is accepted for now, written exactly that way. `source` is required unless `author` is `PromptShelf`. Drafts follow the same rules.
- **Link access:** The body is empty, and `source` is present. The license may be `See source` or any other stated license.
- **Placeholders:** `variables` lists exactly the `{{variable}}` names in the body. Names start with a letter and use letters, numbers, `_`, `-`, or single spaces between words. Any other use of `{{` is an error.
- **Sources:** Only `https://` URLs on public domain names, without credentials. The scripts don't check that a page exists.
- **Hidden characters:** Control characters and invisible direction or tag characters are rejected.
- **Featured slots:** Each of `review` and `trace` is used at most once, counting drafts.
- **Duplicates:** No two resources share an ID, title, source, or body.

To host text under another license, first confirm its terms, then add its SPDX ID to `HOSTABLE_LICENSES` in `scripts/lib/resources.mjs`. Until then, use link access.

## How duplicates are matched

- **ID and title:** Case and punctuation are ignored, except `+` and `#` in titles, so C and C++ stay distinct.
- **Source:** `www.`, trailing slashes, and common tracking parameters are ignored. Two resources from one page need different `#section` links. On GitHub, a skill's directory (`/tree/<ref>/<path>`) and its `SKILL.md` page (`/blob/<ref>/<path>/SKILL.md`) count as one source. Different refs stay distinct.
- **Body:** Case, spacing, and placeholder names are ignored. Reworded copies are not detected.

## Run the tests

```sh
node --test tests/import.test.mjs
```
