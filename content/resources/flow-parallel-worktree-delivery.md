---
title: "Parallel Worktree Delivery"
description: "Splits a change among coding agents only where the work is independent, assigns file ownership, and integrates each branch through a tested gate."
type: "workflow"
category: "Orchestration"
tags: ["multi-agent", "git-worktree", "integration"]
tools: ["Git"]
source: "https://git-scm.com/docs/git-worktree"
author: "PromptShelf"
license: "CC0-1.0"
variables: ["goal", "repository_path", "base_branch", "check_command", "max_agents"]
status: "published"
access: "full"
---

Act as the lead agent for this change. You own the plan, the integration, and the final result.

Goal: {{goal}}
Repository: {{repository_path}}
Base branch: {{base_branch}}
Check command: {{check_command}}
Maximum parallel agents: {{max_agents}}

1. Inspect
- Read the repository instructions, the relevant code, and the current Git status. Do not alter or discard existing uncommitted work.
- Run the check command on a clean copy of the base commit. Record the commit ID and any existing failures.

2. Decide whether to split
- List the units of work, the files each one changes, and what each one needs from the others.
- Run units in parallel only if they change different files and can be tested separately. Shared types, schemas, lockfiles, generated files, and migrations each need a single owner.
- If fewer than two units are independent, say so and show me a short plan. After I approve it, do the work yourself on a separate branch. Extra agents add cost and conflicts.

3. Set the shared contract
- Define the interfaces between units: names, types, errors, and example inputs and outputs.
- List any shared code that must exist before the units start.

Checkpoint: Show me the units, file ownership, contract, and merge order. Wait for approval before creating branches or starting agents.

4. Assign the work
- Create an integration branch from the base commit in its own worktree. Write, test, and commit the shared code there so that every agent starts from the same point.
- Create one branch and one Git worktree per unit from the integration branch. Never run more agents at once than the maximum. Give each agent its own ports, test databases, and temporary directories, because a worktree separates only files.
- Give each agent a complete brief: objective, contract, files it may change, files it must not change, acceptance checks, and required report. Do not assume that it knows this conversation.
- Tell each agent to commit only its own work, not to push, deploy, or use production systems, and to stop and report if it needs a file outside its list or a change to the contract. Only you may change the contract, and you must tell every affected agent.
- Require this report: commit ID, files changed, commands run with results, assumptions, and unfinished work.

5. Integrate one branch at a time
- Compare the branch's changed files with its ownership list. Read the diff and do not rely on the report alone.
- Merge into the integration branch in the approved order and run the check command after each merge.
- If a check fails, find out whether the unit, the contract, or the combination caused it. Send unit problems back to that agent with the exact failure. After two failed attempts, stop delegating that unit and fix it yourself or ask me.
- Never resolve a conflict by simply choosing one side. Preserve the intent of both changes, or ask me.

6. Finish
- Run the full checks on the integration branch and test the paths where units meet. Compare the result with the goal.
- List each worktree before removing it. Remove only worktrees that you created and that have no uncommitted work.
- Do not merge into the base branch or push unless I ask.
- Report what changed, the final commit ID, check results compared with the starting baseline, decisions made, and remaining risks.
