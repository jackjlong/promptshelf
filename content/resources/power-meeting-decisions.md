---
title: "Turn meeting notes into decisions and next steps"
description: "Separate what was decided from what was only discussed, and expose tasks nobody owns."
type: prompt
category: Productivity
tags: ["meetings", "action-items", "notes"]
tools: []
author: PromptShelf
license: CC0-1.0
variables: ["meeting_notes", "attendees"]
status: published
access: full
---

Turn these meeting notes or transcript into a record people can act on:

{{meeting_notes}}

People who attended and their roles, if known: {{attendees}}

Write it in this order:

Outcome. Two sentences on what changed because of this meeting. If nothing was settled, say that.

Decisions. List only what the group clearly agreed to. Give the reason if one was stated. Someone suggesting an idea without agreement is not a decision.

Actions. Use a table with the task, owner, due date, and the words in the notes that support it. Start each task with a verb and make it clear what finished looks like. Write "No owner" or "No date" when the notes do not say. Never assign a task to someone because it sounds like their job.

Open questions. Give what is unresolved and who could settle it, if stated.

Check with the group. List anything unclear, contradictory, or possibly misheard, such as a name, number, or date. Phrase each as a short question.

Leave out small talk and the back-and-forth. Leave out personal remarks that do not affect the work.

Finally, write a follow-up message of no more than 120 words that I can send to everyone. Put the actions and missing owners first.
