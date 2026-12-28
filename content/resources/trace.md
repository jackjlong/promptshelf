---
title: Trace a request end to end
description: Follow one action through every layer of an unfamiliar system.
type: prompt
category: Understand
tags: [codebase, architecture]
tools: []
author: PromptShelf
license: CC0-1.0
variables: [action]
status: published
access: full
featured: trace
---

Trace what happens when a user {{action}}, from the first event to the final response.

At each step, name the file and function, what data comes in, what goes out, and what gets stored. Include middleware, background jobs, and calls to other services.

Finish with:
- A one-paragraph summary for someone new to the code
- The two places most likely to fail, and why
- Anything you inferred but could not confirm in the source

Do not change any code.
