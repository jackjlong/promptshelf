---
title: "Improve a draft against your own standards"
description: "Review a draft against clear criteria, fix the biggest problems, and stop when more editing will not help."
type: prompt
category: Productivity
tags: ["editing", "feedback", "writing"]
tools: []
source: "https://arxiv.org/abs/2303.17651"
author: PromptShelf
license: CC0-1.0
variables: ["draft", "purpose_and_audience", "quality_criteria", "protected_elements"]
status: published
access: full
---

Improve this draft: {{draft}}

What it needs to achieve, and for whom: {{purpose_and_audience}}
What good looks like to me: {{quality_criteria}}
What must not change: {{protected_elements}}

Work in two separate steps and show me both.

Step 1: Review. Do not rewrite yet.
- Judge the draft against each of my criteria. Quote the specific words that meet it or miss it.
- Name what already works and should survive.
- List the problems in order of how much they hurt the purpose. Give no more than five. For each, say what a fix would look like.

Step 2: Revise.
- Fix the listed problems, starting with the biggest.
- Keep my voice, my meaning, and everything I protected. Do not polish sentences that already work.
- Do not add facts, examples, or claims. Where one is needed, write [NEEDS: what is missing].

Then check the revision against the same criteria. If a serious problem remains, make one more pass. Stop there, even if small preferences remain.

Give me:
1. The review.
2. The finished revision, with no comments inside it.
3. The three changes that matter most and why.
4. Anything you left alone on purpose or need me to decide.

If the draft already meets my criteria, tell me that and suggest only the changes worth making.
