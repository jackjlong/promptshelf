---
title: Find the root cause of a bug
description: Prove the cause with evidence before touching the code.
type: prompt
category: Debug
tags: [debugging, root-cause]
tools: []
author: PromptShelf
license: CC0-1.0
variables: [expected behavior, actual behavior, evidence]
status: published
access: full
---

Find the root cause of this bug before proposing a fix.

Expected: {{expected behavior}}
Actual: {{actual behavior}}
Steps or logs: {{evidence}}

Reproduce it first. List up to three possible causes, then run the cheapest check that rules each one in or out. Show me the result of every check.

Once one cause explains all the evidence, make the smallest fix and add a test that fails without it. Search for the same mistake elsewhere and report what you find.

If you cannot reproduce it, stop and tell me what information is missing.
