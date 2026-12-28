# Brief 09: December Changes Check

**Suggested reviewer:** needs a browser · **Effort:** Medium · **Run with:** Neon Medium · Sonnet Medium · **Branch:** `review/09-december-changes` · **Output:** `docs/review/report-09-december-changes.md` · **Version to review:** live site, `master` at or after commit `72f4142`

## Goal

Check the website changes made since brief 07, which no reviewer has looked at.

## Context

- PR #62: Home heading "Educational Projects", the See All Projects button, and the Other section on `/projects/`.
- PRs #65 and #67: audit fixes; blog topics; a link for each sim, such as `/sims-sketches/#projectileMotion`; the Back button closes the player.
- PR #70: the website calls the app MYP Science Lab.
- PR #74: print styles, hub heading spacing, the Sirius Revision link and the MVPlot card.
- `assets/site.css` and `assets/site.js`: all the styles and behaviour. https://mvpoirier.github.io/mvp-feedback/ also loads `site.css`.

## Tasks

1. **Printing:** in print preview, check Home, `/projects/`, `/physics/`, `/sims-sketches/`, a post with code and the LaTeX post, starting from both light and dark mode. Text is dark on white, there are no menus or buttons, and cards don't split across pages. Try Safari or Firefox as well as Chrome if you can.
2. **Sims & Sketches:** open a sim, then use Back, Forward, Escape and Close. Open a sim's link in a new tab, reload it, and open one with a name that doesn't exist. The page never gets stuck, and keyboard focus goes somewhere sensible.
3. **Blog:** topic labels on `/blog/` and the posts fit the content, and Older and Newer go to the right posts.
4. **Home and Projects:** at 1280, 768 and 390 px in both themes, check the See All Projects button, the jump links and the card heights.
5. **App cards:** compare each card's text on `/projects/` with the live app. List anything untrue or out of date, and any big new feature worth a mention.
6. **MVP Feedback page:** the shared stylesheet still looks right there, in both themes and in print.

## Out of Scope

- Bugs inside the apps, `/portfolio/` (unlisted on purpose), and outside links (brief 08).
- The app itself still says MYPoirier Science Lab. That belongs to the Science Lab project, so don't report it.

## Tools Needed

A browser with print preview, several widths and dark mode emulation. If a tool is missing, do the rest and say so in the report.

## Output

The file named above, following `docs/review/TEMPLATE-report.md`. Screenshots, if any, in `docs/review/shots/09/`.

## Done When

- Every task above is answered ("no findings" counts), or marked as not possible with the reason.
- Every finding has evidence and a severity.
- The report is in a pull request on `review/09-december-changes` and the queue row says **Done (PR #n)**.
