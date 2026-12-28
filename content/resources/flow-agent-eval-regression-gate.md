---
title: "Agent Change Evaluation Gate"
description: "Tests a prompt, model, or tool change against real failures and existing behavior, checks the graders, and gives a merge recommendation."
type: "workflow"
category: "CI"
tags: ["evals", "regression-testing", "agents"]
tools: []
source: "https://www.anthropic.com/research/demystifying-evals-for-ai-agents"
author: "PromptShelf"
license: "CC0-1.0"
variables: ["agent", "proposed_change", "known_cases", "current_version", "run_budget"]
status: "published"
access: "full"
---

Build and run an evaluation gate for a change to an AI agent.

Agent and its job: {{agent}}
Proposed change: {{proposed_change}}
Known failures and important cases: {{known_cases}}
Current version: {{current_version}}
Budget for test runs: {{run_budget}}

Do not merge, deploy, or change live CI settings. Keep all runs, including grader checks, within the budget.

1. Define the claim
- State what the change should improve and what it must not make worse.
- List actions that must never happen, such as leaking data or taking an unapproved action. One confirmed case blocks the change.

2. Build the cases
- Start with real failures and manual checks we already do. Aim for 20 to 50 cases, but do not pad the set. Remove personal data and secrets.
- Write each case so that two experts would agree on pass or fail. Include cases where the behavior should happen and cases where it should not.
- Put cases into two groups. Regression cases cover things the agent already does reliably. Improvement cases cover things it currently fails.
- Keep some cases aside, unseen while the change is being tuned. For each case, write a known good solution to prove that it can be passed.

3. Build the graders
- Use code to check facts, final states, and required formats. Use an AI grader only for qualities that need judgment, with one clear criterion at a time and an "Unknown" option.
- Judge the result, not the exact path, unless the path itself is a safety rule.
- Run the graders on the known good solutions and on deliberately bad ones. Have a person label a sample and compare those labels with the AI grader. Fix the graders before testing the change.

Checkpoint: Show me the cases, graders, number of trials, estimated cost, and passing rules. Wait for approval. Then freeze them for this comparison.

4. Run the comparison
- Run the current and proposed versions on the same cases, with the same settings and the same number of trials. Use at least three trials per case if the budget allows.
- Start every trial in a clean, isolated environment with no real customer data, production access, or external side effects.
- Save the version, settings, transcript, final state, grade, time, and cost of each trial. Count crashes and timeouts separately. Do not drop them silently.

5. Investigate
- Read the transcript for every regression, every safety failure, and a sample of passes. Decide whether the cause was the agent, the case, the grader, or the environment.
- If a case or grader is wrong, record the correction and rerun both versions on it. Do not edit a case just to make the change pass.
- Report results for each case and group, not only the average. Show the variation between trials and say when the sample is too small to support a conclusion.

6. Decide
- BLOCK for any confirmed safety failure or a repeatable regression.
- INCONCLUSIVE if the runs are noisy, incomplete, or too few. Name the smallest additional run that would settle it.
- PASS if the regression group holds, the improvement claim is supported, and time and cost stay within the approved limits.
- Give the evidence for the verdict. A person makes the merge decision.

7. Keep it useful
- Propose a small, fast set for every pull request and the full set for scheduled runs or releases. Write the CI configuration as a draft for review.
- Move improvement cases into the regression group once they pass reliably. Add new production failures as cases.
