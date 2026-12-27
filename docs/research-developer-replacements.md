# Replacement developer prompts

Researched on 2026-12-27. This batch contains five original prompts, all drafts, to fill five developer vacancies. The wording was written for PromptShelf and is released under CC0-1.0. The sources below informed the methods. They did not review or endorse the prompts, and none of their wording was copied.

The prompts have not been run with an AI on real work. A second person should review them, and ideally try them, before they are published.

## Prompts and sources

| Draft | What the user gets | Primary sources | What they support |
| --- | --- | --- | --- |
| [Test an interface using only the keyboard](../content/resources/dev-keyboard-test-script.md) | Step table of keys, expected focus, and results | [APG keyboard interface](https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/), [APG modal dialog](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/), [WCAG 2.1.2](https://www.w3.org/WAI/WCAG22/Understanding/no-keyboard-trap.html), [WCAG 2.4.11](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html) | Tab moves between components and arrow keys usually move inside them. Closing a dialog normally returns focus to what opened it. Focus must be able to leave a control and must not be entirely hidden. |
| [Find time zone bugs before the clocks change](../content/resources/dev-time-zone-test-cases.md) | Case table, fixed-clock tests, and decisions still needed | [Temporal: time zones and ambiguity](https://tc39.es/proposal-temporal/docs/timezone.html), [RFC 5545](https://www.rfc-editor.org/rfc/rfc5545.txt), [RFC 9557](https://www.rfc-editor.org/rfc/rfc9557.txt), [Python zoneinfo](https://docs.python.org/3/library/zoneinfo.html), [PostgreSQL date/time types](https://www.postgresql.org/docs/current/datatype-datetime.html), [tz database theory](https://data.iana.org/time-zones/theory.html) | Local times can be skipped or repeated. Days and hours are different kinds of duration. Rule changes can move future local times. PostgreSQL does not keep the original zone in `timestamp with time zone`. |
| [Find the commit that broke it](../content/resources/dev-git-bisect-plan.md) | Endpoint checks, bisect script, commands, and confirmation steps | [git bisect](https://git-scm.com/docs/git-bisect), [git worktree](https://git-scm.com/docs/git-worktree) | Exit 0 is good, 125 is skip, other codes from 1 to 127 are bad, and anything else aborts. Skipping commits beside the culprit can leave several suspects. Bisect refs are separate for each worktree. |
| [Find what makes a page scroll sideways](../content/resources/dev-css-overflow-diagnosis.md) | Cause, small fix, and before-and-after widths | [CSS Flexbox](https://www.w3.org/TR/css-flexbox-1/), [CSS Grid](https://www.w3.org/TR/css-grid-1/), [CSS Overflow](https://www.w3.org/TR/css-overflow-3/), [CSS Values](https://www.w3.org/TR/css-values-4/), [MDN overflow](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/overflow), [WCAG 1.4.10](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html) | Flex and grid items can have automatic minimum sizes. Viewport units generally ignore scrollbars. `hidden` and `clip` hide overflow instead of removing it. Reflow is checked at 320 CSS pixels, with an exception for content such as data tables. |
| [Change a CLI without breaking people's scripts](../content/resources/dev-cli-compatibility-review.md) | Verdict, old-versus-new table, safer path, and tests | [Command Line Interface Guidelines](https://clig.dev/), [POSIX utility conventions](https://pubs.opengroup.org/onlinepubs/9799919799/basedefs/V1_chap12.html), [Semantic Versioning](https://semver.org/) | Commands, flags, config, and environment variables are interfaces. Prefer additive changes and warn before breaking them. Version numbers depend on a declared public API. |

Some rules are editorial choices, not claims from a source: exit 128 for unexpected bisect results, timeouts treated as skips, silent behavior changes ranked above failures, and the output tables.

## Prompt libraries consulted

I searched prompts.chat for each topic and read the closest matches, in part where noted. Its search returned nothing for "css overflow", "keyboard accessibility", or "cli backward compatible", but broader terms found the entries below.

| Existing prompt | What it does | Gap this batch fills |
| --- | --- | --- |
| [Accessibility Auditor Agent Role](https://prompts.chat/prompts/cmmx2ujnt0001if04ebfarnc3), [Accessibility Testing Superpower](https://prompts.chat/prompts/cmjmk4gsv000jld04pplcmo1e) (both read in part) | Broad WCAG audits | One task, tested key by key |
| [Cron Expression and Maintenance Window Overlap Auditor](https://prompts.chat/prompts/cmxu385xr0009le08arw2ewno), [Cron Schedule Explainer](https://prompts.chat/prompts/cmuz81jmz0004jt044gf2o9xs) (both read in part) | Time changes in cron schedules | Time zone bugs in application code and stored data |
| [Debugging taste](https://prompts.chat/prompts/cmx5tq7sc0001jx073r49vifm), [Git Workflow taste](https://prompts.chat/prompts/cmvey7gf80001l8071joykj04) | Recommend bisecting in one line | The full procedure, including untestable commits |
| [Visual QA & Cross-Browser Audit](https://prompts.chat/prompts/cmmoq1aqr000kle046h0960yk) (read in part) | One checklist item for unintended horizontal scrolling | Finding and proving the cause |
| [Awesome Copilot layout fixes](https://github.com/github/awesome-copilot/blob/72b50b3a8e3730d0d4f715cb8202740894414f74/skills/web-design-reviewer/references/framework-fixes.md) (read in part) | Suggests `overflow-x: hidden` | Fixing the cause without hiding content |
| [Vercel: improve app accessibility](https://vercel.com/kb/prompts/improve-app-accessibility) | Audit and fix, with a keyboard pass included | A reusable script with observed results kept separate from expectations |
| [SheCodes testing prompts](https://www.shecodes.io/prompts/testing) | A two-sentence request for a keyboard test | Defined coverage and output |

I found no close match for CLI compatibility in these searches. That does not mean none exists.

## Overlap with PromptShelf

Checked against every title in `content/resources/` at `7266476`, the closest full texts, and the entries on `origin/research/workflows`.

- **Keyboard:** The accessibility checklist chooses 12 to 20 checks across many areas. This prompt scripts and records one keyboard journey. This is the closest overlap in the batch.
- **Time zones:** "Write tests that catch regressions" is general. This prompt targets one bug class with exact dates.
- **Bisect:** "Find the root cause of a bug" and the systematic debugging entries look for why something fails. This prompt finds when it started.
- **CSS overflow:** No existing entry diagnoses a single layout fault.
- **CLI:** The API entries cover HTTP and gRPC contracts. The CLI Creator skill builds new tools. Neither covers scripts that depend on an existing command.

## Checks

- **Git:** In a throwaway repository with 12 commits, one of them untestable, exit codes 0, 1, and 125 led bisect to the right commit. Exit 128 stopped it. The original checkout's branch and untracked file were unaffected by bisecting in a separate worktree. Tested with Git 2.54.0.
- **Time zones:** Python `zoneinfo` with `America/New_York` confirmed a repeated time, a skipped time, and different results for adding one day and adding 24 hours across a 2026 transition.
- **Not tested:** The keyboard, CSS, and CLI methods were checked against sources only.
