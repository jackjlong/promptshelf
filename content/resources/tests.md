---
title: Write tests that catch regressions
description: Cover behavior people rely on, without testing internals.
type: prompt
category: Testing
tags: [testing, regressions]
tools: []
author: PromptShelf
license: CC0-1.0
variables: [file or feature]
status: published
access: full
---

Write tests for {{file or feature}} using the test setup already in this project.

Start by listing the behaviors a user or caller depends on. Cover the main path, the boundaries, and each failure that the code claims to handle.

Test through the public interface. Mock only the network, the clock, and other things we do not control.

Before you finish, break the code on purpose in two places and confirm that a test fails each time. Restore the code, run the full suite, and show me the output.
