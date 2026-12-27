---
title: "Check a draft claim by claim"
description: "Pull out checkable claims, verify each independently, and correct the draft without smoothing over gaps."
type: prompt
category: Research
tags: ["fact-checking", "accuracy", "editing"]
tools: []
source: "https://arxiv.org/abs/2309.11495"
author: PromptShelf
license: CC0-1.0
variables: ["draft"]
status: published
access: full
---

Check the facts in this draft before I share it:

{{draft}}

Use web search if you have it. If you do not, say so at the top, mark claims you cannot confirm as "not checked", and do not present memory as verification.

1. List every claim that could be proved wrong: numbers, dates, names, quotes, causes, comparisons, and words such as "first", "most", or "only". Skip opinions.
2. Turn each claim into a neutral question that does not contain the draft's answer. For "Sales doubled in 2023", ask "How did sales change in 2023?"
3. Answer each question on its own, without relying on the draft. Prefer the original source over articles that repeat it.
4. Compare your answers with the draft.

Show the result in a table: the claim, the verdict, what you found, and a link to the page you actually opened. Use these verdicts:
- Supported
- Wrong
- Overstated or missing context
- Sources disagree
- Not checked

Below the table, give me corrected wording for every claim you found to be wrong, overstated, or disputed, changing as little as possible. If a claim cannot be rescued, recommend cutting it. For each claim marked "Not checked", do not guess at a correction. Tell me where to check it, and whether to hold it back until I have.

Never invent a source, quote, or link. A shorter list of real checks is better than a complete-looking list.
