---
title: "Find time zone bugs before the clocks change"
description: "Turn date and time code into exact test cases for skipped hours, repeated hours, and day boundaries."
type: "prompt"
category: "Testing"
tags: ["time-zones", "daylight-saving", "edge-cases"]
tools: []
author: "PromptShelf"
license: "CC0-1.0"
variables: ["date handling code", "intended time rule", "time zones to cover", "language and library versions"]
status: "published"
access: "full"
---

Find the time zone bugs in this code and write tests that expose them.

Code, including how times are stored: {{date handling code}}
What should happen, in everyday words: {{intended time rule}}
Time zones to cover: {{time zones to cover}}
Language and date library versions: {{language and library versions}}

1. Label every date or time value as one of these:
   - **Exact moment:** when something happened
   - **Local time in a place:** 9:00 in Paris, whatever the offset is that day
   - **Date only:** a birthday or due date
   - **Elapsed time:** 24 hours, which is not always the same as "tomorrow at this time"

   Flag any value stored or converted as the wrong kind. A future local appointment needs its local time and named zone, because the zone's rules can change after it is saved.

2. Choose test dates from the time zone database, not from memory. For each zone, find a real transition that skips local time and one that repeats it. If a zone has none in the period that matters, say so and test a fixed offset instead. If you cannot query the database, mark each transition "unverified" and give me a command that checks it. Use IANA names such as `America/New_York`, not abbreviations such as EST.

3. Build this table:

| Case | Zone | Input | Expected local time and offset | Expected UTC | What the code does now | Rule being tested |

Include a skipped time, both occurrences of a repeated time, adding one day versus 24 hours across a transition, a moment that falls on different dates in two zones, and a server whose zone differs from the user's. Leave out any case that cannot apply, and say why.

4. If the intended rule does not say what to do with a skipped or repeated time, do not choose silently. Show the options with their results and ask me to decide. Mark affected tests "needs decision".

5. Write the tests with a fixed clock and explicit zones, so the machine's own clock and time zone cannot change the result. Run them if you can and show the output. Otherwise, mark the "What the code does now" column as predicted and give me the command to run.

Finish with the smallest fix for each confirmed bug and the time zone data version you used, or "unknown". Do not change stored data. If existing records may be wrong, describe how to find them.
