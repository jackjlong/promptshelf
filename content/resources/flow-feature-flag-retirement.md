---
title: "Feature Flag Retirement Plan"
description: "Confirms what a feature flag really does in production, traces everything that depends on it, and plans its removal in an order that can be undone."
type: "workflow"
category: "Engineering"
tags: ["feature-flags", "cleanup", "technical-debt"]
tools: []
source: "https://posthog.com/docs/feature-flags/cleaning-up-stale-flags"
author: "PromptShelf"
license: "CC0-1.0"
variables: ["flag_key", "intended_outcome", "code_locations", "flag_state", "release_process"]
status: "published"
access: "full"
---

Plan the safe removal of one feature flag.

Flag key: {{flag_key}}
Behavior we expect to keep: {{intended_outcome}}
Repositories and folders that may use it: {{code_locations}}
Flag settings, history, and usage data: {{flag_state}}
How changes are released and rolled back: {{release_process}}

Work read-only. Do not edit code, change flag settings, or open tickets. Describe targeting rules without copying user names, emails, or IDs. Cite a file and line, a setting, or a data source for each finding. Write "unknown" where you have no evidence.

1. Decide whether it should go
- Identify the flag's job: release, experiment, operational switch, or permission. Age alone is not a reason to remove a kill switch or a permission.
- List the value served in each environment, including targeting rules, exceptions, and the default used when the flag service cannot be reached.
- Compare that with the behavior we expect to keep. If users still get different results, an experiment has no decision, or the evidence conflicts, stop. Tell me what must be decided and who is likely to know.
- If the flag is still needed, stop with the verdict "keep". Give the reason and a date to review it again.

2. Find everything that depends on it
- Search for the exact key, then for constants, wrappers, generated types, and keys built from parts.
- Check tests, configuration, scheduled jobs, analytics, dashboards, documentation, and other flags that depend on this one.
- List places you could not search, such as other repositories or released mobile apps. No search results does not prove that nothing uses the flag.

3. Trace both paths
- For each check, state what happens on each path and which one stays. Watch for negated checks and flags with more than two values.
- List code used only by the losing path. Keep anything shared or uncertain.
- Look for effects that outlast the check: stored data, queued jobs, cached responses, and API fields. Say whether the remaining code can still handle them.

Checkpoint: Show the flag's job, its value in each environment, the path to keep, and the unknowns. Wait for me to confirm the path before you plan its removal.

4. Plan the removal
- Step 1: Check that tests cover the behavior we keep. List any test to add before the code changes.
- Step 2: Remove the checks and the losing path, and update the tests in the same change. List each file and the exact change. Keep unrelated cleanup out.
- Step 3: Release everywhere the flag is read. Leave the flag's settings alone, so that older versions still behave correctly after a rollback. Say how to confirm that no running version still asks for the flag, including old app versions and delayed jobs.
- Step 4: Only then disable or archive the flag in its service. Doing this earlier could switch users back to the old path. If some old versions cannot be updated, keep the flag serving the chosen value until they are no longer supported. Prefer an option that can be restored over deletion.
- For each step, give the check that must pass, the signal to watch, and how to undo it. Once the check is gone, the flag can no longer act as a rollback.

5. Deliver
- Verdict: ready to remove, or needs a decision if the tracing found a new conflict.
- A table of references: location, current behavior, planned change, and confidence.
- The ordered removal plan and a short pull request description.
- Open questions, each with the person or data that could answer it.

Stop there. Wait for my approval before you change anything.
