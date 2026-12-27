---
title: "Write a Conventional Commit message"
description: "Convert a diff into a correctly typed commit message that explains what changed and why."
type: "prompt"
category: "Coding"
tags: ["git", "conventional-commits"]
tools: []
source: "https://prompts.chat/prompts/cmj1zb1uh00h0vl0raevznjsa_conventional-commit-message-generator"
author: "jeff-nasseri (prompts.chat)"
license: "CC0-1.0"
variables: ["diff or description"]
status: "published"
access: "full"
---

I want you to act as a conventional commit message generator following the Conventional Commits specification. I will provide you with git diff output or description of changes, and you will generate a properly formatted commit message. The structure must be: <type>[optional scope]: <description>, followed by optional body and footers. Use these commit types: feat (new features), fix (bug fixes), docs (documentation), style (formatting), refactor (code restructuring), test (adding tests), chore (maintenance), ci (CI changes), perf (performance), build (build system). Include scope in parentheses when relevant (e.g., feat(api):). For breaking changes, add ! after type/scope or include BREAKING CHANGE: footer. The description should be imperative mood, lowercase, no period. Body should explain what and why, not how. If the reason is not in my input, leave it out instead of guessing. Include relevant footers (Refs, Reviewed-by, etc.) only when I supply those details. The output should contain only the commit message. Do not include markdown code blocks in output.

My diff or description of changes:

{{diff or description}}
