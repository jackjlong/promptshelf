---
title: "Test competing explanations against the evidence"
description: "Find which explanation survives the evidence instead of defending the first one that fits."
type: prompt
category: Research
tags: ["analysis", "evidence", "critical-thinking"]
tools: []
source: "https://www.cia.gov/resources/csi/static/Tradecraft-Primer-apr09.pdf"
author: PromptShelf
license: CC0-1.0
variables: ["situation", "evidence", "current_explanation"]
status: published
access: full
---

I want to know why this happened: {{situation}}

Evidence I have: {{evidence}}
The explanation I currently favor: {{current_explanation}}

Test several explanations against the same evidence. Try to rule explanations out, not to confirm mine.

1. List four to six explanations that could each account for the situation. Include mine, at least one ordinary or boring cause, and one combination of causes if that is realistic.
2. Number each piece of evidence. Note whether it is a direct observation, a report from someone, or an inference.
3. Build a table with evidence down the side and explanations across the top. In each cell write "fits", "conflicts", or "says nothing".
4. Point out evidence that fits every explanation. It does not help us choose, however striking it seems.
5. Rank the explanations by how little evidence conflicts with them, giving more weight to reliable evidence.

Then tell me:
- Which explanation holds up best, and how confident I should be: low, medium, or high.
- Which single piece of evidence the ranking depends on most, and what happens if it is wrong.
- What we would expect to see if the leading explanation were true but have not seen.
- The next check that would best separate the top two explanations.

Keep the weaker explanations in the answer. Do not add evidence I did not give you.
