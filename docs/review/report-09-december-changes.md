# Report 09: December Changes

- **Brief:** [brief-09-december-changes.md](brief-09-december-changes.md)
- **Model:** Claude Opus 5.6 · **Effort:** Medium · **Date:** 2026-12-28
- **Version reviewed:** live site, 28 December (commit `1a1175d`)
- **not independent** (Claude built the site; Mike asked on 28 December for Claude to do every open brief)

## What I Checked

In a cloud browser (Chromium) on the live site.

- **Sims & Sketches:** open, Back, Forward, Escape, Close, a second sim while one is open, reload, a direct link and a wrong name all work. All 14 tiles open and have their own names. Focus goes to Close, then back to the tile.
- **Blog:** topics fit, and Older and Newer are right on all 14 posts.
- **Home and Projects** at 1280, 768 and 390, light and dark: no sideways scroll, equal cards in each row, and jump links stop below the header.
- **Printing** from light and dark: the text is dark on white.
- **App cards:** everything they say is true.

## Could Not Check

Safari and Firefox. The maths in the LaTeX post (its maths files were blocked here).

## Findings

### 1. Long code lines are cut off in print

- **Severity:** Should fix
- **Confidence:** Certain
- **Where:** `assets/site.css:386–392`; Flappy Week 1 and the LaTeX post
- **Evidence:** The end of a long comment and of a script line are missing at the right edge.
- **Suggested fix:** Add `white-space: pre-wrap` to `.prose pre` for print.

### 2. A heading is left alone at the bottom of a printed page

- **Severity:** Should fix
- **Confidence:** Certain
- **Where:** `/projects/` page 2, "Other"; Flappy Week 1, "Current State"
- **Evidence:** The heading and its line are on one page and the cards on the next. The heading keeps with the line, but the line doesn't keep with the cards.
- **Suggested fix:** Add `break-after: avoid` to a paragraph straight after a section heading.

### 3. MVP Feedback's install cards split across printed pages

- **Severity:** Should fix
- **Confidence:** Certain
- **Where:** `/mvp-feedback/`, Install It Once
- **Evidence:** The cards break between pages 1 and 2.
- **Suggested fix:** Add them to the `break-inside: avoid` list. This fix goes in the mvp-feedback repo (`site/page.css`).

### 4. Sims print as empty boxes

- **Severity:** Idea
- **Confidence:** Certain
- **Where:** Sims & Sketches; posts with embeds
- **Evidence:** Blank covers with a lone ▶, and large empty frames.
- **Suggested fix:** Hide them in print and show the link.

### 5. Escape doesn't close a sim after a click inside it

- **Severity:** Idea
- **Confidence:** Certain
- **Where:** Sims & Sketches player
- **Evidence:** The keys go to the sim. Close works.
- **Suggested fix:** Leave it, or add "Click outside the sim, then Escape" to the Close button's tooltip.

### 6. MVP Feedback prints dark pictures from dark mode

- **Severity:** Idea
- **Confidence:** Certain
- **Where:** `/mvp-feedback/`
- **Evidence:** The screenshots follow the computer's dark setting.
- **Suggested fix:** Use the light picture for print.

### 7. App cards could mention newer features

- **Severity:** Idea
- **Confidence:** Worth a look
- **Where:** Home and Projects
- **Evidence:** Not mentioned: MVPhysics Lab's live class games and Pendulum Practical; MVPlanner's seating, groups and timer; Hockey Survivors' twelve skaters who evolve.
- **Suggested fix:** Mike's choice of words.

## Questions for the Builder

None.

## Builder's Check (Filled In by the Builder)

| # | Verdict | Reason |
|---|---|---|
| 1 | Confirmed | Fixed: code lines wrap in print. |
| 2 | Confirmed | Fixed: each Projects section stays together. |
| 3 | Confirmed | For the mvp-feedback project (`site/page.css`). |
| 4 | Confirmed | Fixed: sims, videos and other embeds print as links. |
| 5 | Not doing | Close and Back both work. |
| 6 | Confirmed | For the mvp-feedback project. |
| 7 | Confirmed | Live class games and MVPlanner's seating plans, groups and timer added, after checking both live apps. The rest left out to keep the cards short. |
