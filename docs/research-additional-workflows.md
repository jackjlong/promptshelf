# Additional workflow research

Research date: 2026-12-27. This batch adds four original workflows, offered in place of the four held in [Workflow research](research-workflows.md#kept-as-drafts). They cover different jobs, and the held files are unchanged. An independent review approved all four for staging; see [Editorial review](#editorial-review).

None of these workflows has been run. The checks so far are source reading, a comparison with the library, and the project's automated checks.

## Topics

| Entry | Gap it fills | Closest existing entry |
| --- | --- | --- |
| [Feature Flag Retirement Plan](../content/resources/flow-feature-flag-retirement.md) | Retires one flag, including its live settings and release order | [Find dead code that is safe to remove](../content/resources/dev-dead-code-audit.md) covers flags hardcoded in source, among other dead code |
| [Dependency Upgrade Plan](../content/resources/flow-dependency-upgrade-plan.md) | Matches upstream changes to the code that uses them | [Plan an API deprecation and sunset](../content/resources/dev-api-deprecation-plan.md) is for the API's owner, not its user |
| [Fresh Checkout Setup Check](../content/resources/flow-fresh-checkout-setup.md) | Tests the setup guide by following it | [Get productive in a legacy codebase](../content/resources/dev-legacy-onboarding.md) helps a person learn the code; [Audit documentation for drift](../content/resources/dev-docs-drift-audit.md) compares documents with code |
| [Alert Noise Review](../content/resources/flow-alert-noise-review.md) | Judges alerts by their history and past incidents | [Canary Release Decision](../content/resources/flow-canary-release-decision.md) uses metrics for one release |

Release notes were considered and left out. [Turn a changelog into release notes](../content/resources/dev-release-notes.md) already covers that job.

## Sources and additions

The structure and wording were written for PromptShelf under CC0-1.0. The sources informed the methods, and their authors did not review or endorse the entries. As in the first workflow batch, `source` gives the main reference, not the origin of the text. `CONTRIBUTING.md` says to omit `source` for originals; see [Editorial review](#editorial-review).

### Feature Flag Retirement Plan

- PostHog, [Cleaning up stale feature flags](https://posthog.com/docs/feature-flags/cleaning-up-stale-flags): remove the code before disabling the flag, search beyond SDK calls, and review partial rollouts by hand.
- Pete Hodgson, [Feature Toggles](https://martinfowler.com/articles/feature-toggles.html): release, experiment, ops, and permissioning toggles have different lifespans, and unused toggles have a carrying cost.
- Added here: the stop conditions, effects that outlast a check, old running versions, the checkpoint, and the verdict.

### Dependency Upgrade Plan

- Renovate, [Upgrade best practices](https://docs.renovatebot.com/upgrade-best-practices/): read the changelogs, begin with smaller updates, take major versions in sequence, and have others review major ones.
- [Semantic Versioning 2.0.0](https://semver.org/): incompatible changes need a major version, but anything may change below 1.0.
- npm, [npm outdated](https://docs.npmjs.com/cli/v11/commands/npm-outdated): the installed version, the newest allowed by the declared range, and the `latest` tag can all differ.
- Added here: the three effect labels, evidence for "does not affect us", preparation on the current version, and limits on going back.

### Fresh Checkout Setup Check

- Adam Wiggins, [The Twelve-Factor App: Dependencies](https://12factor.net/dependencies): declare dependencies fully, do not rely on tools that happen to be installed, and let a new developer set up with a deterministic build command.
- npm, [npm ci](https://docs.npmjs.com/cli/v11/commands/npm-ci): an example of an install that stops when the manifest and lockfile disagree.
- Added here: following the guide before repairing it, the approval checkpoint, the evidence log, and the second run.

### Alert Noise Review

- Google, [Monitoring Distributed Systems](https://sre.google/sre-book/monitoring-distributed-systems/), Site Reliability Engineering: pages should be urgent, actionable, and need human judgment, and should favor symptoms over causes.
- Google, [Being On-Call](https://sre.google/workbook/on-call/), The Site Reliability Workbook: count distinct incidents, give each alert a playbook entry, and test new alerts before they page.
- Google, [Alerting on SLOs](https://sre.google/workbook/alerting-on-slos/), The Site Reliability Workbook: weigh missed events and detection time as well as false alarms.
- The first source suggests considering rarely exercised alert rules for removal. This workflow is more cautious, because a quiet rule may guard against a rare, serious failure.
- Added here: the six actions, the comparison with past incidents, and the rule about an incident's only alert.

## prompts.chat comparison

Searched the public API on the research date by topic and read the wording of the closest matches. Search is by keyword, so a similar prompt could have been missed. No wording was copied.

| Prompt | Read | Comparison |
| --- | --- | --- |
| [Feature Flag Stale Cleanup Auditor](https://prompts.chat/prompts/cmw38sezu0001kz08zmw4qty1_feature-flag-stale-cleanup-auditor) | Main instructions and part of the removal reference | The closest match. It scans many flags with a script and ranks them, and also removes code before archiving. The new entry takes one flag, needs no script, and looks further into stored data and old versions. |
| [npm Lockfile Change Auditor](https://prompts.chat/prompts/cmx4dbai50009lj07fz98zbtz_npm-lockfile-change-auditor) | Main instructions | Reviews an npm lockfile after it changes. The new entry plans the upgrade first and works with any package manager. |
| [Dev Containers taste](https://prompts.chat/prompts/cmxeehlqd001hlh070jnpurhl_dev-containers-taste) | In full | Good preferences for building an environment. It does not test an existing guide. |
| [Technical Codebase Discovery & Onboarding Prompt](https://prompts.chat/prompts/cmk2mp6ra0001l704179q5un7_technical-codebase-discovery-onboarding-prompt) | Opening sections | Summarizes setup instructions but, in the part read, does not run them. |
| [Node.js Version Pin Consistency Checker](https://prompts.chat/prompts/cmxh8bbtd0009i7082pzny8nk_nodejs-version-pin-consistency-checker) | Opening sections | Checks one cause of setup failure in one ecosystem. |
| [Prometheus Alerting taste](https://prompts.chat/prompts/cmxcz39ad0015kz082bl82thu_prometheus-alerting-taste) | In full | Strong rules for writing alerts, including demoting those that need no action. It recommends a weekly review of pages but does not say how to do one. |
| [Prometheus Alert Rules Linter](https://prompts.chat/prompts/cmxmyg9ff000dl508ko5e0h80_prometheus-alert-rules-linter) | Opening sections | Checks rule files, not whether past alerts were useful. |

## Boundaries and limits

- The flag, dependency, and alert workflows are read-only and end with a plan.
- The setup check starts read-only. After approval it runs project code in a disposable environment, which can include install scripts from outside packages.
- Results depend on access. Flag settings, alert history, and private release notes often sit outside the repository.
- Alert history and setup logs can contain private data. Remove it before pasting them into an AI tool.
- Alert Noise Review introduces an `Operations` category, because no existing category fits on-call work.

## Editorial review

Independent review on 2026-12-27 of the entries at `31eb4e6`. All 10 cited sources loaded, and the claims credited to them were checked against the relevant passages. The seven prompts.chat comparisons were also checked, some in part. No workflow was run, so approval means the wording is sound, not that the results are proven. `published` approves an entry for staging. It is not a release decision.

| Entry | Decision | Corrections |
| --- | --- | --- |
| Feature Flag Retirement Plan | Published | Tests come before removal. The flag keeps its settings until old versions are gone, so a rollback still works. A flag that is still needed now ends early with "keep". User details stay out of the output, and the plan ends with an approval stop. |
| Dependency Upgrade Plan | Published | The draft favored the fewest steps, which conflicted with its main source. It now takes one major version at a time unless a direct jump is supported. It also covers packages brought in by other packages and the risk of delaying a security fix. |
| Fresh Checkout Setup Check | Published | The second run reused an environment that already had tools and caches from the first, which could hide a missing step. It now needs a clean one, and "works with corrections" requires that run to pass. New commands need approval, and project files cannot change the boundaries. |
| Alert Noise Review | Published | A rule that never fires is checked for missing data or a broken condition. A page stays until its automation has proved reliable. Responders' names are left out. |

**Permissions.** Three entries only read and plan. The setup check runs project code, so use a disposable environment without real credentials. The wording cannot enforce any of this; limit the assistant's access as well.

**Source field.** Kept, to match the published originals in the workflow and power-user batches, where it names the main reference for the method. `CONTRIBUTING.md` still says to omit it, so the maintainer should update that rule or remove the field from all of them.

**Other libraries.** Also checked by file name in Awesome Copilot (`72b50b3`), wshobson/agents (`6bd8827`), and GitHub Next Agentics. No wording was copied.

- [LaunchDarkly Flag Cleanup](https://github.com/github/awesome-copilot/blob/main/agents/launchdarkly-flag-cleanup.agent.md) has clear readiness rules, but depends on one service and goes on to edit code and open a pull request.
- [Dependency Upgrade](https://github.com/wshobson/agents/blob/main/plugins/framework-migration/skills/dependency-upgrade/SKILL.md), read in part, also moves one major version at a time. It is mostly npm commands and does not match changes to the code that uses them.
- No close match appeared for the setup check or the alert review.

**Test first.** Try the setup check on a small project, because it is the only entry that runs code. The alert review depends most on complete history.
