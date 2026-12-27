# Developer prompt research

Reviewed on 2026-12-27. This set contains 30 draft entries: 22 full CC0 prompts and 8 links. No prompt was run, so usefulness here is an editorial judgment from reading the wording, not a test result.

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

The source column links to the exact lines in the pinned CSV. Trailing whitespace was removed from all entries. Other changes are listed; the rest of the wording is unchanged.

| Entry | Original | Contributor | Changes | Review notes |
| --- | --- | --- | --- | --- |
| [Review an API diff for breaking changes](../content/resources/dev-api-contract-diff.md) | [API Contract Diff Reviewer](https://github.com/f/prompts.chat/blob/0b5fb18b0302d9d49e22eb5b7c9ab071885bf468/prompts.csv#L128266-L128318) | f | Skill header removed; bundled files inlined under headings | Reference rules and checklist are inlined, so no separate files are needed. |
| [Plan an API deprecation and sunset](../content/resources/dev-api-deprecation-plan.md) | [API Deprecation and Sunset Plan Builder (YAML)](https://github.com/f/prompts.chat/blob/0b5fb18b0302d9d49e22eb5b7c9ab071885bf468/prompts.csv#L202915-L203000) | f | Input fields added after existing labels | Default notice periods are the contributor's; contracts take precedence. |
| [Write a credential rotation runbook](../content/resources/dev-credential-rotation-runbook.md) | [API Key and Credential Rotation Runbook (JSON)](https://github.com/f/prompts.chat/blob/0b5fb18b0302d9d49e22eb5b7c9ab071885bf468/prompts.csv#L203322-L203403) | f | Input fields added after existing labels | Never paste the secret itself; the prompt asks only for descriptions. |
| [Turn a changelog into release notes](../content/resources/dev-release-notes.md) | [Changelog Diff Summarizer for Release Notes](https://github.com/f/prompts.chat/blob/0b5fb18b0302d9d49e22eb5b7c9ab071885bf468/prompts.csv#L128218-L128234) | f | Input fields converted | Short and self-contained. Strong feature candidate. |
| [Explain a SQL query to a stakeholder](../content/resources/dev-sql-explainer.md) | [SQL Query Explainer for Non-Engineers](https://github.com/f/prompts.chat/blob/0b5fb18b0302d9d49e22eb5b7c9ab071885bf468/prompts.csv#L128250-L128262) | f | Input fields converted | Short and self-contained. Strong feature candidate. |
| [Turn incident notes into a report](../content/resources/dev-incident-report.md) | [Incident Timeline Writer](https://github.com/f/prompts.chat/blob/0b5fb18b0302d9d49e22eb5b7c9ab071885bf468/prompts.csv#L128332-L128391) | f | Skill header removed; bundled files inlined under headings | Template and severity rubric are inlined. Notes may contain customer data; redact first. |
| [Generate a core project documentation set](../content/resources/dev-project-docs.md) | [Create or Update Project Documentation](https://github.com/f/prompts.chat/blob/0b5fb18b0302d9d49e22eb5b7c9ab071885bf468/prompts.csv#L118014-L118139) | marcosnunesmbs | Skill header removed | Needs repository access. It has no explicit rule against inventing product details, so review PRODUCT.md closely. |
| [Prepare an open-source release](../content/resources/dev-open-source-release.md) | [Open Source Release Checklist Builder (YAML)](https://github.com/f/prompts.chat/blob/0b5fb18b0302d9d49e22eb5b7c9ab071885bf468/prompts.csv#L145605-L145669) | f | None | Asks for its inputs in conversation. |
| [Document a UI component for coding agents](../content/resources/dev-component-spec.md) | [Component Documentation](https://github.com/f/prompts.chat/blob/0b5fb18b0302d9d49e22eb5b7c9ab071885bf468/prompts.csv#L70933-L70997) | gokbeyinac | Input fields converted | `${variant}`, `${size}`, and `${shade}` are literal token-name patterns, not user fields. Pairs with the token entry. |
| [Build a design token system from an audit](../content/resources/dev-design-tokens.md) | [Token Architecture](https://github.com/f/prompts.chat/blob/0b5fb18b0302d9d49e22eb5b7c9ab071885bf468/prompts.csv#L70886-L70932) | gokbeyinac | Input fields converted | Assumes an existing style audit. The 2px merge rule and 60-color cap are opinions to adjust. |
| [Write a targeted accessibility checklist](../content/resources/dev-accessibility-checklist.md) | [Accessibility Audit Checklist Writer for Web UIs](https://github.com/f/prompts.chat/blob/0b5fb18b0302d9d49e22eb5b7c9ab071885bf468/prompts.csv#L128007-L128065) | f | None | States that it is not a conformance certification. Verify cited WCAG criteria. |
| [Fix a blank page after a Vercel deploy](../content/resources/dev-spa-blank-screen.md) | [Fix Blank Screen Issues After Deploy on Vercel (Angular, React, Vite)](https://github.com/f/prompts.chat/blob/0b5fb18b0302d9d49e22eb5b7c9ab071885bf468/prompts.csv#L43253-L43287) | ovulgo22 | None | Narrow deployment case, unlike the general root-cause prototype. |
| [Build a web performance roadmap](../content/resources/dev-lighthouse-roadmap.md) | [Lighthouse & Performance Optimization](https://github.com/f/prompts.chat/blob/0b5fb18b0302d9d49e22eb5b7c9ab071885bf468/prompts.csv#L72143-L72215) | gokbeyinac | Input fields converted; one output placeholder replaced with `...` | Needs browsing or a supplied Lighthouse report; otherwise scores may be guessed. Mentions FID, which INP replaced. |
| [Speed up and clean up Python code](../content/resources/dev-python-performance.md) | [Python Code Performance & Quality Enhancer](https://github.com/f/prompts.chat/blob/0b5fb18b0302d9d49e22eb5b7c9ab071885bf468/prompts.csv#L59967-L60031) | sivasaiyadav8143 | Input fields converted | Suggestions come from reading the code, not profiling. Benchmark before and after. |
| [Diagnose cold starts in an Expo and Supabase app](../content/resources/dev-expo-supabase-cold-start.md) | [Expo + Supabase Edge Function Cold Start & Mobile Performance Analysis](https://github.com/f/prompts.chat/blob/0b5fb18b0302d9d49e22eb5b7c9ab071885bf468/prompts.csv#L8105-L8260) | Ted2xmen | None | Stack-specific and analysis-only. Latency judgments are qualitative. |
| [Build or optimize a SQL query](../content/resources/dev-sql-optimizer.md) | [SQL Query Builder & Optimiser](https://github.com/f/prompts.chat/blob/0b5fb18b0302d9d49e22eb5b7c9ab071885bf468/prompts.csv#L69349-L69601) | sivasaiyadav8143 | Input fields converted | Long. The execution plan is simulated, so confirm with EXPLAIN on the real database. |
| [Plan a safe load test](../content/resources/dev-load-test-plan.md) | [Load Test Plan Builder (YAML)](https://github.com/f/prompts.chat/blob/0b5fb18b0302d9d49e22eb5b7c9ab071885bf468/prompts.csv#L146831-L146918) | f | None | Plans a test but does not run one. Confirm permission for the target environment. |
| [Turn a messy bug report into a triage card](../content/resources/dev-bug-triage-card.md) | [Bug Report Normalizer and Triage Card (JSON)](https://github.com/f/prompts.chat/blob/0b5fb18b0302d9d49e22eb5b7c9ab071885bf468/prompts.csv#L148369-L148436) | f | None | Structures a report; it does not diagnose the bug, so it does not repeat the debugging prototype. |
| [Find dead code that is safe to remove](../content/resources/dev-dead-code-audit.md) | [Dead Code Surgeon - Phased Codebase Audit & Cleanup Roadmap](https://github.com/f/prompts.chat/blob/0b5fb18b0302d9d49e22eb5b7c9ab071885bf468/prompts.csv#L67390-L67471) | ersinkoc | None | In the original, a HIGH risk label means safest to delete. That is easy to misread; fix it only as a disclosed edit. |
| [Get productive in a legacy codebase](../content/resources/dev-legacy-onboarding.md) | [Act as a Legacy Codebase Onboarding Guide](https://github.com/f/prompts.chat/blob/0b5fb18b0302d9d49e22eb5b7c9ab071885bf468/prompts.csv#L219516-L219551) | f | Input fields converted; example defaults dropped | Broader than the request-tracing prototype. Section 7 is still titled "Two-week" whatever time is entered. |
| [Write a Conventional Commit message](../content/resources/dev-commit-message.md) | [Conventional Commit Message Generator](https://github.com/f/prompts.chat/blob/0b5fb18b0302d9d49e22eb5b7c9ab071885bf468/prompts.csv#L231-L231) | jeff-nasseri | None | Paste the diff after the prompt. "Why" can be guessed if the diff does not show it. |
| [Translate code between languages](../content/resources/dev-code-translator.md) | [Code Translator — Idiomatic, Version-Aware & Production-Ready](https://github.com/f/prompts.chat/blob/0b5fb18b0302d9d49e22eb5b7c9ab071885bf468/prompts.csv#L66311-L66458) | sivasaiyadav8143 | Input fields converted | Long output. Test translated behavior independently. |

## Links

| Entry | Source | Author | License | Review notes |
| --- | --- | --- | --- | --- |
| [Review Protobuf and gRPC changes](../content/resources/dev-grpc-contract-review.md) | [Source](https://github.com/github/awesome-copilot/blob/72b50b3a8e3730d0d4f715cb8202740894414f74/skills/protobuf-grpc-api-review/SKILL.md) | GitHub Awesome Copilot contributors | MIT | Skill with companion reference files. Added upstream by Mnimiy. |
| [Generate an application from an OpenAPI spec](../content/resources/dev-openapi-app.md) | [Source](https://github.com/github/awesome-copilot/blob/72b50b3a8e3730d0d4f715cb8202740894414f74/skills/openapi-to-application-code/SKILL.md) | GitHub Awesome Copilot contributors | MIT | Broad scope. Review generated authentication and data access code. |
| [Write documentation with Diátaxis](../content/resources/dev-diataxis-writer.md) | [Source](https://github.com/github/awesome-copilot/blob/72b50b3a8e3730d0d4f715cb8202740894414f74/skills/documentation-writer/SKILL.md) | GitHub Awesome Copilot contributors | MIT | Restricts outside sources unless the user supplies them. |
| [Audit documentation for drift](../content/resources/dev-docs-drift-audit.md) | [Source](https://github.com/github/awesome-copilot/blob/72b50b3a8e3730d0d4f715cb8202740894414f74/skills/docs-sync-audit/SKILL.md) | GitHub Awesome Copilot contributors | MIT | Read-only by default and treats repository text as untrusted. Added upstream by Furkan Reha. |
| [Judge a web performance experiment from traces](../content/resources/dev-web-performance-experiment.md) | [Source](https://github.com/github/awesome-copilot/blob/72b50b3a8e3730d0d4f715cb8202740894414f74/skills/web-performance-investigation/SKILL.md) | GitHub Awesome Copilot contributors | MIT | Advanced. Requires traces. Complements the Lighthouse roadmap. Added upstream by kziechmann-MS. |
| [Migrate Enzyme tests to React Testing Library](../content/resources/dev-enzyme-to-rtl.md) | [Source](https://github.com/github/awesome-copilot/blob/72b50b3a8e3730d0d4f715cb8202740894414f74/skills/react18-enzyme-to-rtl/SKILL.md) | GitHub Awesome Copilot contributors | MIT | Useful only for codebases still on Enzyme. Added upstream by Saravanan Rajaraman. |
| [Repair failing Playwright tests](../content/resources/dev-playwright-healer.md) | [Source](https://github.com/microsoft/playwright/blob/854ed017757ddb4c8f064fbc8360e1f6e2c8921e/packages/playwright/src/agents/playwright-test-healer.agent.md) | Microsoft Playwright contributors | Apache-2.0 | Needs Playwright test tools. It may mark a test `fixme`, so check that real product bugs are not hidden. |
| [Diagnose tests that fail only in CI](../content/resources/dev-ci-test-failures.md) | [Source](https://docs.github.com/en/copilot/tutorials/copilot-cookbook/debug-errors/diagnose-ci-test-failures) | GitHub Docs contributors | CC-BY-4.0 | Example prompts for one narrow case. This URL tracks the live page, so wording can change. |

## Limitations

- CC0 status relies on the prompts.chat license and contributor terms. I did not independently verify that each contributor wrote the text.
- Each full entry's `source` is its live prompts.chat page, which can change. On the review date, the site's text for all 22 matched the pinned CSV before the changes above.
- `prompts.csv` is about 12 MB, so GitHub may not display it at the linked lines. Use the line numbers with a local copy at the pinned commit.
- Entries with an empty `variables` list expect the input in the conversation or need repository access.
- The `tools` values are suggestions based on what each prompt needs. Compatibility was not tested.
- Long prompts and fixed output formats may need trimming before publishing. Entries stay in draft until someone tries them.
- Pinned GitHub links in the link-only entries preserve the reviewed wording but will not show later fixes.
