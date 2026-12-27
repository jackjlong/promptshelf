---
title: "Turn a rough request into a clear AI brief"
description: "Convert a vague idea into a short, complete prompt without inventing what you want."
type: prompt
category: Productivity
tags: ["prompt-writing", "clarity", "delegation"]
tools: []
source: "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"
author: PromptShelf
license: CC0-1.0
variables: ["rough_request", "intended_use", "available_context"]
status: published
access: full
---

Turn my rough request into a prompt I can give to an AI assistant.

My rough request: {{rough_request}}
How I will use the result: {{intended_use}}
What the assistant will have access to, such as files or web search: {{available_context}}

Do not carry out the request. Write the prompt for it.

First, check whether anything missing would materially change the result. If so, ask me only the single most important question and wait for my answer. Otherwise continue, and use labeled assumptions for smaller gaps.

Write a prompt that covers whatever is useful from this list:
- The result I want and who it is for.
- Why it matters, when the reason would help the assistant make better choices.
- The facts and materials to use, kept clearly separate from the instructions.
- Real limits, such as length, tone, sources, or things to leave alone.
- The form the answer should take.
- How to tell whether it is good, in terms someone could check.
- What to do when information is missing or uncertain.

Keep my wording where it already works. Use plain, direct sentences and say what to do rather than only what to avoid. Leave out grand job titles, hype, repeated instructions, and steps the assistant does not need. A simple request should stay a short prompt.

Give me the finished prompt in one copyable block. Below it, list any assumptions you made and the one part I should check first.
