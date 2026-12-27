# Skill research

Reviewed 2026-12-27. This batch adds 24 link-only entries, stored as `content/resources/skill-*.md`. An independent review approved 18 for staging and left 6 as drafts; see [Editorial review](#editorial-review). Titles and descriptions are original; no upstream text or code is copied.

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

## Editorial review

Independent review on 2026-12-27 of the entries at `d39ea4d`. The reviewer read every linked `SKILL.md` in full at the commits listed above, all of the `differential-review` references, and selected scripts and license files. Other bundled files were not fully read. No skill, script, or installer was run, so approval means the entry is accurate and suitable to list, not that the skill was tested. All 24 source links loaded.

`published` here approves an entry for staging on the integration branch. It is not a release decision.

### Kept as drafts

| Entry | Reason | What would clear it |
| --- | --- | --- |
| `gh-fix-ci`, `security-threat-model`, `cli-creator` | The wording is sound, but the source repository is deprecated | A maintained source, or a decision to list deprecated ones with a visible note |
| `validate-data`, `jupyter-notebooks` | The plugin manifest says `Proprietary`, and the steps use companion skills and unfilled connector placeholders such as `~~structured_data` | Clear reuse terms and a version that works alone |
| `agent-browser` | The linked file is a stub marked `hidden: true`. It needs a global install, then loads instructions from the installed CLI, so readers cannot review them at the link. It also tells agents to prefer it over built-in browser tools | A link to the full guide and a check of its login, session, and recording defaults |

### Changes to entries

- `test-driven-development`: the description now says that the rules delete code written before its test.
- `xlsx`: removed "recalculates correctly". The skill itself says a clean recalculation does not prove the formulas are right.
- `frontend-design`: "avoids" the generated look is now "steers away from" it.
- `cli-creator`: "safe credentials" is now "careful credential handling".
- `pptx`: added Node.js and Python to `tools`, since the skill relies on both.

### Caveats on published entries

- **Rights:** Every entry is link-only and copies no upstream text. `doc-coauthoring` has no stated license, so it stays `See source`; Anthropic does include it in its installable example plugin. `build-chatgpt-app` has an Apache-2.0 file in its own folder, but its plugin manifest says `Proprietary`. The entry follows the more specific file. Do not host either one's text without confirming the terms. The two Trail of Bits skills are CC BY-SA 4.0, so adaptations need attribution and the same license.
- **`test-driven-development`:** It can discard work. Commit or stash existing code before using it.
- **`differential-review`:** This is defensive review of a code change. It does ask for attack scenarios and proof-of-concept snippets for the code under review, so use it on code you are authorized to assess. Its optional baseline step checks out another commit, and reports may be saved to the Desktop. Examples lean toward Solidity.
- **`webapp-testing`:** Its helper runs server commands through a shell, and the skill discourages reading the script first. Read it before use.
- **`xlsx`, `pptx`:** Both say their packages are preinstalled, which is true of Anthropic's environment but not of most computers. Both also need LibreOffice.
- **`pdf`:** Includes removing a password the user already knows. It contains no password cracking.
- **`skill-creator`:** Comparison runs start several agents and can use many tokens.
- **`build-chatgpt-app`:** Local testing exposes a development server through a public tunnel.
- **`find-skills`:** Popularity thresholds are not a security check. Read a skill before installing it.
- **`writing-plans`, `systematic-debugging`:** Both refer to other Superpowers skills. The core steps still work without them.
- **Moving sources:** Links follow `main`, so recheck wording and licenses before release.

### prompts.chat comparison

Read the main wording of four listings through the site's public API, and scanned results for code review, debugging, and threat modeling (the last returned none).

- [`mcp-builder`](https://prompts.chat/prompts/cmkfjc5790002jr04u2gz336n) is an older copy of Anthropic's skill without the current TypeScript SDK v2 guidance. [`skill-creator`](https://prompts.chat/prompts/cmkfmnaro0003ld04klts1ln9) is also an earlier version. The publisher links are better.
- [Sniper-Precision Debugging](https://prompts.chat/prompts/cmodnpy2f0001le047uxtf122) covers similar ground to `systematic-debugging` in general terms, without its evidence gathering or stop conditions.
- [Session handoff](https://prompts.chat/prompts/cmy1suawn0001qe02qkuu756u_session-handoff) remains the best addition for a later batch. It is self-contained, excludes secrets, and requires untested work to be stated. The site dedicates user-submitted prompts to CC0; confirm authorship before hosting the text.
