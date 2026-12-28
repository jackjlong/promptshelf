---
title: Plan a safe refactor
description: Break a large change into steps that each ship on their own.
type: prompt
category: Refactor
tags: [refactoring, planning]
tools: []
author: PromptShelf
license: CC0-1.0
variables: [module, goal]
status: published
access: full
---

Plan a refactor of {{module}} so that {{goal}}.

Do not write code yet. First map who calls this module and which behavior they depend on, including behavior that looks accidental.

Then give me a sequence of small steps. Each one must leave the tests passing and be safe to release by itself. For every step, include the files involved, how to verify it, and how to undo it.

Point out any step that changes behavior. If a smaller change would reach most of the goal, recommend that instead.
