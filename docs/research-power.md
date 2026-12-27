# Research, productivity, and business prompts

Research notes for the 20 prompts in `content/resources/power-*.md`. Sources were read on 2026-12-27.

## Attribution

- All 20 prompts are original PromptShelf text under CC0 1.0. No third-party prompt was copied or adapted, including CC0 ones.
- Many use established methods. In these files, `source` links to the page that explains the method. It is not where the wording came from, and it does not mean the source endorses the prompt.
- The linked pages keep their own terms. CC0 covers only the PromptShelf wording.

## Prompts and methods

| Prompt | Category | Method | Source read |
| --- | --- | --- | --- |
| [Decision brief](../content/resources/power-decision-brief.md) | Business | Weighted criteria, reversibility, and facts that would flip the choice | General method; prompts.chat comparisons below |
| [Project premortem](../content/resources/power-project-premortem.md) | Business | Assume failure and work backward | [Pre-mortem](https://en.wikipedia.org/wiki/Pre-mortem) |
| [Competing explanations](../content/resources/power-competing-explanations.md) | Research | Analysis of Competing Hypotheses: try to disprove, not confirm | [CIA Tradecraft Primer](https://www.cia.gov/resources/csi/static/Tradecraft-Primer-apr09.pdf), p. 14 |
| [Assumption check](../content/resources/power-assumption-check.md) | Business | Key Assumptions Check | Same primer, p. 7; no `source` field because sources must be unique |
| [Claim verification](../content/resources/power-claim-verification.md) | Research | Chain-of-Verification: check each claim separately from the draft | [Dhuliawala et al.](https://arxiv.org/abs/2309.11495), abstract |
| [Source credibility](../content/resources/power-source-credibility-check.md) | Research | SIFT: stop, investigate, find better coverage, trace | [Mike Caulfield](https://hapgood.us/2019/06/19/sift-the-four-moves/) |
| [Research plan](../content/resources/power-research-plan.md) | Research | Define concepts, search terms, limits, and a stopping point | [Cochrane Handbook, chapter 4](https://www.cochrane.org/authors/handbooks-and-manuals/handbook/current/chapter-04), contents and part of 4.4 |
| [Answer from documents](../content/resources/power-answer-from-documents.md) | Research | Quote first, allow "not in the documents", remove unsupported claims | [Anthropic: reduce hallucinations](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations) |
| [Source synthesis](../content/resources/power-source-synthesis.md) | Research | Organize by agreement and disagreement, not by source | Original design |
| [Meeting decisions](../content/resources/power-meeting-decisions.md) | Productivity | Separate decisions from discussion and show missing owners | Original design; prompts.chat comparisons below |
| [Bottom-line update](../content/resources/power-bottom-line-update.md) | Business | Bottom line up front | [BLUF](https://en.wikipedia.org/wiki/BLUF_%28communication%29) |
| [Weekly priorities](../content/resources/power-weekly-priorities.md) | Productivity | Urgent versus important, plus a time limit | [Eisenhower Matrix](https://www.eisenhower.me/eisenhower-matrix/) |
| [Customer interview guide](../content/resources/power-customer-interview-guide.md) | Business | Neutral, non-leading questions; the focus on past behavior is our own addition | [Nielsen Norman Group](https://www.nngroup.com/articles/leading-questions/), which covers leading questions only |
| [Negotiation prep](../content/resources/power-negotiation-prep.md) | Business | Compare the deal with a realistic alternative on equal terms | [Program on Negotiation, Harvard Law School](https://www.pon.harvard.edu/daily/batna/translate-your-batna-to-the-current-deal/) |
| [Outside-view estimate](../content/resources/power-outside-view-estimate.md) | Productivity | Reference class forecasting | [Reference class forecasting](https://en.wikipedia.org/wiki/Reference_class_forecasting) |
| [After-action review](../content/resources/power-after-action-review.md) | Productivity | Compare intended and actual results without blame | [After-action review](https://en.wikipedia.org/wiki/After-action_review) |
| [If-then plan](../content/resources/power-if-then-plan.md) | Productivity | Implementation intentions | [Implementation intention](https://en.wikipedia.org/wiki/Implementation_intention) |
| [Strongest counterargument](../content/resources/power-strongest-counterargument.md) | Research | Fair opposing case, with resistance to automatic agreement | [Sharma et al. on sycophancy](https://arxiv.org/abs/2310.13548), abstract; documents the problem, not a method, so the prompt has no `source` field |
| [Task brief builder](../content/resources/power-task-brief-builder.md) | Productivity | Give context and reasons, separate inputs, define success | [Anthropic prompting guide](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices), relevant sections |
| [Critique and revise](../content/resources/power-critique-and-revise.md) | Productivity | Draft, feedback, refine, with a limit on passes | [Self-Refine](https://arxiv.org/abs/2303.17651), abstract |

## Prompt wording compared

**prompts.chat.** Read from [`prompts.csv` at `0b5fb18`](https://github.com/f/prompts.chat/blob/0b5fb18b0302d9d49e22eb5b7c9ab071885bf468/prompts.csv). Its [license file](https://github.com/f/prompts.chat/blob/0b5fb18b0302d9d49e22eb5b7c9ab071885bf468/LICENSE) dedicates prompt content to CC0 1.0. Titles are given with their listed contributor.

- **Decision Filter** (nokamiai) is short and forces a choice, but gives no way to challenge it. **Strategic Decision-Making Matrix** (magisterluditreintaytres) adds later effects and an attack on the favored option, then asks for an "optimal mathematical" answer the inputs cannot support. The decision brief labels guessed scores and names what would change the result.
- **Premortem Analysis** (amvicioushecs) tells the assistant to gather a team, which it cannot do. Ours asks for specific failure stories, early signs, and edits to the plan.
- **Fact-Checking Evaluation Assistant** (m727ichael) usefully separates source reliability from whether the source supports a claim. **Factcheck** (kennynah85) has a clear report format. Ours adds a "not checked" result for assistants without web access.
- **Default Meeting Summary** (elmehdibenyoussef) and **Meeting Summary and Action Plan Generator** (turhancan97) cover summaries and tasks. Ours adds supporting words and refuses to guess owners.
- **Deep Research - Gemini** (SynapticSolutionsAI) splits a topic into questions and asks for confidence levels. **Comprehensive Research Prompt Generator** (omid) relies on phrases such as "exhaustive analysis". Ours uses concrete boundaries and a stopping rule instead.
- **Iterative Prompt Refinement Loop** (kj5irq) has useful assumption tracking and a hard stop. Ours keeps those ideas in a shorter form.

**OpenAI Academy.** The [prompts for managers](https://academy.openai.com/public/resources/use-cases-for-managers) are short: context, task, then output format. They are easy to start with but the ones read say little about missing information. No wording was reused.

**Fabric.** [`analyze_claims`](https://github.com/danielmiessler/fabric/blob/main/data/patterns/analyze_claims/system.md) (MIT) asks for evidence for and against each claim. It also requires grades and labels, which can suggest more certainty than the evidence allows. No wording was reused.

## What shaped the drafts

- Ask for evidence the reader can check, such as quotes, links opened, or the words behind a task.
- Give the assistant an honest way out: "not checked", "No owner", or "The documents do not answer this."
- Set a limit or stopping point so the result stays usable.
- Use plain instructions instead of elaborate roles or claims of expertise.

## Limits

- The prompts have not been tested with any AI model. They were published for staging after an editorial review only, so try them with realistic inputs before launch.
- The research papers tested their own methods on older models. Their results do not show that these prompts improve answers.
- Chain-of-Verification answers each check separately. One chat only approximates that, so use a new chat for important checks.
- Five methods cite Wikipedia as a readable overview, and the BLUF article carries a style warning. Harvard Business Review was offline, so Gary Klein's original premortem article was not read.
- Wharton's [prompt library](https://gail.wharton.upenn.edu/prompt-library/) was checked, but its linked Devil's Advocate prompt would not load as text. It was not used.
- Prompts that need current facts require web access. Verification reduces errors but does not remove them.

## Review notes

An independent editorial review on 2026-12-27 read all 20 prompts and changed every status to `published` for staging. None was weak enough to hold back as a draft. This was a reading review; no prompt was run against a model.

**Originality.** No run of seven or more words matched the cited web pages, the CIA primer, or the 3,259 prompts in the pinned prompts.chat file, apart from one generic phrase ("work through it in this order"), since reworded. This does not rule out similar ideas. The review also read these prompts.chat entries that the original comparison missed:

- **Salary Negotiation Prep Sheet Builder** (f) also covers a walk-away point, trades, scripts, and no bluffing. It handles pay talks and returns JSON; ours covers any negotiation and starts from the alternative.
- **Customer Interview Insight Extractor** (f) analyzes a finished interview. Ours prepares for one, so they do not overlap.

**Attribution.** Every cited link loaded, and the primer page numbers are correct. Two credits were too generous: the Nielsen Norman Group article covers leading questions, not past behavior, and the sycophancy paper does not describe the counterargument method. The table now says so, and that prompt no longer has a `source`.

**Edits to the prompts**

- **Decision brief:** asks for the weighted totals it later refers to, puts the recommendation first without conflicting instructions, and flags decisions that need a professional.
- **Claim verification:** no longer asks for a "corrected" version of claims nobody checked.
- **Answer from documents:** handles questions the documents answer only in part.
- **Source synthesis:** leaves out links the assistant could not open.
- **If-then plan:** puts health cautions before the plan instead of after it.
- **Customer interview guide:** fits the number of questions to the time and asks permission to record.
- **After-action review:** allows for causes outside the team's control.
- **Weekly priorities:** treats 70 percent as a starting point. The figure is a rule of thumb, not a research finding.

**Test first.** Claim verification and source credibility depend most on working web access. Decision brief depends on correct arithmetic.
