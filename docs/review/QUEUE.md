# Review Queue

Statuses: Open → In progress (model) → Done (PR #n) → Checked (by builder)

The builder writes the briefs and adds rows here. Reviewers take the next Open brief from the top (see `REVIEWER.md`). Briefs are numbered in sequence and never renumbered. **Suggested reviewer** says "any" or the capability needed (for example "needs a browser"), not a model. **Effort** and **Run with** give the suggested setup for each tool family on this task (Gemini in Antigravity · Claude Code or a Claude chat); defaults are in `REVIEWER.md` (Effort and Setup).

| # | Brief | Status | Suggested reviewer | Effort | Run with | Notes |
|---|---|---|---|---|---|---|
| 01 | `brief-01-site-check.md`: check the home page and every app still load and link correctly after this week's app releases | Checked (PR #19) | needs a browser | Low | Neon Low · Sonnet 5.5 Low | Gemini. All pages and apps pass; 1 Idea (card heading level). Live 404 check needs Mike. |
| 02 | `brief-02-theme-groups.md`: check the dark mode toggle (all pages, both themes, keyboard, contrast) and the For Students / For Teachers groups on Home and Projects | Checked (PR #32) | needs a browser | Medium | Neon Medium · Sonnet 5.5 Medium | Gemini. 3 Confirmed (card heading level, dark-load icon flash, light focus ring contrast), 2 Ideas. See check-02-03. |
| 03 | `brief-03-proofread.md`: proofread public pages and blog posts (spelling, Title Case, out-of-date app descriptions) | Checked (PR #33) | any | Medium | Neon Medium · Sonnet 5.5 Medium | Gemini. Title Case and typo fixes confirmed; 5 questions for Mike. See check-02-03. |
| 04 | `brief-04-links-metadata.md`: check every link, image alt text and page metadata on the public site, including the new MVPlot card | Checked (PR #44) | needs a browser | Medium | Neon Medium · Sonnet 5.5 Medium | Gemini. 4 Should fix confirmed (intro descriptions, dead link, http links, redirects), blog link Needs Mike. See check-04-06. |
| 05 | `brief-05-site-ideas.md`: ideas for the site, starting with a For Students blurb that fits MVPlot | Checked (PR #45) | any | Medium | Neon Medium · Sonnet 5.5 Medium | Gemini. 1 idea mostly redundant; 4 ideas for Mike to decide. See check-04-06. |
| 06 | `brief-06-code-review.md`: code review of layouts, CSS and the theme script | Checked (PR #46) | any | High | Neon High · Opus 5.5 Medium | Gemini. 6 confirmed (title escaping, contrast, aria-hidden, player, focus), 1 rejected. See check-04-06. |
| 07 | `brief-07-live-recheck.md`: re-check fix groups D, E and the accepted ideas on the live site (titles, meta, footer, player keyboard use, Home tags, quick-jump, hub arrows) | Checked (PR #59) | needs a browser | Medium | Neon Medium · Sonnet Medium | Gemini. All seven checks pass, nothing to fix. Confirmed by the 24 Dec audit, which also found the jump links hid their headings (fixed). |
| 08 | `brief-08-outside-links.md`: open every outside link signed out (Google Drive, Quizlet, YouTube, hub cards, blog posts) | Open | needs a browser with open internet access | Low | Neon Low · Sonnet Low | The builder's cloud session can't reach many of these sites. |
| 09 | `brief-09-december-changes.md`: check the changes since brief 07 (printing, sims links and Back button, blog topics, Home and Projects, app card text) | Open | needs a browser | Medium | Neon Medium · Sonnet Medium | Covers PRs #62 to #74. |
