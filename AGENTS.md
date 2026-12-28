# Agent instructions

These instructions are for AI agents working on PromptShelf for the maintainer. Human contributors don't need this workflow or any particular AI tool; follow [CONTRIBUTING.md](CONTRIBUTING.md) instead.

## Workflow

1. **Branch.** Start each meaningful change on a fresh branch from the current `origin/main`. Run `git fetch origin` first. Keep one topic per branch.
2. **Implement.** Astra coordinates and delegates the work to an Opus agent.
3. **Commit and push.** Commit only files in scope, push immediately, then verify that GitHub has the commit and report its link.
4. **Check.** Run the checks in [CONTRIBUTING.md](CONTRIBUTING.md#check-your-change) and confirm that CI passes. For new or materially changed resources, also [test each one on a maintainer project that needs it now](CONTRIBUTING.md#3-test) and record the result. Never invent a need, result, or benefit; without all three, leave it as a draft. Keep private project details out of this repository and its pull requests.
5. **Review.** A separate Opus agent that did not write the change reviews it independently, including any test records. Fix the findings, push, and repeat the checks, affected resource tests, and review until no blocking issues remain.
6. **Open a pull request** against `main`. Say what changed and how it was checked.
7. **Get approval.** UI changes need the user's visual approval. Every merge needs the user's explicit authorization; passing checks, a clean review, or visual approval alone is not permission to merge.
8. **Verify after merging.** Confirm that `origin/main` contains the change and that CI passes there.

## Boundaries

- Never commit directly to `main` or force-push without explicit authorization.
- Other work may be active in the same checkout. Leave unrelated files, branches, and uncommitted changes alone.
