# Developer prompt research

Reviewed on 2026-12-27. This set contains 30 entries: 22 full CC0 prompts and 8 links. After an independent editorial review, 25 are published for staging and 5 remain drafts; see [Editorial review](#editorial-review). No prompt was run, so usefulness here is an editorial judgment from reading the wording, not a test result.

## Sources and licensing

- **[prompts.chat](https://prompts.chat):** The [repository license](https://github.com/f/prompts.chat/blob/0b5fb18b0302d9d49e22eb5b7c9ab071885bf468/LICENSE) dedicates `prompts.csv` and user-submitted prompt text to the public domain under CC0 1.0. The [site terms](https://prompts.chat/terms) say the same about submissions. Full text comes from `prompts.csv` at commit `0b5fb18`.
- **[awesome-copilot](https://github.com/github/awesome-copilot):** MIT, reviewed at commit `72b50b3`. These entries are agent skills with reusable prompt instructions.
- **[Playwright](https://github.com/microsoft/playwright):** Apache-2.0, reviewed at commit `854ed01`.
- **[GitHub Docs](https://github.com/github/docs):** CC BY 4.0.

MIT, Apache-2.0, and CC BY allow reuse with conditions. They are link-only here to avoid carrying attribution and notice requirements in copied text. No text from them is reproduced.

## Selection

I listed the developer-related titles in prompts.chat, read about 45 candidates in full, and read or sampled 18 from the other sources. Entries needed a clear outcome, a defined output or process, and limited overlap with each other.

The six prototype topics were excluded: pull request review, request tracing, root-cause debugging, regression tests, refactor planning, and decision records. Also excluded were persona-only prompts, preference lists, prompts with incomplete text, and near-duplicates.

## Full prompts

The source column links to the exact lines in the pinned CSV. Trailing whitespace was removed from all entries. Other changes are listed here and under [Wording changes](#wording-changes); the rest of the wording is unchanged.

| Entry | Original | Contributor | Changes | Review notes |
| --- | --- | --- | --- | --- |
| [Review an API diff for breaking changes](../content/resources/dev-api-contract-diff.md) | [API Contract Diff Reviewer](https://github.com/f/prompts.chat/blob/0b5fb18b0302d9d49e22eb5b7c9ab071885bf468/prompts.csv#L128266-L128318) | f | Skill header removed; bundled files inlined under headings; edited in review | Reference rules and checklist are inlined, so no separate files are needed. |
| [Plan an API deprecation and sunset](../content/resources/dev-api-deprecation-plan.md) | [API Deprecation and Sunset Plan Builder (YAML)](https://github.com/f/prompts.chat/blob/0b5fb18b0302d9d49e22eb5b7c9ab071885bf468/prompts.csv#L202915-L203000) | f | Input fields added after existing labels; edited in review | Default notice periods are the contributor's; contracts take precedence. |
| [Write a credential rotation runbook](../content/resources/dev-credential-rotation-runbook.md) | [API Key and Credential Rotation Runbook (JSON)](https://github.com/f/prompts.chat/blob/0b5fb18b0302d9d49e22eb5b7c9ab071885bf468/prompts.csv#L203322-L203403) | f | Input fields added after existing labels; edited in review | Never paste the secret itself; the prompt asks only for descriptions. |
| [Turn a changelog into release notes](../content/resources/dev-release-notes.md) | [Changelog Diff Summarizer for Release Notes](https://github.com/f/prompts.chat/blob/0b5fb18b0302d9d49e22eb5b7c9ab071885bf468/prompts.csv#L128218-L128234) | f | Input fields converted | Short and self-contained. Strong feature candidate. |
| [Explain a SQL query to a stakeholder](../content/resources/dev-sql-explainer.md) | [SQL Query Explainer for Non-Engineers](https://github.com/f/prompts.chat/blob/0b5fb18b0302d9d49e22eb5b7c9ab071885bf468/prompts.csv#L128250-L128262) | f | Input fields converted | Short and self-contained. Strong feature candidate. |
| [Turn incident notes into a report](../content/resources/dev-incident-report.md) | [Incident Timeline Writer](https://github.com/f/prompts.chat/blob/0b5fb18b0302d9d49e22eb5b7c9ab071885bf468/prompts.csv#L128332-L128391) | f | Skill header removed; bundled files inlined under headings; edited in review | Template and severity rubric are inlined. Notes may contain customer data; redact first. |
| [Generate a core project documentation set](../content/resources/dev-project-docs.md) | [Create or Update Project Documentation](https://github.com/f/prompts.chat/blob/0b5fb18b0302d9d49e22eb5b7c9ab071885bf468/prompts.csv#L118014-L118139) | marcosnunesmbs | Skill header removed; edited in review | Needs repository access. The original had no rule against inventing product details; one was added. Still review PRODUCT.md closely. |
| [Prepare an open-source release](../content/resources/dev-open-source-release.md) | [Open Source Release Checklist Builder (YAML)](https://github.com/f/prompts.chat/blob/0b5fb18b0302d9d49e22eb5b7c9ab071885bf468/prompts.csv#L145605-L145669) | f | Edited in review | Asks for its inputs in conversation. |
| [Document a UI component for coding agents](../content/resources/dev-component-spec.md) | [Component Documentation](https://github.com/f/prompts.chat/blob/0b5fb18b0302d9d49e22eb5b7c9ab071885bf468/prompts.csv#L70933-L70997) | gokbeyinac | Input fields converted; edited in review | `${variant}`, `${size}`, and `${shade}` are literal token-name patterns, not user fields. Pairs with the token entry. |
| [Build a design token system from an audit](../content/resources/dev-design-tokens.md) | [Token Architecture](https://github.com/f/prompts.chat/blob/0b5fb18b0302d9d49e22eb5b7c9ab071885bf468/prompts.csv#L70886-L70932) | gokbeyinac | Input fields converted | Assumes an existing style audit. The 2px merge rule and 60-color cap are opinions to adjust. |
| [Write a targeted accessibility checklist](../content/resources/dev-accessibility-checklist.md) | [Accessibility Audit Checklist Writer for Web UIs](https://github.com/f/prompts.chat/blob/0b5fb18b0302d9d49e22eb5b7c9ab071885bf468/prompts.csv#L128007-L128065) | f | Edited in review | States that it is not a conformance certification. Verify cited WCAG criteria. |
| [Fix a blank page after a Vercel deploy](../content/resources/dev-spa-blank-screen.md) | [Fix Blank Screen Issues After Deploy on Vercel (Angular, React, Vite)](https://github.com/f/prompts.chat/blob/0b5fb18b0302d9d49e22eb5b7c9ab071885bf468/prompts.csv#L43253-L43287) | ovulgo22 | Edited in review | Narrow deployment case, unlike the general root-cause prototype. |
| [Build a web performance roadmap](../content/resources/dev-lighthouse-roadmap.md) | [Lighthouse & Performance Optimization](https://github.com/f/prompts.chat/blob/0b5fb18b0302d9d49e22eb5b7c9ab071885bf468/prompts.csv#L72143-L72215) | gokbeyinac | Input fields converted; one output placeholder replaced with `...`; edited in review | Needs browsing or a supplied Lighthouse report. FID, which INP replaced, was removed. |
| [Speed up and clean up Python code](../content/resources/dev-python-performance.md) | [Python Code Performance & Quality Enhancer](https://github.com/f/prompts.chat/blob/0b5fb18b0302d9d49e22eb5b7c9ab071885bf468/prompts.csv#L59967-L60031) | sivasaiyadav8143 | Input fields converted; edited in review | Suggestions come from reading the code, not profiling. Benchmark before and after. |
| [Diagnose cold starts in an Expo and Supabase app](../content/resources/dev-expo-supabase-cold-start.md) | [Expo + Supabase Edge Function Cold Start & Mobile Performance Analysis](https://github.com/f/prompts.chat/blob/0b5fb18b0302d9d49e22eb5b7c9ab071885bf468/prompts.csv#L8105-L8260) | Ted2xmen | None | Stack-specific and analysis-only. Latency judgments are qualitative. |
| [Build or optimize a SQL query](../content/resources/dev-sql-optimizer.md) | [SQL Query Builder & Optimiser](https://github.com/f/prompts.chat/blob/0b5fb18b0302d9d49e22eb5b7c9ab071885bf468/prompts.csv#L69349-L69601) | sivasaiyadav8143 | Input fields converted | Long. The execution plan is simulated, so confirm with EXPLAIN on the real database. |
| [Plan a safe load test](../content/resources/dev-load-test-plan.md) | [Load Test Plan Builder (YAML)](https://github.com/f/prompts.chat/blob/0b5fb18b0302d9d49e22eb5b7c9ab071885bf468/prompts.csv#L146831-L146918) | f | None | Plans a test but does not run one. Confirm permission for the target environment. |
| [Turn a messy bug report into a triage card](../content/resources/dev-bug-triage-card.md) | [Bug Report Normalizer and Triage Card (JSON)](https://github.com/f/prompts.chat/blob/0b5fb18b0302d9d49e22eb5b7c9ab071885bf468/prompts.csv#L148369-L148436) | f | Edited in review | Structures a report; it does not diagnose the bug, so it does not repeat the debugging prototype. |
| [Find dead code that is safe to remove](../content/resources/dev-dead-code-audit.md) | [Dead Code Surgeon - Phased Codebase Audit & Cleanup Roadmap](https://github.com/f/prompts.chat/blob/0b5fb18b0302d9d49e22eb5b7c9ab071885bf468/prompts.csv#L67390-L67471) | ersinkoc | Edited in review | In the original, a HIGH risk label meant safest to delete. The scale is now called Removal Safety. |
| [Get productive in a legacy codebase](../content/resources/dev-legacy-onboarding.md) | [Act as a Legacy Codebase Onboarding Guide](https://github.com/f/prompts.chat/blob/0b5fb18b0302d9d49e22eb5b7c9ab071885bf468/prompts.csv#L219516-L219551) | f | Input fields converted; example defaults dropped; edited in review | Broader than the request-tracing prototype. Section 7 no longer says "Two-week" whatever time is entered. |
| [Write a Conventional Commit message](../content/resources/dev-commit-message.md) | [Conventional Commit Message Generator](https://github.com/f/prompts.chat/blob/0b5fb18b0302d9d49e22eb5b7c9ab071885bf468/prompts.csv#L231-L231) | jeff-nasseri | Edited in review | Now has a field for the diff and tells the AI not to guess the reason for a change. |
| [Translate code between languages](../content/resources/dev-code-translator.md) | [Code Translator — Idiomatic, Version-Aware & Production-Ready](https://github.com/f/prompts.chat/blob/0b5fb18b0302d9d49e22eb5b7c9ab071885bf468/prompts.csv#L66311-L66458) | sivasaiyadav8143 | Input fields converted | Long output. Test translated behavior independently. |

## Links

| Entry | Source | Maintainer | License | Review notes |
| --- | --- | --- | --- | --- |
| [Review Protobuf and gRPC changes](../content/resources/dev-grpc-contract-review.md) | [Source](https://github.com/github/awesome-copilot/blob/72b50b3a8e3730d0d4f715cb8202740894414f74/skills/protobuf-grpc-api-review/SKILL.md) | GitHub Awesome Copilot contributors | MIT | Skill with companion reference files. Links to the skill folder. Added upstream by Mnimiy. |
| [Generate an application from an OpenAPI spec](../content/resources/dev-openapi-app.md) | [Source](https://github.com/github/awesome-copilot/blob/72b50b3a8e3730d0d4f715cb8202740894414f74/skills/openapi-to-application-code/SKILL.md) | GitHub Awesome Copilot contributors | MIT | Broad scope. Review generated authentication and data access code. Added upstream by shibicr93. |
| [Write documentation with Diátaxis](../content/resources/dev-diataxis-writer.md) | [Source](https://github.com/github/awesome-copilot/blob/72b50b3a8e3730d0d4f715cb8202740894414f74/skills/documentation-writer/SKILL.md) | GitHub Awesome Copilot contributors | MIT | Restricts outside sources unless the user supplies them. Added upstream by George Dernikos. |
| [Audit documentation for drift](../content/resources/dev-docs-drift-audit.md) | [Source](https://github.com/github/awesome-copilot/blob/72b50b3a8e3730d0d4f715cb8202740894414f74/skills/docs-sync-audit/SKILL.md) | GitHub Awesome Copilot contributors | MIT | Read-only by default and treats repository text as untrusted. Added upstream by Furkan Reha. |
| [Judge a web performance experiment from traces](../content/resources/dev-web-performance-experiment.md) | [Source](https://github.com/github/awesome-copilot/blob/72b50b3a8e3730d0d4f715cb8202740894414f74/skills/web-performance-investigation/SKILL.md) | GitHub Awesome Copilot contributors | MIT | Advanced. Requires traces. Complements the Lighthouse roadmap. Added upstream by kziechmann-MS. |
| [Migrate Enzyme tests to React Testing Library](../content/resources/dev-enzyme-to-rtl.md) | [Source](https://github.com/github/awesome-copilot/blob/72b50b3a8e3730d0d4f715cb8202740894414f74/skills/react18-enzyme-to-rtl/SKILL.md) | GitHub Awesome Copilot contributors | MIT | Useful only for codebases still on Enzyme. Added upstream by Saravanan Rajaraman. |
| [Repair failing Playwright tests](../content/resources/dev-playwright-healer.md) | [Source](https://github.com/microsoft/playwright/blob/854ed017757ddb4c8f064fbc8360e1f6e2c8921e/packages/playwright/src/agents/playwright-test-healer.agent.md) | Microsoft Playwright contributors | Apache-2.0 | Needs Playwright test tools. It may mark a test `fixme`, so check that real product bugs are not hidden. |
| [Diagnose tests that fail only in CI](../content/resources/dev-ci-test-failures.md) | [Source](https://docs.github.com/en/copilot/tutorials/copilot-cookbook/debug-errors/diagnose-ci-test-failures) | GitHub Docs contributors | CC-BY-4.0 | Example prompts for one narrow case. This URL tracks the live page, so wording can change. |

## Limitations

- CC0 status relies on the prompts.chat license and contributor terms. I did not independently verify that each contributor wrote the text.
- Each full entry's `source` is its live prompts.chat page, which can change. On the review date, the site's text for all 22 matched the pinned CSV before the changes above.
- `prompts.csv` is about 12 MB, so GitHub may not display it at the linked lines. Use the line numbers with a local copy at the pinned commit.
- Full entries with an empty `variables` list expect the input in the conversation or need repository access.
- `tools` names only products an entry is specific to. An empty list means it is not tied to one, not that compatibility was tested. The project documentation, dead code, component, and Expo prompts need codebase access.
- Long prompts and fixed output formats may need trimming before publishing. `published` here means the entry passed a reading review for staging, not that someone has tried it.
- Pinned GitHub links in the link-only entries preserve the reviewed wording but will not show later fixes.

## Editorial review

Second reviewer, 2026-12-27. I read all 30 entries, compared the 22 full texts with `prompts.csv` at the pinned commit, and read the source behind all 8 links. That included the skills' reference files; the docs-drift helper script was only read in part, along with a search for file, network, and command calls. No prompt, skill, or script was run.

### Findings

- **Text and credits:** All 22 full texts matched the pinned CSV apart from the disclosed changes, and the titles and contributors were correct. All 30 source links loaded.
- **Licensing:** The prompts.chat license file and site terms support CC0 for the copied text. The other sources stay link-only.
- **Safety:** I found no offensive hacking content, hidden instructions, or prompt injection. The docs-drift script describes itself as read-only, and the only commands I found it calling are Git ones.
- **Duplicates:** The project validator on `feature/content-library` found no repeated ID, title, source, or text across this set, the six originals, `research/skills`, and `research/power-prompts`. By topic, the CI entry is close to "Fix failing GitHub Actions checks" in the skills set. It stays because it compares passing and failing runs and is a prompt, not a skill.
- **Types:** The six Awesome Copilot entries are now `skill`. The Playwright agent definition is `workflow`, the closest available type. The API diff and incident entries were skills on prompts.chat but stay `prompt`, because they are now single texts to paste.
- **Credits and links:** Skill authors now name the person who added each skill upstream. Four links now open the whole skill folder, so companion files are included.
- **Tools:** Generic values such as "Any AI assistant" were removed to match `docs/content.md`.

### Wording changes

| Entry | Change |
| --- | --- |
| API diff | References to separate files now point to the sections below. A deprecation window no longer makes a breaking change non-breaking. Added optional or nullable response fields. Added an input field. |
| API deprecation | Added the correct header date formats from [RFC 9745](https://www.rfc-editor.org/rfc/rfc9745) and [RFC 8594](https://www.rfc-editor.org/rfc/rfc8594). |
| Credential rotation | Added a warning not to paste the secret. |
| Incident report | File references now point to sections, and severity uses the included rubric. Added an input field. |
| Bug triage, accessibility, blank page | Added an input field. Removed an irrelevant "Stay SFW" rule from accessibility. |
| Commit message | Added an input field, replaced the example footers with a rule to use only supplied details, and told the AI not to guess why a change was made. |
| Component spec | Marked Button as an example and told the AI not to invent values. |
| Dead code | Renamed the inverted risk scale to Removal Safety and swapped its colors. Added build and test checks before deletion, and a rule not to edit during the audit. |
| Legacy codebase | Removed the fixed "Two-week" label. Access to a production replica now depends on team approval. |
| Web performance roadmap | Added a field for measurements and a rule against made-up scores. Removed FID. |
| Open-source release | An unknown test status now blocks release, as a failing one does. |
| Project documentation | Added rules against inventing facts and exposing secret values. |
| Python performance | Bug fixes are listed separately, public names stay unless approved, and unmeasured gains are labeled estimates. |

### Kept as drafts

- **Build or optimize a SQL query:** It presents a simulated execution plan and cost estimates. It suggests `EXPLAIN ANALYZE` without warning that PostgreSQL [actually runs the statement](https://www.postgresql.org/docs/current/sql-explain.html). It also describes index scans as full traversals and recommends full-text indexes for `LIKE`, which are not generally true.
- **Diagnose cold starts in an Expo and Supabase app:** It treats AI calls, external API orchestration, and streaming as misplaced in Edge Functions. [Supabase documents](https://supabase.com/docs/guides/functions) orchestrating calls to LLM APIs and streaming as supported uses.
- **Build a design token system from an audit:** It needs JSON from an earlier audit prompt that is not in this library. Its examples also mix `space-` and `spacing-` names.
- **Generate an application from an OpenAPI spec:** It promises a production-ready application, but a spec does not contain the business logic it asks for.
- **Migrate Enzyme tests to React Testing Library:** The main skill is useful, but its reference files name a Jest option that does not exist (`setupFilesAfterFramework`; the [real one](https://jestjs.io/docs/configuration) is `setupFilesAfterEnv`) and set the async timeout in Jest's config instead of [Testing Library's](https://testing-library.com/docs/dom-testing-library/api-configuration/).

### Before launch

- **Playwright:** The source tells the agent to keep working until tests pass without asking questions. The description now tells users to check changed assertions and skipped tests.
- **Categories:** This set uses nouns such as "Testing" and "Documentation", while the originals use "Test" and "Document". Choose one style when the branches are combined, or the filters will show near-duplicates.
- **Results:** Try the published prompts on real work before featuring any of them.
