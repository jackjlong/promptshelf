---
title: "Find the commit that broke it"
description: "Plan a Git bisect with a trustworthy test script, so build failures and unrelated errors do not blame the wrong commit."
type: "prompt"
category: "Debug"
tags: ["git", "bisect", "regression"]
tools: ["Git"]
author: "PromptShelf"
license: "CC0-1.0"
variables: ["regression symptom", "known good version", "known bad version", "reproduction command", "setup and build steps"]
status: "published"
access: "full"
---

Plan a Git bisect to find the commit that introduced this regression.

What broke, including the exact error or wrong result: {{regression symptom}}
Last version known to work: {{known good version}}
Version known to fail: {{known bad version}}
Command that shows the problem: {{reproduction command}}
Setup and build steps: {{setup and build steps}}

If there is no command that shows the problem, help me write one first. Do not start bisecting without it.

Give me these sections:

**1. Check the endpoints**
Commands to run the same test on both versions, with the result each must give. If the good version fails or the bad one passes, stop: the cause may be the environment, dependencies, or data instead of a commit. Also give the command that counts the commits in range and estimate the number of rounds.

**2. Test script**
Write a script for `git bisect run` that:
- Exits 0 only when the correct behavior is confirmed
- Exits 1 only when this specific symptom appears
- Exits 125 when the commit cannot be tested, such as a failed build or missing dependency
- Exits 128 when something unexpected happens, which stops the bisect for a person to look. Never pass the test command's own exit code through: 126 and 127 mean the command could not run, but Git can read them as "bad"
- Rebuilds each time and clears state left by the previous commit
- Undoes changes the build makes to tracked files, because they can block the next checkout. Before it resets or deletes anything, it must confirm it is running in the bisect worktree, and exit 128 if not
- Has a time limit, and treats a timeout as 125 unless hanging is the symptom

Keep the script outside the repository so that checking out old commits cannot change it. If the problem is intermittent, measure how often the bad version fails, then choose enough repeats to make a false "good" unlikely. Show the calculation.

**3. Run it**
Exact commands to create a separate worktree, start, run, save the log, and clean up. Leave my current checkout and uncommitted work alone. A new worktree lacks ignored files such as `.env` and installed dependencies, so say how to supply test-only versions. Point out any step that touches a shared database or service, and replace it with something disposable.

**4. Confirm the result**
- Test the reported commit and its parent again from a clean build.
- Try reverting the commit on the bad version in the separate worktree and rerun the test. If the revert conflicts, or the commit is a merge, say what that leaves unproven.
- If skipped commits leave several suspects, list them all. Do not pick one.
- If the result is a merge, explain how to look inside it.

If you can run commands, show me the script and get my approval before starting. Otherwise, do not claim any result. Report the commit, the evidence for it, and what remains uncertain. Do not fix the bug yet.
