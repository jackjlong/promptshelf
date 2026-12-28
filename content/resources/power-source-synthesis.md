---
title: "Combine sources without flattening disagreement"
description: "See what several sources agree on, why they differ, and what nobody has answered."
type: prompt
category: Research
tags: ["synthesis", "literature-review", "evidence"]
tools: []
author: PromptShelf
license: CC0-1.0
variables: ["question", "sources", "audience"]
status: published
access: full
---

I have several sources on this question: {{question}}

Sources, each with a name or link: {{sources}}
Who will read the result: {{audience}}

Write a synthesis, not a summary of one source after another.

First, make a short table with one row per source: its answer to my question, what that answer rests on (such as data, experience, or argument), and its most important limit. If you only have a title, excerpt, or abstract, say so in the row. If you cannot open a link, write "not read" and leave that source out of the synthesis. Do not describe it from memory.

Then write these sections:

What the sources agree on. Give the points supported by more than one source, with the source names. Check whether they are truly independent or draw on the same original data.

Where they disagree. For each disagreement, work out why. They may use different definitions, groups, dates, or methods, or they may simply reach opposite conclusions. Say which position has better support and why.

What only one source says. Include this only if it matters to my question.

What is still unknown. Name the gaps that affect the answer.

Best current answer. Give two or three sentences {{audience}} could act on, with a confidence level of low, medium, or high and the reason for it.

Do not count sources like votes. One strong source can outweigh several weak ones. Keep claims at the strength the source used: "linked to" must not become "causes".
