---
title: "Decide whether to trust a source"
description: "Look beyond the page itself to judge who is behind it, what others say, and where the claim began."
type: prompt
category: Research
tags: ["sources", "fact-checking", "media-literacy"]
tools: []
source: "https://hapgood.us/2019/06/19/sift-the-four-moves/"
author: PromptShelf
license: CC0-1.0
variables: ["source_link_or_text", "claim", "intended_use"]
status: published
access: full
---

Help me decide whether I can rely on this source.

Link or full text: {{source_link_or_text}}
The claim I care about: {{claim}}
What I plan to use it for: {{intended_use}}

You need web access to do this properly. If you cannot browse, say so and give me the exact searches to run instead of guessing.

1. Who is behind it? Look at what independent sources say about the author and publisher, not only their own "About" page. Note relevant expertise, funding, and what they gain if I believe the claim.
2. Is there better coverage? Search for the claim itself. Tell me whether informed, independent sources agree, disagree, or ignore it. Several articles repeating one report count as one source.
3. Where did it start? Trace the claim, quote, image, or number to its original context. Tell me what was lost or changed along the way, including dates and limits.

Then answer:
- Verdict for my intended use: rely on it, use it with a caveat, or find something else.
- The two or three findings that decided it, with links to pages you opened.
- If a caveat is needed, one sentence I can include.
- If I should find something else, the best replacement you found.

A biased source can be right and a respected source can be wrong. Judge this claim, not just the reputation. Say clearly when you could not find out.
