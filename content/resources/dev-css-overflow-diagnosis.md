---
title: "Find what makes a page scroll sideways"
description: "Trace unwanted horizontal scrolling to the element and CSS rule causing it, then fix it without hiding content."
type: "prompt"
category: "Frontend"
tags: ["css", "overflow", "responsive-design"]
tools: []
author: "PromptShelf"
license: "CC0-1.0"
variables: ["page or component code", "failing viewport width", "intended layout", "browsers to support"]
status: "published"
access: "full"
---

Find out why this page scrolls sideways and fix the cause.

Page URL or code: {{page or component code}}
Width where it happens: {{failing viewport width}}
How the layout should behave there: {{intended layout}}
Browsers to support: {{browsers to support}}

**Find the element**
1. Confirm the problem by comparing `scrollWidth` and `clientWidth` on the scrolling element. Record both numbers.
2. List elements whose boxes extend past its visible edges. Also list elements whose own `scrollWidth` is larger than their `clientWidth`, because long text and pseudo-elements can stick out of a box that fits. Skip anything inside a container that is meant to scroll, such as a wide table.
3. Work inward from the widest suspect. In browser developer tools, hide one candidate at a time, restoring it before the next, until the overflow disappears. The element that sticks out is often not the one whose rule is wrong, so check its ancestors too.

If you cannot open the page, write me a short, read-only console snippet that does steps 1 and 2, and tell me what to send back. Until I do, call every cause a hypothesis.

**Explain the cause**
Name the element, the CSS rule, and why it creates extra width. Consider:
- Flex items, or grid items in flexible tracks, that will not shrink below their content
- Long words, URLs, or code that cannot wrap
- Fixed or minimum widths, and media without a maximum width
- `100vw` where a scrollbar takes up space
- Padding or borders added on top of a 100% width
- Negative margins, transforms, or positioned elements

**Fix it**
Make the smallest change at the cause. Do not put `overflow: hidden` or `overflow: clip` on the page or a wrapper to make the scrollbar go away: that can cut off content and focus outlines. Use clipping only for something purely decorative, and say so. If content truly needs two dimensions, such as a data table, let that part scroll by itself and make sure keyboard users can scroll it.

**Check it**
Return a table of `scrollWidth` and `clientWidth` before and after at the failing width, 320 CSS pixels, and one wide screen. Also test a long unbroken word, larger text, and every supported browser you can use. Mark anything you did not measure "not tested".

Finish with the diff, the cause in one sentence, and any other place in the code with the same pattern. Do not change those other places yet.
