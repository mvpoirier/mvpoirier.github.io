# Check of Review 01: Website and Apps Load Check (5 Dec 2026)

Builder: Claude Opus 5.5. Checked against `master` at `464e96d`. Report by Gemini (Antigravity), PR #19; it changed only `docs/review/`, so it is merged as the record.

## Live Check (Reviewer's Questions)

Done in Mike's browser on 5 Dec: `/`, `/physics-lab/`, `/science-lab/`, `/mvplanner/`, `/mvphysics/`, `/espanso-helper/` and `/mvp-feedback/` all return 200; `/AGENTS.md`, `/CLAUDE.md`, `/REVIEWER.md` and `/docs/review/QUEUE.md` all return 404.

## Findings

| # | Finding | Verdict | Notes |
|---|---|---|---|
| 1 | Project card titles are `<h3>` under `<h3>` group headings (`index.html:25, 30`) | **Confirmed** (Idea) | Change card titles to `<h4>` and `.proj h3` to `.proj h4` in `assets/site.css:126`. `site.css` is site-wide, so this is fix group F and needs Mike's go. |
| — | MVPlanner has no visible link back to https://mvpoirier.github.io/ | **Needs Mike** | Belongs in the `mvplanner` repo, not here. |

## Fix Group

- **F. Website heading:** finding 1. Waiting for Mike's go.
