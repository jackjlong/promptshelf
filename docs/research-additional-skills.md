# Additional skill research

Reviewed 2026-12-27. This batch adds six link-only developer skills as drafts, separate from the six drafts already held in [`research-skills.md`](research-skills.md). Titles and descriptions are original; no upstream text or code is copied.

## Method

- Read each selected `SKILL.md` in full at the commit below, plus the supporting files named in the provenance table.
- Did not install or run any skill, script, or example command. The notes are judgments from reading, not test results.
- Looked for a clear outcome, a public license, a source that is not archived or marked deprecated, and core steps that work without companion skills.
- Compared candidates with the existing skills and with the `research/workflows` and `research/developer-prompts` branches.
- Left out security and hacking skills, and skills built around deployment or destructive operations.

## Provenance

| Entry | Reviewed source | Also read | License evidence |
| --- | --- | --- | --- |
| `skill-agents-md` | [getsentry/skills `6bc9c0e`](https://github.com/getsentry/skills/tree/6bc9c0e69772c3511c424a063e78f396566927dd/skills/agents-md) | `SOURCES.md` | Apache-2.0 root `LICENSE` |
| `skill-observability-and-instrumentation` | [addyosmani/agent-skills `702dac3`](https://github.com/addyosmani/agent-skills/tree/702dac3bb2282d8c88c003acb15070e21331cd08/skills/observability-and-instrumentation) | None; the bundled checklist was not read | MIT root `LICENSE` |
| `skill-postgres-best-practices` | [supabase/agent-skills `c9be0e9`](https://github.com/supabase/agent-skills/tree/c9be0e931b7930f7d02126d04774d904c381e7d7/skills/supabase-postgres-best-practices) | 10 of the 31 rule files, covering indexes, connections, locking, pagination, query plans, access rules, and primary keys | MIT in the skill metadata and root `LICENSE` |
| `skill-prototype` | [mattpocock/skills `a4351dd`](https://github.com/mattpocock/skills/tree/a4351dd7ce7ab86cc94a183efb05abaccbae2470/skills/engineering/prototype) | `LOGIC.md`, `UI.md` | MIT root `LICENSE` |
| `skill-receiving-code-review` | [obra/superpowers `522986d`](https://github.com/obra/superpowers/tree/522986dabe61efd8bee711a6ffe30df679cf6195/skills/receiving-code-review) | None; it is a single file | MIT root `LICENSE` |
| `skill-source-driven-development` | [addyosmani/agent-skills `702dac3`](https://github.com/addyosmani/agent-skills/tree/702dac3bb2282d8c88c003acb15070e21331cd08/skills/source-driven-development) | None; it is a single file | MIT root `LICENSE` |

Entry links follow each repository's `main` branch, like the existing skill entries. Recheck the wording and license before publishing.

## Why these six

| Entry | What is useful | Nearest existing material | Difference |
| --- | --- | --- | --- |
| `skill-agents-md` | Inspects manifests, CI, and docs before writing, sets a line limit, and checks that paths and commands exist | `dev-project-docs`, `skill-skill-creator` | Writes standing instructions for coding agents, not human documentation or a reusable skill |
| `skill-observability-and-instrumentation` | Ties every signal to a named question and tests the telemetry itself | `flow-incident-postmortem`, `flow-canary-release-decision` | Adds evidence while building, before an incident or rollout |
| `skill-postgres-best-practices` | Small rule files, ordered by impact, with incorrect and correct SQL | `dev-sql-optimizer`, `flow-database-migration-cutover` | Ongoing reference for schema, connections, locking, and queries rather than one query or one migration |
| `skill-prototype` | Separates logic questions from visual ones and gives each a fitting throwaway artifact | `skill-frontend-design`, `skill-writing-plans` | Answers a design question before anyone plans or polishes the build |
| `skill-receiving-code-review` | Requires checking feedback before acting and explains when to push back | `review`, `skill-differential-review` | Handles review comments received; the others produce them |
| `skill-source-driven-development` | Reads installed versions first, ranks sources, and labels what could not be confirmed | `skill-systematic-debugging`, `dev-docs-drift-audit` | Checks framework choices against outside documentation during implementation |

The Postgres entry has the most overlap. If the library should stay smaller, compare it with `dev-sql-optimizer` first.

## Caveats

- **`skill-agents-md`:** Its sample file includes a commit attribution rule. Keep that only if the project wants it. It also suggests making `CLAUDE.md` a symlink to `AGENTS.md`, so check for existing content in either file first.
- **`skill-observability-and-instrumentation`:** Examples use TypeScript, Prometheus, and OpenTelemetry. It mentions companion skills for related work, but the main process stands alone. Its checks include causing an error and test-firing alerts; use staging and tell whoever receives the alerts.
- **`skill-postgres-best-practices`:**
  - The main file is an index, so the `references/` folder must be installed with it.
  - The speedup figures are the publisher's and were not verified.
  - Some examples change server settings, permissions, or table structure. Treat them as patterns to review, not commands to paste into production.
  - `EXPLAIN ANALYZE` runs the query it measures, including writes.
  - Some rules use Supabase-specific functions such as `auth.uid()`.
  - The primary key rule says UUIDv7 needs an extension. PostgreSQL 18 includes [`uuidv7()`](https://www.postgresql.org/docs/18/functions-uuid.html), so check your version.
  - It includes defensive database access rules. It is listed for database quality, not as a security skill.
- **`skill-prototype`:** Prototypes skip tests and most error handling by design. The skill also commits the prototype to a separate branch, so confirm that fits your workflow. Use the validated answer, not the page code, in production.
- **`skill-receiving-code-review`:** The tone rules are strict, including a ban on thanking reviewers. Teams may want to relax them. The verification steps are the reason to list it.
- **`skill-source-driven-development`:** Needs web access and takes longer than coding from memory. It asks for source links in code comments, which some projects will not want.

## prompts.chat and alternatives

Searched the [prompts.chat skill listings](https://prompts.chat/skills) through the public API by newest and by nine topics, including agent instructions, code review, Postgres, observability, and prototypes. The API reported 272 skills. Read the opening portion of these three listings:

| Listing | Decision |
| --- | --- |
| [CLAUDE.md Master](https://prompts.chat/prompts/cmkxxighu0001la04sk9u5jl1_claude-md-master) | Good insistence on repository evidence, but it allows 200 lines, targets one filename, and creates files for many modules. Sentry's version is shorter and works across agents. |
| [SQL Index Recommendation Reviewer](https://prompts.chat/prompts/cmv6dyatr000bl80667elnhdv_sql-index-recommendation-reviewer) | Clear about measuring results, but limited to indexes and built around a Python helper. |
| [Database Migration Safety Review](https://prompts.chat/prompts/cmureuo3w0001lb06x7qn6vyo_database-migration-safety-review) | Practical review steps. Its focus is close to `flow-database-migration-cutover`, and it relies on a bundled scanner. |

The prototype search returned nothing. The observability search returned three unrelated listings; a separate logging search found narrower log tools. Most code review matches were single-purpose checkers.

Other primary sources read in full but not selected:

| Skill | Reason |
| --- | --- |
| [Domain modeling](https://github.com/mattpocock/skills/tree/a4351dd7ce7ab86cc94a183efb05abaccbae2470/skills/engineering/domain-modeling) | Best runner-up. Builds a project glossary and records only consequential decisions. |
| [PR writer](https://github.com/getsentry/skills/tree/6bc9c0e69772c3511c424a063e78f396566927dd/skills/pr-writer) | Strong reviewer-focused writing, but it also creates and updates pull requests and uses Sentry's title types. |
| [Improve codebase architecture](https://github.com/mattpocock/skills/tree/a4351dd7ce7ab86cc94a183efb05abaccbae2470/skills/engineering/improve-codebase-architecture) | Depends on several companion skills. |
| [Wizard](https://github.com/mattpocock/skills/tree/a4351dd7ce7ab86cc94a183efb05abaccbae2470/skills/engineering/wizard) | Useful for manual setup, but it generates scripts that handle credentials and may perform irreversible steps. |

Addy Osmani's [deprecation and migration skill](https://github.com/addyosmani/agent-skills/tree/702dac3bb2282d8c88c003acb15070e21331cd08/skills/deprecation-and-migration) was read only in part. It was dropped because the two research branches already cover API retirement and database cutovers.

## Before publishing

Have someone other than the author review the entries. For Postgres, that review should cover the remaining rule files.

## Editorial review

Independent review on 2026-12-27 of the entries at `f08f7da`. The reviewer read all six `SKILL.md` files at the commits above and their supporting guidance: the prototype guides, the observability checklist, Sentry's `SOURCES.md` and `SPEC.md`, and all 31 Postgres rule files. Each repository's `main` still matched the reviewed commit, was not archived, and had the stated license. All six entry links loaded. No skill or example was run, so approval means the entry is accurate and suitable to list, not that the skill was tested.

`published` approves an entry for staging on the integration branch. It is not a release decision.

| Entry | Decision | Reason |
| --- | --- | --- |
| `skill-agents-md` | Published | Short, checks the repository first, and verifies paths and commands |
| `skill-observability-and-instrumentation` | Published | Complete process from on-call questions to checking the telemetry |
| `skill-prototype` | Published | Clear choice between logic and visual questions, with limits on what reaches production |
| `skill-receiving-code-review` | Published | Practical checks before acting on feedback |
| `skill-source-driven-development` | Published | Ranks sources, treats fetched pages as data, and labels gaps |
| `skill-postgres-best-practices` | Draft | Several rules are wrong or unsafe to copy, as described below |

### Why Postgres stays a draft

Overlap is not the reason: `dev-sql-optimizer` is itself a held draft. These findings come from comparing the rules with official documentation, not from running the SQL.

- **`security-rls-performance`:** Revokes `EXECUTE` on a helper from `authenticated`, then calls that helper in a policy. PostgreSQL runs policies [with the querying user's privileges](https://www.postgresql.org/docs/current/ddl-rowsecurity.html), so those users would get a permission error. [Supabase's own guide](https://supabase.com/docs/guides/database/postgres/row-level-security) grants `EXECUTE` in this case.
- **`security-rls-basics` with `conn-pooling`:** One rule stores the current user with a session-level `SET`; the other recommends transaction pooling. PgBouncer [does not support `SET` in that mode](https://www.pgbouncer.org/features.html), so one request could run with another user's identity.
- **`conn-prepared-statements`:** Offers SQL `PREPARE` and `DEALLOCATE` as a fix for transaction pooling, which the same PgBouncer page lists as unsupported.
- **`lock-deadlock-prevention`:** Says one `UPDATE` takes all its row locks atomically. Row locks are taken as rows are processed, so two such updates can still deadlock. The rule's first fix, locking rows in a fixed order, is sound.
- **Smaller errors:** Plain `VACUUM` [does not block normal reads and writes](https://www.postgresql.org/docs/current/routine-vacuuming.html), `work_mem` [applies per operation, not per connection](https://www.postgresql.org/docs/current/runtime-config-resource.html), and `LIKE '%term%'` [can use a trigram index](https://www.postgresql.org/docs/current/pgtrgm.html).

To clear it, wait for upstream fixes to the first four rules, or decide to list it with a visible warning. The entry cannot show one today.

### Changes to entries

- `skill-source-driven-development`: replaced "exact version" in the title. Manifests often give a version range, so check the lockfile too.
- `skill-postgres-best-practices`: removed "holds up under load", which the skill cannot promise.
- `skill-agents-md`: category is now `Documentation`, matching the integration branch.

The caveats above still apply to the published entries. For `skill-agents-md`, the sample's commit attribution rule is worded as mandatory, so remove it unless the project requires it.

### prompts.chat comparison

Searched the public API for all six topics and read the main wording of four listings. None replaces a published entry.

- [CLAUDE.md Master](https://prompts.chat/prompts/cmkxxighu0001la04sk9u5jl1_claude-md-master): thorough, but produces longer files and more of them.
- [Structured Logging Schema and Correlation Spec Builder](https://prompts.chat/prompts/cmy5da2720001pc27logs002): a good logging plan, but it does not cover metrics, alerts, or testing the output.
- [SQL Index Recommendation Reviewer](https://prompts.chat/prompts/cmv6dyatr000bl80667elnhdv_sql-index-recommendation-reviewer) and [PostgreSQL EXPLAIN ANALYZE Bottleneck and Index Advisor](https://prompts.chat/prompts/cmxzt4cw5000djp07qazueaur): narrower than the Supabase skill, but more careful about testing indexes before adopting them. Either is worth reviewing if Postgres coverage is needed sooner. Their scripts were not reviewed.
