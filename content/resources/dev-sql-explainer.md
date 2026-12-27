---
title: "Explain a SQL query to a stakeholder"
description: "Translate a query into the business question it answers, including its filters and risks."
type: "prompt"
category: "Documentation"
tags: ["sql", "plain-language"]
tools: ["Any AI assistant"]
source: "https://prompts.chat/prompts/cmuvodkju0001lf040rcmwjfo_sql-query-explainer-for-non-engineers"
author: "f (prompts.chat)"
license: "CC0-1.0"
variables: ["SQL query"]
status: "draft"
access: "full"
---

Explain this SQL for a non-engineer stakeholder.

SQL:
{{SQL query}}

Also provide:
- What business question it answers
- Tables/joins in plain words
- Filters and date ranges
- Risks (cartesian joins, missing filters, PII exposure)
- A one-paragraph executive summary

Assume the reader knows spreadsheets but not SQL. Do not rewrite the query unless asked.
