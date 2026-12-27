---
title: "Change a CLI without breaking people's scripts"
description: "Check a command-line change against real invocations, output parsing, and exit codes before you release it."
type: "prompt"
category: "Review"
tags: ["cli", "backward-compatibility", "versioning"]
tools: []
author: "PromptShelf"
license: "CC0-1.0"
variables: ["current command behavior", "proposed command change", "known script usage", "compatibility policy"]
status: "published"
access: "full"
---

Review this command-line change for anything that could break existing scripts.

Current behavior (help text, code, or sample output): {{current command behavior}}
Proposed change or diff: {{proposed command change}}
Known uses in scripts, CI, or documentation: {{known script usage}}
Versioning and support promises: {{compatibility policy}}

Compare the old and new versions on each of these:
- **Input:** commands, flags, short forms, defaults, argument order, repeated flags, accepted abbreviations, and standard input
- **Settings:** environment variables, config files, and which one wins
- **Output:** what goes to stdout and what goes to stderr, field names, order, and formatting, including when output is piped
- **Results:** exit codes, files written, and partial results after a failure
- **Interaction:** new prompts, colors, or progress output that could hang or corrupt an unattended job

Return:

1. **Verdict:** compatible, compatible with conditions, or breaking, with the main reason.

2. **Compatibility table**

| Existing invocation | Old result | New result | Who is affected | Verdict | Evidence |

Use real invocations from the material above first. Label any you made up "constructed". Treat a command that still exits 0 but gives scripts a different result than they rely on as breaking. Put those first, because nobody sees an error. If a bug fix causes the difference, say so, but still list it.

3. **Safer path:** For each break, prefer adding something new over changing what exists. If a break is unavoidable, give the replacement command, the exact warning text, and when the old form stops working under the policy above. Send warnings to stderr, and check whether any known script treats stderr output as a failure.

4. **Compatibility tests:** Write tests that run each old invocation and check stdout, stderr, exit code, and side effects separately. Run them against both versions if you can, using temporary files and no live accounts or production data. If you cannot, mark results "from reading code" and give me the commands.

5. **Release note:** Say what changed, who needs to act, and the before and after commands. Recommend a version number only if the policy supports it.

If the old behavior is undocumented, say so, but do not assume that nobody depends on it. List missing information that could change the verdict. Do not edit the code.
