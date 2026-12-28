---
title: "Flaky Test Detection and Retry"
description: "Judges whether a failed CI run is flaky, comments on the pull request, and starts a new run when its confidence is at least 0.7."
type: "workflow"
category: "CI"
tags: ["ci", "flaky-tests", "structured-output"]
tools: ["Claude Code Action", "GitHub Actions"]
source: "https://github.com/anthropics/claude-code-action/blob/main/examples/test-failure-analysis.yml"
author: "Anthropic"
license: "MIT"
variables: []
status: "draft"
access: "link"
---
