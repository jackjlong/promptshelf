# Workflow research

Research date: 2026-12-27. This batch contains 20 entries: 14 links and 6 original workflows. An independent review approved 16 for staging and left 4 as drafts; see [Editorial review](#editorial-review). Nothing here was run, so usefulness claims rest on reading the source, not on test results.

## How entries were chosen

- Each entry has several dependent steps and a clear output, decision, or stopping point.
- The source wording was opened and read. Bundled files were read only where the review notes say so.
- External workflows are links only, even when the source allows reuse. Their license field gives the terms stated at the source.
- Original workflows are by PromptShelf under CC0-1.0. Their `source` field is the main reference behind the method, not a copy of the text. The referenced pages keep their own terms.
- Links point to the default branch, so the content can change. The commits below record what was reviewed.

## Linked workflows

| Entry | Source | Why it was chosen | Limits |
| --- | --- | --- | --- |
| [CI Failure Doctor](../content/resources/flow-ci-failure-doctor.md) | [GitHub Next](https://github.com/githubnext/agentics/blob/main/workflows/ci-doctor.md) | Separates root cause from symptoms, states confidence, avoids duplicate issues, and treats logs as untrusted. | Needs GitHub Agentic Workflows. |
| [Issue Arborist](../content/resources/flow-issue-arborist.md) | [GitHub Next](https://github.com/githubnext/agentics/blob/main/workflows/issue-arborist.md) | Conservative linking rules and limits on each run. | Reads up to 100 open issues per run and changes the tracker. |
| [Rotating Repository Quality Review](../content/resources/flow-repository-quality-rotation.md) | [GitHub Next](https://github.com/githubnext/agentics/blob/main/workflows/repository-quality-improver.md) | Remembers past focus areas so that reviews vary. | Asks for custom focus areas about 60% of the time, so quality may vary. |
| [Flaky Test Detection and Retry](../content/resources/flow-flaky-test-retry.md) | [Anthropic](https://github.com/anthropics/claude-code-action/blob/main/examples/test-failure-analysis.yml) | Compact example of structured output controlling a CI step. | The example has no retry limit, and its confidence score is the model's own estimate. The CI workflow must allow manual dispatch. |
| [Subagent-Driven Development](../content/resources/flow-subagent-driven-development.md) | [Superpowers](https://github.com/obra/superpowers/blob/main/skills/subagent-driven-development/SKILL.md) | Separates the implementer from the reviewer and keeps a ledger. | Depends on other files in the package and is designed to continue without routine check-ins. |
| [Spec-to-Code Convergence Check](../content/resources/flow-spec-convergence.md) | [Spec Kit](https://github.com/github/spec-kit/blob/main/templates/commands/converge.md) | Traces every gap to a requirement and only appends tasks. | Needs Spec Kit files and runs after implementation. |
| [Feature Idea to PRD](../content/resources/flow-feature-idea-to-prd.md) | [AI Dev Tasks](https://github.com/snarktank/ai-dev-tasks/blob/main/create-prd.md) | Limits questions and includes non-goals. | Pairs with `generate-tasks.md` in the same repository. |
| [Blameless Incident Postmortem](../content/resources/flow-incident-postmortem.md) | [Awesome Copilot](https://github.com/github/awesome-copilot/blob/main/skills/incident-postmortem/SKILL.md) | Forbids invented facts and separates triggers from root causes. | Uses template files stored beside it. |
| [Measured Optimization Loop](../content/resources/flow-measured-optimization-loop.md) | [Every](https://github.com/EveryInc/compound-engineering-plugin/blob/main/skills/ce-optimize/SKILL.md) | Requires a baseline, approval, and stopping rules. | Key details live in its `references/` files. Spending is uncapped unless a limit is set. |
| [Product Pulse Report](../content/resources/flow-product-pulse.md) | [Every](https://github.com/EveryInc/compound-engineering-plugin/blob/main/skills/ce-product-pulse/SKILL.md) | Read-only, short, and excludes personal data from saved reports. | Needs access to product data. |
| [Issue to Merged PR Demo](../content/resources/flow-issue-to-merged-pr.md) | [Claude Cookbooks](https://github.com/anthropics/claude-cookbooks/blob/main/managed_agents/CMA_orchestrate_issue_to_pr.ipynb) | Shows recovery from CI failure and review feedback. | The demo allows every tool call and merges in a mock repository. Add approvals before real use. |
| [Sandboxed Code Migration](../content/resources/flow-sandboxed-code-migration.md) | [OpenAI Cookbook](https://github.com/openai/openai-cookbook/blob/main/examples/agents_sdk/sandboxed-code-migration/sandboxed_code_migration_agent.md) | Isolates each service and returns a patch instead of changing the original. | Covers one API migration in two sample services. The live run uses a paid API. |
| [Database Migration Cutover Runbook](../content/resources/flow-database-migration-cutover.md) | [prompts.chat](https://prompts.chat/prompts/cmxu3igjx0005jw081t12z25i_production-database-migration-cutover-runbook-yaml) | Ordered gates, reconciliation, and rollback triggers. | Produces a plan that needs a database specialist's review. |
| [API Deprecation and Consumer Migration](../content/resources/flow-api-deprecation-migration.md) | [prompts.chat](https://prompts.chat/prompts/cmxso44v5000ll008telr2ynj_api-deprecation-and-consumer-migration-plan-json) | Covers consumer tiers, brownouts, and evidence for shutdown. | Default dates are examples. |

## Original workflows

The structure and wording were written for PromptShelf. These sources informed the methods. Their authors did not review or endorse the entries.

### Customer Evidence to Product Bet

[Entry](../content/resources/flow-discovery-to-product-bet.md). Based on Teresa Torres, [Opportunity Solution Trees](https://www.producttalk.org/opportunity-solution-trees/), Product Talk.

- From the source: one outcome, opportunities drawn from customer stories, three solutions for one target, and tests of the riskiest assumptions. It suggests mapping after three to four stories.
- Added here: evidence IDs, two checkpoints, criteria set before testing, and a decision record.

### Experiment Design to Ship Decision

[Entry](../content/resources/flow-experiment-design-to-decision.md). Based on Fabijan et al., [Diagnosing Sample Ratio Mismatch in Online Controlled Experiments](https://exp-platform.com/Documents/2019_KDDFabijanGupchupFuptaOmhoverVermeerDmitriev.pdf), KDD 2019.

- From the source: a chi-square check of the split, a mismatch usually invalidates results, and diagnosis by segment and filter.
- Added here: the locked plan, decision rules, and amendments. The fallback threshold of 0.001 and the rule against reweighting users are editorial defaults. Neither appears in the paper.

### Parallel Worktree Delivery

[Entry](../content/resources/flow-parallel-worktree-delivery.md). Based on the [Git worktree documentation](https://git-scm.com/docs/git-worktree) and Anthropic, [How we built our multi-agent research system](https://www.anthropic.com/research/multi-agent-research-system).

- From the sources: how linked worktrees behave, and briefs with an objective, output format, tools, and boundaries. Anthropic reports about 15 times the tokens of a chat for multi-agent systems and says most coding tasks have fewer parallel parts than research. That is why the workflow can decide not to split.
- Added here: file ownership, a shared contract, the merge gate, and the limit of two retries.

### Canary Release Decision

[Entry](../content/resources/flow-canary-release-decision.md). Based on Google, [Canarying Releases](https://sre.google/workbook/canarying-releases/), The Site Reliability Workbook.

- From the source: a simultaneous control, the risk of before-and-after comparisons, representative size and duration, metrics tied to service objectives, and one canary at a time.
- The source suggests "perhaps no more than a dozen" metrics. The limit of about ten is an editorial choice.
- Added here: readiness checks, promote, hold, and rollback rules, and a time limit for holds.

### Agent Change Evaluation Gate

[Entry](../content/resources/flow-agent-eval-regression-gate.md). Based on Anthropic, [Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents).

- From the source: 20 to 50 cases from real failures, balanced cases, reference solutions, isolated trials, separate capability and regression sets, and reading transcripts.
- Added here: held-out cases, a frozen comparison, the three verdicts, and the minimum of three trials when budget allows.

### Bug Report to Minimal Test Case

[Entry](../content/resources/flow-minimal-bug-reproduction.md). Based on Andreas Zeller et al., [Reducing Failure-Inducing Inputs](https://www.debuggingbook.org/html/DeltaDebugger.html), The Debugging Book, which explains the delta debugging method of Zeller and Hildebrandt (2002). Also informed by GCC, [How to Minimize Test Cases for Bugs](https://gcc.gnu.org/bugs/minimize.html), and Stack Overflow, [How to create a Minimal, Reproducible Example](https://stackoverflow.com/help/minimal-reproducible-example).

- From the sources: remove large pieces before small ones, use three outcomes (pass, fail, unresolved), and stop when no single part can be removed (Zeller); try a direct small case first, and go back to the last failing version when a cut loses the bug (GCC); make the case minimal, complete, and tested in a fresh environment (Stack Overflow).
- Added here: the failure signature, the working comparison case, handling of intermittent bugs, safety boundaries, and stopping before a fix.
- The book is under CC BY-NC-SA 4.0. Only its method was used, not its text or code.

## Reviewed commits

| Repository | Commit |
| --- | --- |
| githubnext/agentics | `139fa09ef17cde4135e696ff8e7af09bc5ddfa6e` |
| anthropics/claude-code-action | `a1c1ca95b1c7d4bc259239f197fef687e3c00ebf` |
| obra/superpowers | `522986dabe61efd8bee711a6ffe30df679cf6195` |
| github/spec-kit | `571736d35db0f0611f2faf90bc0703f2eb632670` |
| snarktank/ai-dev-tasks | `efbffaac10e68c94e14aaa587c79b7d5015b5ebd` |
| github/awesome-copilot | `72b50b3a8e3730d0d4f715cb8202740894414f74` |
| EveryInc/compound-engineering-plugin | `3caca6887f0f81651556f5c6479b7c314343cfe7` |
| anthropics/claude-cookbooks | `6456e20168a6041444f863c702f8b742497b27a1` |
| openai/openai-cookbook | `b8ec4a508f9859d31c675a8719b70c8873d72020` |

prompts.chat entries were read through its public API and have no commit to record.

## Considered and left out

- **GitHub Next VEX Generator:** it maps an alert dismissed as "tolerable risk" to "inline mitigations already exist". Accepting a risk does not show that a mitigation exists, so the generated security statement could be false.
- **GitHub Next Tech Content Editorial Board:** it simulates named public experts and pushes strongly for a pull request on every run.
- **GitHub Next Discussion Task Miner:** useful, but close to Issue Arborist and limited to repositories that use Discussions.
- **prompts.chat Multi-Agent Coding Workflow and Implementation Workflow:** both overlap with the stronger orchestration entries here.
- **Awesome Copilot Technical Spike and DevOps Rollout Plan:** the spike asks for exhaustive research without a clear limit, and the rollout plan overlaps with the canary workflow.

## Editorial review

Independent review on 2026-12-27 of the entries at `51ecdb3`. The reviewer read all 15 linked main files in full at the commits above, the references for the incident postmortem, the main references for Subagent-Driven Development, Measured Optimization Loop, and Product Pulse, and the mock CLI used by the pull request demo. The optimization loop reference was only searched for risky actions. Other bundled files were not read. All links loaded.

`published` here approves an entry for staging on the integration branch. It is not a release decision. No workflow was run.

### Replaced

Four-Phase Systematic Debugging linked to the same `SKILL.md` as `skill-systematic-debugging` on the skills branch. One used a file link and the other a folder link. The skill entry stays. [Bug Report to Minimal Test Case](../content/resources/flow-minimal-bug-reproduction.md) takes its place here. It ends with a small failing test, while the skill and the library's root-cause prompt go on to a fix.

### Kept as drafts

| Entry | Reason | What would clear it |
| --- | --- | --- |
| Flaky Test Detection and Retry | It has no retry limit, so a dispatched run that fails can start another. Its comment says a retry is under way even when low confidence prevented one. The workflow also grants no pull request write permission for that comment. | A corrected source, or an original version with a retry limit |
| Issue Arborist | It changes the issue tracker every day without approval and accepts issues from any author. New parent issues are set to close after two days, even though they are meant to organize open work. | A preview mode or approval step, and no expiry on parent issues |
| Rotating Repository Quality Review | It allows any shell command. Its security check prints lines that may contain passwords or keys, then the results go into an issue, which may be public. | Redaction, a private destination for security findings, and a narrower command list |
| API Deprecation and Consumer Migration | The wording is sound, but it covers the same job as `dev-api-deprecation-plan`, a different prompt by the same author on the developer prompts branch. | A choice between the two |

### Boundaries on outside actions

- **CI Failure Doctor:** Runs automatically after a failed CI run and posts an issue or comment without asking. Its repository access is otherwise read-only. Log excerpts can contain private data, so check who can see the issues.
- **Subagent-Driven Development:** Commits to a separate branch and settles most questions alone. It stops before merging, pushing to a shared branch, publishing, or destructive work. Many agents can mean a high cost.
- **Measured Optimization Loop:** Needs approval before experiments and before adding dependencies, and asks before it pushes or opens a pull request at the end. Its optional remote mode pushes its working branch earlier. Set a spending cap before approving.
- **Spec-to-Code Convergence Check:** Writes only to `tasks.md`, but runs any mandatory hooks the project has registered.
- **Product Pulse Report:** Reads product data and saves a report and settings in the repository. It never schedules itself. Its optional quality scoring starts from 4 or 5 out of 5, so treat those scores as generous.
- **Issue to Merged PR Demo:** Allows every tool call. This suits the mock repository only. It uses a paid API.
- **Sandboxed Code Migration:** Sends code to the model provider. Test results in the report are the agent's own account, so repeat them before using the patch.
- **Feature Idea to PRD, Blameless Incident Postmortem:** Save a document in the project. Remove private details before sharing it.
- **Database Migration Cutover Runbook:** Produces a plan only.

### Changes to original workflows

- **Agent Change Evaluation Gate:** No merging, deploying, or live CI changes. Grader checks now count toward the budget.
- **Canary Release Decision:** The user performs the rollback. A crossed rollback limit now applies even when both groups get worse.
- **Customer Evidence to Product Bet:** No contact with customers, and no personal details in the output.
- **Experiment Design to Ship Decision:** The user runs the experiment. Added emergency stop limits, which are reported before other checks.
- **Parallel Worktree Delivery:** Shared code was written before the approval checkpoint; now nothing is created until the user approves. Integration has its own worktree, and agents may not push or deploy.

### Changes to linked entries

- Descriptions now say when a workflow posts to GitHub, works without check-ins, or uses sample code.
- Licenses now match each repository's `LICENSE` file at the reviewed commit: Apache-2.0 for AI Dev Tasks and MIT for the others. The prompts.chat terms place submitted prompts under CC0 1.0. Entries remain links, and no source text was copied.
- The postmortem skill no longer lists GitHub Copilot as a tool, because its steps do not depend on it.

### prompts.chat comparison

Searched the public API for each original workflow's topic and read the closest matches. Search is by keyword, so a similar prompt could have been missed.

- [Test-Driven Bug Hunting With Reproduction Agents](https://prompts.chat/prompts/cmpb3zajb0001jm04te3gbgin_test-driven-bug-hunting-with-reproduction-agents) is the closest to the new workflow. It writes a failing test, then has three agents try fixes and commits one. It does not reduce the case or say what to do if the bug cannot be reproduced.
- [Debugging taste](https://prompts.chat/prompts/cmx5tq7sc0001jx073r49vifm_debugging-taste) recommends reproducing first and shrinking the failing case, but as a list of preferences. [Root Cause Analysis Agent Role](https://prompts.chat/prompts/cmmx3bo9s0010ic04frpnu7rh_root-cause-analysis-agent-role) mentions minimal cases in one line of a much longer incident review; only its opening sections were read.
- [SaaS Pricing Experiment Plan](https://prompts.chat/prompts/cmx2y9ye2000ll807kx5bl7u0_saas-pricing-experiment-plan-yaml) has strong guardrails and decision rules. It covers pricing only and ends at the plan, before results are checked.
- [herdr-multiagent](https://prompts.chat/prompts/cmtyd64sx000djp043t4k7qhv_herdr-multiagent) also uses worktrees and file ownership. It depends on one tool and starts agents with approvals turned off. It was read in part.
- No close match appeared for canary decisions, agent evaluation, or opportunity mapping.
