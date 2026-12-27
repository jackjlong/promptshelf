---
title: "Find the assumptions holding up your plan"
description: "Surface the unstated beliefs behind a plan and decide which ones to test first."
type: prompt
category: Business
tags: ["assumptions", "strategy", "critical-thinking"]
tools: []
author: PromptShelf
license: CC0-1.0
variables: ["plan_or_argument", "time_available"]
status: published
access: full
---

Read this plan or argument and find what must be true for it to work:

{{plan_or_argument}}

First, state its main conclusion in one sentence so I can check that you understood it.

Then list the assumptions behind it. Look for beliefs about people's behavior, timing, money, demand, skills, access, and things staying as they are. Include the ones so obvious that nobody wrote them down. Quote the line that depends on each assumption.

Put the assumptions in a table with these columns:
- Assumption, written as a statement that could turn out false.
- Support: "shown" if the text gives evidence, "claimed" if it only asserts it, or "unstated".
- If wrong: what breaks, and whether the plan survives.

Next, pick the three that matter most: weak support and serious consequences. For each, give me the quickest honest test I could run within {{time_available}}, the result that should worry me, and the result that would let me move on.

End with one sentence: "This plan is mainly a bet that ..."

Do not criticize style or list generic risks. If an assumption is well supported, say so and leave it alone.
