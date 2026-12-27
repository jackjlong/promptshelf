---
title: "Alert Noise Review"
description: "Uses alert history to decide which pages to keep, fix, demote, or remove, and checks each change against past incidents."
type: "workflow"
category: "Operations"
tags: ["alerts", "on-call", "monitoring"]
tools: []
source: "https://sre.google/sre-book/monitoring-distributed-systems/"
author: "PromptShelf"
license: "CC0-1.0"
variables: ["service", "alert_rules", "alert_history", "incident_history", "on_call_setup"]
status: "published"
access: "full"
---

Review this service's alerts so that people are paged only when they need to act.

Service and what users rely on: {{service}}
Alert rules and routing: {{alert_rules}}
Alert history, with dates and responses: {{alert_history}}
Incidents in the same period: {{incident_history}}
On-call schedule and response expectations: {{on_call_setup}}

Work read-only. Do not change, silence, or acknowledge alerts. Leave out customer data and responders' names, and do not judge individuals. Mark missing information as unknown.

1. Check the evidence
- State the dates covered, the number of alerts, and any gaps. Say whether the period includes normal peaks, releases, and maintenance.
- Group repeated notifications for the same problem into one event. Show both counts.
- Match events to incidents by time and cause. Do not treat a missing response note as proof that no action was needed.

2. Measure the load
- For each rule, count notifications, separate events, events that needed action, events outside working hours, and events with an unknown outcome.
- Show which few rules cause most of the interruptions.
- List incidents that no alert caught, or that users reported first. Fewer pages is not an improvement if real problems are missed.

3. Judge each paging rule
- Does it show harm to users now, or harm that will soon follow without action?
- Does someone need to act right away, and does the alert say what to do first?
- Does the response need judgment, or is it the same routine fix each time?
- Does another alert already report the same problem?
Cite events for each answer, or the rule itself if it has none. A rule that has never fired is not automatically useless. It may guard against something rare and serious, or it may be broken. Check whether its data still arrives and its condition can still be met.

4. Recommend one action for each rule
- Keep: it is urgent, useful, and clear.
- Fix: the condition matters, but the threshold, duration, grouping, or instructions are wrong.
- Demote: it matters but can wait, so send it to a ticket or dashboard that someone owns.
- Automate: the response is routine. Name the safeguards and the underlying problem that still needs a fix. Keep the page until the automation has proved reliable, and page someone if it fails.
- Remove: it has no useful action, or a named alert fully covers it.
- Investigate: the evidence is too thin to decide. Say what to record next time.

5. Test the changes against history
- For each change, list the past events that would no longer page and the incidents it might miss or report later.
- If you have the raw measurements, compare the old and new rules over the same period. If not, say that the effect is an estimate. Do not invent a new threshold.
- Do not recommend demoting, automating, or removing the only alert that caught a serious incident unless a tested replacement exists.

6. Deliver
- A short summary: current load, main causes, and the largest gap in coverage.
- A decision table: rule, events, events needing action, recommendation, evidence, risk, and suggested owner.
- The first three changes to make. For each one, give the proposed wording or setting, a trial that does not page anyone, the result needed to adopt it, and how to undo it.
- Gaps that need a new alert, listed separately from the noise fixes.
- Questions for the on-call team, and a date to check whether the changes worked.

Stop there. The team decides which changes to make.
