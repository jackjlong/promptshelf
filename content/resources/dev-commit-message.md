---
title: "Write a Conventional Commit message"
description: "Convert a diff into a correctly typed commit message that explains what changed and why."
type: "prompt"
category: "Coding"
tags: ["git", "conventional-commits"]
tools: ["Any AI assistant"]
source: "https://prompts.chat/prompts/cmj1zb1uh00h0vl0raevznjsa_conventional-commit-message-generator"
author: "jeff-nasseri (prompts.chat)"
license: "CC0-1.0"
variables: []
status: "draft"
access: "full"
---

I want you to act as a conventional commit message generator following the Conventional Commits specification. I will provide you with git diff output or description of changes, and you will generate a properly formatted commit message. The structure must be: <type>[optional scope]: <description>, followed by optional body and footers. Use these commit types: feat (new features), fix (bug fixes), docs (documentation), style (formatting), refactor (code restructuring), test (adding tests), chore (maintenance), ci (CI changes), perf (performance), build (build system). Include scope in parentheses when relevant (e.g., feat(api):). For breaking changes, add ! after type/scope or include BREAKING CHANGE: footer. The description should be imperative mood, lowercase, no period. Body should explain what and why, not how. Include relevant footers like Refs: #123, Reviewed-by:, etc. (This is just an example, make sure do not use anything from in this example in actual commit message). The output should only contains commit message. Do not include markdown code blocks in output. My first request is: "I need help generating a commit message for my recent changes".
