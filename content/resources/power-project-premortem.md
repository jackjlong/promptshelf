---
title: "Run a premortem before you commit"
description: "Assume the plan has already failed, trace the likely causes, and change the plan while it is still cheap."
type: prompt
category: Business
tags: ["risk", "projects", "planning"]
tools: []
source: "https://en.wikipedia.org/wiki/Pre-mortem"
author: PromptShelf
license: CC0-1.0
variables: ["review_date", "plan", "success_measure"]
status: published
access: full
---

It is {{review_date}}. The plan below has failed. We are looking back to understand why.

The plan: {{plan}}
What success was supposed to look like: {{success_measure}}

1. Write eight different, specific accounts of how it failed. Each should be one or two sentences describing a chain of events, not a label such as "poor communication". Include at least one failure caused by people inside the project, one caused by something outside it, one where we delivered the plan but it did not matter, and one that everyone suspected but nobody said aloud.
2. For each, point to the part of the plan that makes it believable. If nothing in the plan supports it, mark it as speculative.
3. Choose the three that deserve action, judged by likelihood, damage, and how late we would notice.
4. For each of those three, give:
   - The earliest sign we could observe, and where we would see it.
   - One change to make to the plan now.
   - What we will do if the sign appears anyway.

Finish with the revised parts of the plan, written so I can paste them in. Then name any risk that I should accept rather than spend effort on.

Do not invent statistics or probabilities. Use "more likely" and "less likely" and explain the reasoning.
