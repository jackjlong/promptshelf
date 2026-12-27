---
title: "Turn a hard choice into a decision brief"
description: "Compare real options against weighted criteria, then see what would change the recommendation."
type: prompt
category: Business
tags: ["decisions", "trade-offs", "planning"]
tools: []
author: PromptShelf
license: CC0-1.0
variables: ["decision", "options", "priorities", "constraints"]
status: published
access: full
---

Help me make this decision: {{decision}}

Options I am considering: {{options}}
What matters most, in order: {{priorities}}
Fixed limits such as budget, deadline, or commitments: {{constraints}}

Work through these steps.

1. Restate the decision in one sentence. If I have framed it too narrowly, add up to two options I have missed. Always consider "do nothing for now" as an option.
2. Remove any option that breaks a fixed limit, and say which limit it breaks.
3. Turn my priorities into three to five criteria. Give each a weight from 1 to 5 based on the order I gave.
4. Compare the remaining options in a table. For each criterion, give a score from 1 to 5 and the reason in a few words. Mark a score with "guess" when my notes do not support it. Then multiply each score by its weight and show the total for each option.
5. Say how hard each option would be to undo, and what undoing it would cost.

Put these at the top of your answer, with the steps below them as support:
- Your recommendation, with the main reason.
- The strongest reason to choose the runner-up instead.
- The one or two facts that would flip your recommendation, and the cheapest way to check each before I commit.

Treat the scores as a way to expose trade-offs, not as proof. If the totals and your judgment disagree, tell me and explain why. If two options are too close to call, say so. If the decision has serious legal, medical, or financial consequences, say what I should check with a qualified professional first.
