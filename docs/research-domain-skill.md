# Domain skill research

Reviewed 2026-12-27. This adds one link-only draft, `skill-domain-modeling`, as the replacement for the held `skill-postgres-best-practices` entry. The title and description are original; no upstream text is copied into the entry.

## Selection

[Domain Modeling](https://github.com/mattpocock/skills/tree/main/skills/engineering/domain-modeling) by Matt Pocock helps a developer and an agent settle what a project's terms mean while designing. It replaces the author's earlier `ubiquitous-language` skill, which the guide says was removed and folded into this one.

It was chosen because:

- **The steps are concrete.** It challenges terms that conflict with the glossary, proposes one precise name, tests boundaries with scenarios, and points out where the code disagrees.
- **The output is small and reviewable.** Definitions are one or two sentences with rejected synonyms listed. Implementation details stay out.
- **It limits paperwork.** It offers an architecture decision record (ADR) only when a choice is hard to reverse, surprising, and a real trade-off.
- **It works alone.** The skill needs only its two bundled format files. It has no scripts, network calls, or tool-specific steps.

## Source evidence

| Item | Evidence |
| --- | --- |
| Commit reviewed | [`a4351dd`](https://github.com/mattpocock/skills/tree/a4351dd7ce7ab86cc94a183efb05abaccbae2470/skills/engineering/domain-modeling), the head of `main` on the review date |
| Last change to the skill | [`9ea1c1c`](https://github.com/mattpocock/skills/commit/9ea1c1c10c8cb59cb34d2f9f3c9f20199c144280), 2026-12-23 |
| Read in full | [`SKILL.md`](https://github.com/mattpocock/skills/blob/a4351dd7ce7ab86cc94a183efb05abaccbae2470/skills/engineering/domain-modeling/SKILL.md), [`GLOSSARY-FORMAT.md`](https://github.com/mattpocock/skills/blob/a4351dd7ce7ab86cc94a183efb05abaccbae2470/skills/engineering/domain-modeling/GLOSSARY-FORMAT.md), [`ADR-FORMAT.md`](https://github.com/mattpocock/skills/blob/a4351dd7ce7ab86cc94a183efb05abaccbae2470/skills/engineering/domain-modeling/ADR-FORMAT.md), `agents/openai.yaml`, and the author's [guide](https://github.com/mattpocock/skills/blob/a4351dd7ce7ab86cc94a183efb05abaccbae2470/docs/engineering/domain-modeling.md) |
| License | MIT, from the root [`LICENSE`](https://github.com/mattpocock/skills/blob/a4351dd7ce7ab86cc94a183efb05abaccbae2470/LICENSE): "Copyright (c) 2026 Matt Pocock" |
| Credits | The README quotes Eric Evans' *Domain-Driven Design* on ubiquitous language. The skill links to Martin Fowler's page on bounded contexts |

Short excerpts that support the description:

- `SKILL.md`: "When a term is resolved, update `GLOSSARY.md` right there."
- `SKILL.md`: "When the user states how something works, check whether the code agrees."
- `GLOSSARY-FORMAT.md`: "When multiple words exist for the same concept, pick the best one and list the others under `_Avoid_`."

The skill was not installed or run. These are judgments from reading, not test results. The entry links to `main`, so recheck the wording and license before publishing.

## Fit with the library

| Nearest entry | Difference |
| --- | --- |
| `skill-prototype` (integration branch, same author) | Tests a state model or layout with throwaway code; this one settles names and boundaries in words |
| `skill-doc-coauthoring`, `dev-project-docs` | Produce documents for readers; this one maintains a glossary during design |
| `skill-writing-plans` | Breaks agreed work into tasks; this one clarifies the terms first |
| `dev-legacy-onboarding` | Suggests a glossary as one possible improvement; this one builds and maintains it |

No entry on any remote branch covered domain modeling when checked. This does not replace the Postgres entry's subject: the library still has no published general Postgres guidance.

## Caveats

- **It edits files during the conversation.** Terms go into `GLOSSARY.md` as they are settled, so review the diff.
- **It can delete decision records.** `ADR-FORMAT.md` says to delete an ADR once a new one supersedes it, and any that fail its three tests. Teams that keep superseded ADRs should override this.
- **ADR conventions are fixed.** The author's guide says a different house format needs a local edit or an override.
- **Glossaries can bloat.** The guide calls implementation detail leaking into `GLOSSARY.md` the most-reported problem.
- **Automatic loading is unreliable.** The guide calls it the weakest part of the skill and suggests invoking it by name.
- **It needs a person who knows the domain.** The guide warns that an unreviewed glossary written by an agent is worse than none, and suggests skipping it on a one-day build.

## prompts.chat and alternatives

Searched the prompts.chat skill listings for "domain" (36 results), "glossary" (5), and "ubiquitous language" (none), and all prompts for "ubiquitous language", "domain model", and "glossary". Only the first page of each search was checked. No listing found there does this job.

- [System Architect Agent Role](https://prompts.chat/prompts/cmmx2hvgz0001ks04mcg6dizn_system-architect-agent-role): the closest match, read in part. It names ubiquitous language among many architecture topics but, in the part read, gives no method for settling terms.
- [Legacy Codebase Onboarding Guide](https://prompts.chat/prompts/cmwx84alw0001le07dgmu6xx9): already covered by `dev-legacy-onboarding`.

The all-prompts searches used the site's `/api/` path, which its `robots.txt` disallows for automated clients. That was noticed afterwards, and later checks used public pages only. Earlier research notes also mention this API, so future reviews should avoid it.

Also considered:

- [`domain-glossary`](https://github.com/kambleakash0/agent-skills/blob/c65fcf0f51bef4ad292545fe38ff68e33ada5220/skills/domain-glossary/SKILL.md) by kambleakash0 (MIT), read in full: the runner-up. It extracts a glossary from a conversation, with relationships and an example dialogue. It does not check terms against code or ask the user to resolve conflicts.
- A web search listed several other `ubiquitous-language` skills. Their wording was not reviewed.

## Suggested review

Keep this as a draft until someone else has read the linked files. The main question is whether the ADR deletion rule needs a visible warning, which the entry format cannot show today.

## Independent review

Reviewed 2026-12-27. **Decision: publish as a link, with a warning in the description.** This settles the question above.

- Read `SKILL.md`, `ADR-FORMAT.md`, `GLOSSARY-FORMAT.md`, and the MIT `LICENSE` in full at `a4351dd`, still the head of `main`. The description and license match. The skill was not run.
- **Deletion impact:** `ADR-FORMAT.md` tells the agent to write a replacement ADR that lists the old approach, then delete the old file. It also says to delete any ADR that fails the three tests, with no replacement and no instruction to ask first. "Git keeps it" holds only for committed files. Deletion can also break links to old ADRs and conflicts with teams that keep superseded records.
- **Why it is acceptable:** the rule is stated openly, is limited to ADRs, and is recoverable for committed files. The description now warns about both kinds of deletion.
- **Before use:** commit existing ADRs, review the diff, and tell the agent to keep old records if your team needs them.
- The link follows `main`, so recheck the warning if the upstream format changes.
