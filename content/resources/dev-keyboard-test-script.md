---
title: "Test an interface using only the keyboard"
description: "Get a key-by-key test script that records where focus goes at every step of one task."
type: "prompt"
category: "Testing"
tags: ["accessibility", "keyboard", "focus-management"]
tools: []
author: "PromptShelf"
license: "CC0-1.0"
variables: ["interface to test", "user goal", "expected keyboard behavior"]
status: "published"
access: "full"
---

Write a keyboard-only test script for one task in this interface.

Interface (URL, code, or description): {{interface to test}}
What the user is trying to finish: {{user goal}}
Keyboard behavior already specified, or "none": {{expected keyboard behavior}}

First, list the controls the task touches and name each one's pattern, such as native button, menu, tabs, or modal dialog. Where nothing is specified, use native browser behavior or the matching ARIA Authoring Practices pattern, and label that expectation "assumed". If you cannot tell what a control is, ask instead of guessing.

Then write the script as a table with these columns:

| Step | Starting focus | Key pressed | Expected focus afterward | Expected result | Actual | Pass or fail |

Cover:
1. The whole task from page load to completion, without a mouse.
2. The same path backward with Shift+Tab.
3. Keys inside each composite control, such as arrow keys in a menu. Tab should normally leave the control, not step through every item. In a modal dialog, Tab should stay inside until it closes.
4. Everything that opens or closes: where focus lands, whether Escape works, and where focus goes on close.
5. Anything that removes or disables the focused element. Focus must not be lost.
6. One failed submission and recovery from it, if the task has a form.

At every step, the focused control must be visible and not hidden behind a sticky header or overlay. The user must always be able to leave a control using the keyboard; for a modal dialog, that means closing it.

If you can operate the interface, run the script on test data and fill in the last two columns from what you observed. Read `document.activeElement` to confirm focus, following it into shadow roots and iframes. Stop before any real purchase, message, or deletion. If you cannot operate it, leave those columns blank. Reading the code is not a pass.

Finish with:
- Failures, ordered by whether they block the task, each with the step number and the smallest likely fix
- Steps you could not test
- The browser and operating system used, plus any setting that changes which controls Tab reaches

This covers keyboard use only. Do not claim screen reader support or WCAG conformance.
