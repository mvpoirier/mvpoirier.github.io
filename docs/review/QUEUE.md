# Review Queue

Statuses: Open → In progress (model) → Done (PR #n) → Checked (by builder)

The builder writes the briefs and adds rows here. Reviewers take the next Open brief from the top (see `REVIEWER.md`). Briefs are numbered in sequence and never renumbered. **Suggested reviewer** says "any" or the capability needed (for example "needs a browser"), not a model. **Effort** and **Run with** give the suggested setup for each tool family on this task (Gemini in Antigravity · Claude Code or a Claude chat); defaults are in `REVIEWER.md` (Effort and Setup).

| # | Brief | Status | Suggested reviewer | Effort | Run with | Notes |
|---|---|---|---|---|---|---|
| 01 | `brief-01-site-check.md`: check the home page and every app still load and link correctly after this week's app releases | Checked | needs a browser | Low | Neon Low · Sonnet 5.5 Low | Live check passes; 1 Idea confirmed (card heading level, fix group F). See [check](check-01-site-check.md) |
