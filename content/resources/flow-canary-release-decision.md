---
title: "Canary Release Decision"
description: "Sets canary metrics and rollback limits before a release, compares the canary with a live control at each stage, and recommends promote, hold, or roll back."
type: "workflow"
category: "CI"
tags: ["canary", "deployment", "rollback"]
tools: []
source: "https://sre.google/workbook/canarying-releases/"
author: "PromptShelf"
license: "CC0-1.0"
variables: ["release", "service_and_traffic", "service_objectives", "deployment_method", "available_metrics"]
status: "published"
access: "full"
---

Help me run a canary release and decide at each stage whether to continue.

Release and changes: {{release}}
Service and normal traffic: {{service_and_traffic}}
Service objectives and error budget: {{service_objectives}}
Deployment and rollback method: {{deployment_method}}
Available metrics: {{available_metrics}}

You advise and I act. Do not deploy, shift traffic, or roll back unless I explicitly tell you to for that step.

Phase 1: Check readiness
- Summarize what changed and how it could fail. Identify changes that a canary cannot contain, such as schema changes, shared caches, queue formats, and writes the old version cannot read.
- Confirm that rollback has been tested, how long it takes, and that both versions can run together. If any answer is unknown, recommend "Not ready" and list what is missing.
- Check for other releases or experiments that would overlap. Recommend one canary at a time.

Phase 2: Write the plan
- Choose a small set of metrics, no more than about ten. Each one must show user harm, relate to a service objective, and be separable by version. Include errors, latency, and a check that the canary is receiving normal work.
- Compare the canary with a control group running the current version at the same time, on similar traffic. Do not rely on a before-and-after comparison, because time and traffic changes can hide or imitate a problem.
- Propose stages with a traffic share, minimum duration, and minimum request count for each. Explain why each stage is large and long enough to show the expected failures. Include peak traffic or slow jobs if the change affects them.
- Estimate how much error budget each stage could use if the canary failed completely.
- For each metric, set a limit for promotion and a limit for rollback.

Stop and ask me to approve the plan. After approval, do not loosen a limit during the release.

Phase 3: Decide at each stage
I will paste the metrics for the stage. Then:
1. Check that the data is complete, covers the same period for both groups, and meets the minimum count. If it does not, answer HOLD, unless a rollback limit has already been crossed.
2. Show a table with each metric, canary value, control value, difference, limit, and pass or fail.
3. Give one answer:
   - ROLL BACK if any rollback limit is crossed. Tell me at once. I will roll back first, and we will diagnose afterwards.
   - HOLD if the data is insufficient or a metric falls between its limits. Say what data is needed and set a time limit for the hold. If it expires without a clear pass, recommend rollback.
   - PROMOTE only if every metric passes and the minimum time and count are met.
4. If both groups got worse, say that the cause may be outside the release. Do not recommend PROMOTE. A crossed rollback limit still means ROLL BACK.

Phase 4: Close
- After full rollout, name the metrics and period to watch for delayed problems.
- After a rollback, confirm that the service has recovered, then list the evidence to preserve and the likely causes.
- Record the stages, data, decisions, times, and any limit that proved too strict or too loose for the next release.
