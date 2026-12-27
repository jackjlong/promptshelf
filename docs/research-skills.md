# Skill research

Reviewed 2026-12-27. This batch adds 24 link-only drafts, stored as `content/resources/skill-*.md`. Titles and descriptions are original; no upstream text or code is copied.

## Method

- Cloned each source repository and read the `SKILL.md` files. Longer skills were read in part: the opening instructions plus the section outline or selected sections. Bundled scripts and reference files were mostly not reviewed.
- Did not run any skill, script, or installer. Quality notes are judgments from reading, not test results.
- Chose skills with a clear outcome, concrete steps, and a way to check the result. Preferred official publishers, with two established independent collections for debugging, testing, planning, and security.
- Took licenses from the skill first, then the repository. `See source` marks unclear terms.

## Sources

| Repository | Commit reviewed | Skills | License evidence |
| --- | --- | --- | --- |
| [anthropics/skills](https://github.com/anthropics/skills) | `719bc4d` | 8 | Apache-2.0 `LICENSE.txt` in each selected skill except `doc-coauthoring` |
| [openai/plugins](https://github.com/openai/plugins) | `e9ae26d` | 3 | Apache-2.0 file in `build-chatgpt-app`; the `data-analytics` manifest says `Proprietary` |
| [openai/skills](https://github.com/openai/skills) | `49f948f` | 3 | Apache-2.0 `LICENSE.txt` in each selected skill |
| [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) | `18e8440` | 3 | README says MIT; no root license file |
| [vercel-labs/agent-browser](https://github.com/vercel-labs/agent-browser) | `e461e8e` | 1 | Apache-2.0 `LICENSE` |
| [vercel-labs/skills](https://github.com/vercel-labs/skills) | `cf40f6e` | 1 | MIT `LICENSE` |
| [obra/superpowers](https://github.com/obra/superpowers) | `522986d` | 3 | MIT `LICENSE` |
| [trailofbits/skills](https://github.com/trailofbits/skills) | `c8b8821` | 2 | CC BY-SA 4.0 `LICENSE` |

Links follow each repository's `main` branch, so their content can change after this review.

## Check before publishing

- **OpenAI's older repository is deprecated.** `gh-fix-ci`, `security-threat-model`, and `cli-creator` still live in `openai/skills`, whose README sends readers to `openai/plugins`. They are kept because the current repository has no direct match for the first and third, and its `threat-model` skill depends on files elsewhere in its plugin. Replace or drop them if maintained sources matter more than coverage.
- **Two entries are marked proprietary.** `validate-data` and `jupyter-notebooks` are public to read, but their plugin manifest does not grant an open license. Keep them link-only.
- **`doc-coauthoring` has no license file.** The repository README says only that many of its skills are Apache-2.0.

## Quality notes

| Skill | Why it is included | Limits |
| --- | --- | --- |
| `frontend-design` | Names common generated-design habits and requires a plan review before building | Opinionated; results depend on the brief |
| `mcp-builder` | Covers research, tool design, testing, and evaluation | Substantial process for a small server |
| `webapp-testing` | Clear inspect-then-act method with a server helper | Python Playwright only; waits on network idle, which can stall on apps with constant traffic |
| `skill-creator` | Compares runs with and without the skill | Evaluation tooling is built around Claude |
| `doc-coauthoring` | Tests the draft on a reader without context | Too long for short documents |
| `xlsx` | Requires recalculation and zero formula errors | Needs Python packages and a recalculation tool |
| `pdf` | Covers extraction, forms, OCR, and assembly | OCR and some operations need extra tools |
| `pptx` | Requires content, file, and visual checks | Needs Node and Python tooling |
| `validate-data` | Checks the question, method, numbers, and claims | Refers to companion skills and connectors in its plugin |
| `jupyter-notebooks` | Treats a clean full run as part of finishing | Refers to companion skills and connectors in its plugin |
| `build-chatgpt-app` | Reads current documentation before scaffolding | Works best with OpenAI's documentation tools |
| `gh-fix-ci` | Separates diagnosis from an approved fix | GitHub Actions only; deprecated repository |
| `security-threat-model` | Ties claims to repository evidence and confirms assumptions | Not a vulnerability scan; deprecated repository |
| `cli-creator` | Strong rules for JSON output, credentials, and risky writes | Written for Codex; deprecated repository |
| `react-best-practices` | 70 rules ordered by impact | Some rules apply only to Next.js |
| `composition-patterns` | Focused alternatives to boolean props | Some rules require React 19 |
| `web-design-guidelines` | Bundled rules and terse file and line output | Reviews code, not the rendered page |
| `agent-browser` | Broad browser control with guidance on untrusted pages | The linked file is a short stub; full instructions come from the installed CLI |
| `find-skills` | Requires source checks and consent before installing | Leans on install counts, which do not prove quality |
| `systematic-debugging` | Blocks fixes until the cause is investigated | Strict for trivial bugs |
| `test-driven-development` | Requires seeing the test fail first | Tells the agent to delete code written before its test; review that rule for existing work |
| `writing-plans` | Specifies files, interfaces, and tests per task | Hands off to other Superpowers skills |
| `differential-review` | Combines history, reach, and test coverage | Mentions companion skills that need separate setup |
| `property-based-testing` | Explains when properties do not fit and how tests become meaningless | May need a new test dependency |

## prompts.chat and alternatives

Checked the [prompts.chat skill listings](https://prompts.chat/skills) by newest, by votes, and by keyword (271 skills listed). None were selected:

- Its [`mcp-builder`](https://prompts.chat/prompts/cmkfjc5790002jr04u2gz336n) and [`skill-creator`](https://prompts.chat/prompts/cmkfmnaro0003ld04klts1ln9) listings share names with Anthropic's skills, so this batch links to the publisher.
- [Session handoff](https://prompts.chat/prompts/cmy1suawn0001qe02qkuu756u_session-handoff) is the best runner-up: short, practical, and careful about secrets. It suits a later batch as a full resource if its reuse terms check out.
- Many other listings are narrow file checkers or promote one product. Votes were too low to indicate quality.

Also considered: Vercel's `writing-guidelines` (fetches its rules from the network on every review), Superpowers' `brainstorming` (overlaps with planning), Trail of Bits' `modern-python` (narrow toolchain preferences), and OpenAI's `agents-sdk` (tied to one SDK).
