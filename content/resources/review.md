---
title: Review a pull request
description: Find the problems worth blocking on, and skip the style notes.
type: prompt
category: Review
tags: [code-review, pull-requests]
tools: []
author: PromptShelf
license: CC0-1.0
variables: [branch, base branch]
status: published
access: full
featured: review
---

Review the changes in {{branch}} against {{base branch}}.

Read the full files around each change, not only the diff. Look for:
1. Behavior that breaks for existing callers
2. Unhandled errors, empty values, and race conditions
3. Missing permission checks or exposed data
4. Changed behavior with no test

For each problem, give the file and line, an input that triggers it, and the smallest fix. Separate what must change before merging from what can wait.

Leave out formatting and naming preferences. If you find nothing serious, say so and list what you checked.
