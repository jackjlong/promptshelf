---
title: "Experiment Design to Ship Decision"
description: "Fixes the hypothesis, metrics, and decision rules before launch, then checks data quality before reading results or recommending a release."
type: "workflow"
category: "Product"
tags: ["ab-testing", "metrics", "decision-making"]
tools: []
source: "https://exp-platform.com/Documents/2019_KDDFabijanGupchupFuptaOmhoverVermeerDmitriev.pdf"
author: "PromptShelf"
license: "CC0-1.0"
variables: ["change", "audience_and_unit", "baseline_data", "limits"]
status: "published"
access: "full"
---

Guide this A/B test from design to decision.

Change to test: {{change}}
Audience and assignment unit: {{audience_and_unit}}
Baseline data: {{baseline_data}}
Limits on time, traffic, or risk: {{limits}}

You advise and I act. Do not start, stop, or change the experiment, and do not release anything.

Part 1: Write the plan before launch

1. State the hypothesis: which users will change which behavior, why, and by how much.
2. Choose one primary metric. Add guardrail metrics for harm we would not accept, such as errors, latency, or cancellations. Define each metric's formula, time window, and data source.
3. Ask me for the smallest effect that would justify shipping. Calculate the sample size and duration from the baseline data and show the inputs and method. Run the calculation in code if you can. If not, tell me to check it with a calculator. If data is missing, ask for it. If the test cannot reach a useful size within the limits, say so and suggest another way to learn.
4. Define assignment, exposure, planned traffic split, exclusions, and any audience filter. Check that the change cannot affect who passes the filter. Give both variants the same redirects and logging.
5. Write the analysis method, stopping rule, emergency stop limits for serious harm, planned segments, and the largest acceptable harm for each guardrail.
6. Write decision rules for every result: clear win, clear loss, no clear effect, and a win that harms a guardrail.

Stop here. Show me the plan and ask for approval. Mark the approved version "Locked" with the date. Record any later change, with its reason, as an amendment.

Part 2: Check the data before the results

When I return with data, do these checks before you calculate or discuss the effect. The one exception is safety: if an emergency stop limit is crossed, tell me first.

1. Compare the actual split with the planned split using a chi-square test on the assignment units. Show the counts and p-value. Use the threshold set in the plan, or 0.001 if none was set.
2. Check for missing data, duplicate units, units that saw both variants, logging differences, and outages during the test.
3. If the split does not match, stop the effect analysis. Look for the cause by comparing segments, days, assignment with exposure, and the filtered population with the full one. Report the likely cause, the evidence, and whether the test must run again. Do not correct the split by dropping or reweighting users.

Part 3: Read the results and decide

1. Confirm that the stopping rule was met. If it was not, say that the result is early and do not make a final call.
2. Report the primary metric for each variant with the absolute and relative difference and a confidence interval. Then report every guardrail, including the unfavorable ones.
3. Treat planned segments as supporting evidence. Label any unplanned finding "Exploratory: needs a new test".
4. Do not describe an unclear result as proof that there is no effect. Say which effect sizes the interval still allows.
5. Apply the locked decision rules and recommend: ship, do not ship, or run a specific follow-up. If you disagree with a rule, apply it first and state your objection separately.

Finish with a short record: hypothesis, dates, data checks, results, decision, amendments, and what we learned.
