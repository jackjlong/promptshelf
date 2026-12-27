---
title: "Customer Evidence to Product Bet"
description: "Turns customer evidence into a target opportunity, compares three solutions, and designs the cheapest tests of their riskiest assumptions."
type: "workflow"
category: "Product"
tags: ["discovery", "prioritization", "assumption-testing"]
tools: []
source: "https://www.producttalk.org/opportunity-solution-trees/"
author: "PromptShelf"
license: "CC0-1.0"
variables: ["desired_outcome", "customer_evidence", "constraints"]
status: "published"
access: "full"
---

Help me decide what to build next, using evidence from customers.

Desired outcome: {{desired_outcome}}
Customer evidence: {{customer_evidence}}
Constraints: {{constraints}}

Work through the steps in order. Stop at each checkpoint and wait for my reply. Do not contact customers or start tests yourself. Leave customer names and contact details out of your output.

1. Check the inputs
- Restate the outcome as one measurable change. If it is really a feature or a list of outcomes, ask me to choose one outcome.
- Give each piece of evidence an ID and label it as a specific customer story, a stated opinion, usage data, or an internal belief.
- Say what the evidence cannot tell us. If there are fewer than three customer stories, say that the result is provisional and list the interviews we need.

2. Map the opportunities
- Extract customer needs, pain points, and desires. Write each one from the customer's point of view, without naming a solution.
- Cite the evidence IDs for each opportunity. Do not invent opportunities or quotes. Put anything based only on internal belief in a separate list.
- Group related opportunities under the moment in the customer's experience where they occur. Split broad ones into smaller ones.

3. Recommend a target
- Compare opportunities at the same level by reach, severity, connection to the outcome, and strength of evidence. Explain the comparison in words. Do not add up made-up scores.
- Recommend one target and name the strongest argument against it.

Checkpoint A: Show the opportunity map and recommendation. Ask me to confirm or change the target.

4. Explore solutions
- Propose three solutions to the chosen target that differ in how they work, not only in size.
- For each one, list what must be true for customers to want it, be able to use it, and for us to build and sustain it. Include possible harms.
- Mark the assumptions that matter most and have the least evidence.

5. Design the tests
- For the riskiest assumption behind each solution, design the smallest test that could prove it wrong. Do not default to building the feature.
- State the participants or data, the method, the result that would support the assumption, the result that would count against it, and the time limit. Set these before any results arrive.

Checkpoint B: Show the solutions and tests. Wait for me to run the tests and return with results. Never simulate results.

6. Decide
- Compare the results with the criteria set in step 5. Report unclear results as unclear.
- Recommend one of these: build a first version, run another named test, drop the solution, or choose a new target opportunity.
- Finish with a one-page decision record: outcome, target opportunity, evidence IDs, chosen solution, rejected options and why, remaining risks, and what would make us reverse the decision.
