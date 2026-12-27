---
title: "Make a more realistic estimate"
description: "Start with how similar projects turned out, then adjust for what is truly different about yours."
type: prompt
category: Productivity
tags: ["estimation", "forecasting", "projects"]
tools: []
source: "https://en.wikipedia.org/wiki/Reference_class_forecasting"
author: PromptShelf
license: CC0-1.0
variables: ["what_to_estimate", "project", "current_estimate", "past_examples"]
status: published
access: full
---

Help me estimate {{what_to_estimate}} for this project: {{project}}

My current estimate: {{current_estimate}}
Similar things I or others have done, with actual results if known: {{past_examples}}

Start from the outside, before looking at the details that make this project feel special.

1. Suggest two or three groups of similar past projects I could compare this with. Choose the most useful one and explain why. Tell me if a different choice would change the answer a lot.
2. Use the actual results I gave you to describe the usual range. If I gave you fewer than three, say the base is thin. Use outside figures only if you can link to a source you have opened. Otherwise tell me what records to look for.
3. Now look at this project. List the specific differences that should move the estimate up or down. Adjust only for differences with evidence behind them. "We will work harder" does not count.
4. Give me three figures: a good case, a most likely case, and a bad but believable case. Show how you reached each one.
5. Compare them with my current estimate. If mine is too hopeful, name the steps I probably forgot, such as reviews, waiting, corrections, and handovers.

Finish with:
- The figure I should share with others, and how to word it as a range.
- The first point in the project when I will know enough to update it.

Do not give decimal-point precision or percentages that the evidence cannot support.
