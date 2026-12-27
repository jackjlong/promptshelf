# Workflow research

Research date: 2026-12-27. This batch contains 20 drafts: 15 links and 5 original workflows. Nothing here was run, so usefulness claims rest on reading the source, not on test results.

## How entries were chosen

- Each entry has several dependent steps and a clear output, decision, or stopping point.
- The source wording was opened and read. Longer files were read in part, as noted below.
- External workflows are links only, even when the source allows reuse. Their license field says `See source`.
- Original workflows are by PromptShelf under CC0-1.0. Their `source` field is the main reference behind the method, not a copy of the text. The referenced pages keep their own terms.
- Links point to the default branch, so the content can change. The commits below record what was reviewed.

## Linked workflows

| Draft | Source | Why it was chosen | Check before publishing |
| --- | --- | --- | --- |
| [CI Failure Doctor](../content/resources/flow-ci-failure-doctor.md) | [GitHub Next](https://github.com/githubnext/agentics/blob/main/workflows/ci-doctor.md) | Separates root cause from symptoms, states confidence, avoids duplicate issues, and treats logs as untrusted. | Needs GitHub Agentic Workflows. |
| [Issue Arborist](../content/resources/flow-issue-arborist.md) | [GitHub Next](https://github.com/githubnext/agentics/blob/main/workflows/issue-arborist.md) | Conservative linking rules and limits on each run. | Reads up to 100 open issues per run and changes the tracker. |
| [Rotating Repository Quality Review](../content/resources/flow-repository-quality-rotation.md) | [GitHub Next](https://github.com/githubnext/agentics/blob/main/workflows/repository-quality-improver.md) | Remembers past focus areas so that reviews vary. | Read in part. Asks for custom focus areas about 60% of the time, so quality may vary. |
| [Flaky Test Detection and Retry](../content/resources/flow-flaky-test-retry.md) | [Anthropic](https://github.com/anthropics/claude-code-action/blob/main/examples/test-failure-analysis.yml) | Compact example of structured output controlling a CI step. | The example has no retry limit, and its confidence score is the model's own estimate. The CI workflow must allow manual dispatch. |
| [Subagent-Driven Development](../content/resources/flow-subagent-driven-development.md) | [Superpowers](https://github.com/obra/superpowers/blob/main/skills/subagent-driven-development/SKILL.md) | Separates the implementer from the reviewer and keeps a ledger. | Read in part. Depends on other files in the package and is designed to continue without routine check-ins. |
| [Four-Phase Systematic Debugging](../content/resources/flow-systematic-debugging.md) | [Superpowers](https://github.com/obra/superpowers/blob/main/skills/systematic-debugging/SKILL.md) | Requires evidence before a fix and stops repeated guessing. | Its "95%" claim about incomplete investigations has no citation. |
| [Spec-to-Code Convergence Check](../content/resources/flow-spec-convergence.md) | [Spec Kit](https://github.com/github/spec-kit/blob/main/templates/commands/converge.md) | Traces every gap to a requirement and only appends tasks. | Read in part. Needs Spec Kit files and runs after implementation. |
| [Feature Idea to PRD](../content/resources/flow-feature-idea-to-prd.md) | [AI Dev Tasks](https://github.com/snarktank/ai-dev-tasks/blob/main/create-prd.md) | Limits questions and includes non-goals. | Pairs with `generate-tasks.md` in the same repository. |
| [Blameless Incident Postmortem](../content/resources/flow-incident-postmortem.md) | [Awesome Copilot](https://github.com/github/awesome-copilot/blob/main/skills/incident-postmortem/SKILL.md) | Forbids invented facts and separates triggers from root causes. | Uses template files stored beside it. |
| [Measured Optimization Loop](../content/resources/flow-measured-optimization-loop.md) | [Every](https://github.com/EveryInc/compound-engineering-plugin/blob/main/skills/ce-optimize/SKILL.md) | Requires a baseline, approval, and stopping rules. | Main file only. Key details live in its `references/` files, which were not reviewed. |
| [Product Pulse Report](../content/resources/flow-product-pulse.md) | [Every](https://github.com/EveryInc/compound-engineering-plugin/blob/main/skills/ce-product-pulse/SKILL.md) | Read-only, short, and excludes personal data from saved reports. | Read in part. Needs access to product data. |
| [Issue to Merged PR](../content/resources/flow-issue-to-merged-pr.md) | [Claude Cookbooks](https://github.com/anthropics/claude-cookbooks/blob/main/managed_agents/CMA_orchestrate_issue_to_pr.ipynb) | Shows recovery from CI failure and review feedback. | The demo allows every tool call and merges in a mock repository. Add approvals before real use. |
| [Sandboxed Code Migration](../content/resources/flow-sandboxed-code-migration.md) | [OpenAI Cookbook](https://github.com/openai/openai-cookbook/blob/main/examples/agents_sdk/sandboxed-code-migration/sandboxed_code_migration_agent.md) | Isolates each service and returns a patch instead of changing the original. | Read in part. The live run uses a paid API. |
| [Database Migration Cutover Runbook](../content/resources/flow-database-migration-cutover.md) | [prompts.chat](https://prompts.chat/prompts/cmxu3igjx0005jw081t12z25i_production-database-migration-cutover-runbook-yaml) | Ordered gates, reconciliation, and rollback triggers. | Read in part. Produces a plan that needs a database specialist's review. |
| [API Deprecation and Consumer Migration](../content/resources/flow-api-deprecation-migration.md) | [prompts.chat](https://prompts.chat/prompts/cmxso44v5000ll008telr2ynj_api-deprecation-and-consumer-migration-plan-json) | Covers consumer tiers, brownouts, and evidence for shutdown. | Read in part. Default dates are examples. |

## Original workflows

The structure and wording were written for PromptShelf. These sources informed the methods. They did not review or endorse the drafts.

### Customer Evidence to Product Bet

[Draft](../content/resources/flow-discovery-to-product-bet.md). Based on Teresa Torres, [Opportunity Solution Trees](https://www.producttalk.org/opportunity-solution-trees/), Product Talk.

- From the source: one outcome, opportunities drawn from customer stories, three solutions for one target, and tests of the riskiest assumptions. It suggests mapping after three to four stories.
- Added here: evidence IDs, two checkpoints, criteria set before testing, and a decision record.

### Experiment Design to Ship Decision

[Draft](../content/resources/flow-experiment-design-to-decision.md). Based on Fabijan et al., [Diagnosing Sample Ratio Mismatch in Online Controlled Experiments](https://exp-platform.com/Documents/2019_KDDFabijanGupchupFuptaOmhoverVermeerDmitriev.pdf), KDD 2019.

- From the source: a chi-square check of the split, a mismatch usually invalidates results, and diagnosis by segment and filter.
- Added here: the locked plan, decision rules, and amendments. The fallback threshold of 0.001 is an editorial default, not a figure confirmed in the paper.

### Parallel Worktree Delivery

[Draft](../content/resources/flow-parallel-worktree-delivery.md). Based on the [Git worktree documentation](https://git-scm.com/docs/git-worktree) and Anthropic, [How we built our multi-agent research system](https://www.anthropic.com/research/multi-agent-research-system).

- From the sources: how linked worktrees behave, and briefs with an objective, output format, tools, and boundaries. Anthropic reports about 15 times the tokens of a chat for multi-agent systems and says most coding tasks have fewer parallel parts than research. That is why the workflow can decide not to split.
- Added here: file ownership, a shared contract, the merge gate, and the limit of two retries.

### Canary Release Decision

[Draft](../content/resources/flow-canary-release-decision.md). Based on Google, [Canarying Releases](https://sre.google/workbook/canarying-releases/), The Site Reliability Workbook.

- From the source: a simultaneous control, the risk of before-and-after comparisons, representative size and duration, metrics tied to service objectives, and one canary at a time.
- Added here: readiness checks, promote, hold, and rollback rules, and a time limit for holds.

### Agent Change Evaluation Gate

[Draft](../content/resources/flow-agent-eval-regression-gate.md). Based on Anthropic, [Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents).

- From the source: 20 to 50 cases from real failures, balanced cases, reference solutions, isolated trials, separate capability and regression sets, and reading transcripts.
- Added here: held-out cases, a frozen comparison, the three verdicts, and the minimum of three trials when budget allows.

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
