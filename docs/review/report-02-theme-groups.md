# Report 02: Dark Mode Toggle and For Students / For Teachers Groups

- **Brief:** [brief-02-theme-groups.md](brief-02-theme-groups.md)
- **Model:** Gemini (Antigravity) · **Effort:** Medium · **Date:** 2026-12-10
- **Version reviewed:** Live site https://mvpoirier.github.io/ (`master` at `3cd66e0`, including the 10 Dec addition of MVPlot under For Students)

## What I Checked

- **How viewed:** Live site (`https://mvpoirier.github.io/`) in Playwright headless Chromium, plus source inspection of `_layouts/mvp.html`, `assets/site.js`, `assets/site.css`, `index.html`, `projects.html`, `_data/projects.yml`, and `_data/project_groups.yml`.
- **Pages & viewports tested (42 page/size/theme runs):** Home (`/`), Projects (`/projects/`), The Physics Hub (`/physics/`), Blog (`/blog/`), two posts — one with MathJax & embeds (`/LaTeX-for-DP-Physics-FE2025/`) and one with Rouge code blocks & p5.js iframe (`/Flappy-Bird-Week-2_2/`) — and the 404 page (`/this-page-does-not-exist-404-test/`), each at **1470 × 956**, **1280 × 800**, and **390 × 844** in both **light** and **dark** modes.
- **Additional checks:**
  - Remembering (`localStorage` key `mvp-theme`) across navigation and reload, and clearing `localStorage` under both `prefers-color-scheme: light` and `prefers-color-scheme: dark`.
  - Keyboard Tab order, `Enter` and `Space` activation, focus-ring contrast, and accessible name/state of `#theme-btn`.
  - Automated WCAG AA contrast scan across all visible text, links, buttons, cards, code tokens, and footers in both themes, plus manual contrast calculations for non-text UI indicators.
  - Verified every link under For Students, For Teachers, and Other returns HTTP 200 live (`/physics-lab/`, `/mvplot/`, `/science-lab/`, `/mvplanner/`, `/espanso-helper/`, `/mvp-feedback/`, `/sims-sketches/`) and all 6 icons load cleanly.

## Could Not Check

- Real screen reader audio output (verified programmatically from DOM semantics: `aria-label="Dark mode"` and `aria-pressed="false"|"true"`, which standard screen readers announce as *"Dark mode, toggle button, not pressed / pressed"*).
- Google Fonts / third-party YouTube & Google Drive embeds in the sandboxed browser (those third-party hosts failed DNS resolution in the test VM, producing expected `net::ERR_NAME_NOT_RESOLVED` console lines; zero console or JS errors came from `mvpoirier.github.io` itself).

## Page Check Table

| Page | Sizes tested | Light | Dark | Result |
|---|---|---|---|---|
| Home (`/`) | 1470, 1280, 390 | Pass | Pass | Clean toggle, wave redraws on theme switch, 3+3 For Students / For Teachers cards (`shots/02/03-home-390-dark.png`), 0 overflow, all text ≥ 4.5:1. |
| Projects (`/projects/`) | 1470, 1280, 390 | Pass (heading level #1) | Pass (heading level #1) | All 6 app cards + Other (`Sims & Sketches`) render cleanly (`shots/02/01-projects-1280-dark.png`), all links HTTP 200; card titles use `<h2>` under `<h2>` groups (#1). |
| The Physics Hub (`/physics/`) | 1470, 1280, 390 | Pass | Pass | Clean toggle, 0 overflow, all text ≥ 4.5:1. |
| Blog (`/blog/`) | 1470, 1280, 390 | Pass | Pass | Clean toggle, 0 overflow, all text ≥ 4.5:1. |
| Post: LaTeX & ChatGPT (`/LaTeX-for-DP-Physics-FE2025/`) | 1470, 1280, 390 | Pass | Pass (white iframes #5) | Clean toggle, 0 overflow, all text ≥ 4.5:1; embedded iframes have hardcoded `#fff` background (#5). |
| Post: Flappy Bird Week 2.2 (`/Flappy-Bird-Week-2_2/`) | 1470, 1280, 390 | Pass | Pass (white iframe #5) | Code block Rouge tokens pass contrast in both themes (`shots/02/02-post-code-1280-dark.png`); embedded p5.js iframe has `#fff` background (#5). |
| 404 (`/this-page-does-not-exist-404-test/`) | 1470, 1280, 390 | Pass | Pass | Clean toggle, circular 404 image intact, 0 overflow, all text ≥ 4.5:1. |

## Task Summary

- **Task 1 (Toggle):** Switches cleanly on all 7 pages at all 3 sizes; icon (`moon` in light, `sun` in dark), `aria-pressed`, and `title` stay in sync; hero wave redraws immediately on the `mvp-theme` event. Minor icon-flash gap on initial dark load (#2).
- **Task 2 (Remembering):** Saved choice survives page navigation and reload with no theme-colour FOUC; clearing `localStorage` immediately follows `prefers-color-scheme: light` and `dark`.
- **Task 3 (Keyboard & Screen Readers):** Reached in 5 Tabs from top of page; toggles cleanly with both `Enter` and `Space`; announces *"Dark mode, toggle button, not pressed / pressed"*. Light-mode focus ring contrast is slightly below 3:1 (#3).
- **Task 4 (Contrast):** Every text element, link, card, code token, and footer passes WCAG AA (≥ 4.5:1) in both themes; only the light-mode amber focus ring and folder icon badge fall below 3:1 (#3).
- **Task 5 (Groups):** Home shows For Students (3 cards: MVPhysics Lab, MVPlot, MYPoirier Science Lab) and For Teachers (3 cards: MVPlanner, Espanso Helper, MVP Feedback) in 3-column desktop / 1-column phone grids with matching icons and working HTTP 200 links. Projects adds the Other section (`Sims & Sketches`). Card heading level on Projects is `<h2>` instead of `<h3>` (#1), and the For Students subtitle doesn't yet mention MVPlot (#4).
- **Task 6 (Console):** Zero JS or site asset errors on any page (only expected sandboxed third-party font/embed network blocks).

## Findings

### 1. Projects page app cards use `<h2>` inside sections whose group headings are also `<h2>`

- **Severity:** Should fix
- **Confidence:** Certain
- **Where:** `projects.html:12,17` and `assets/site.css:187` — live `/projects/` (`shots/02/01-projects-1280-dark.png`)
- **Evidence:** On `/projects/`, the heading outline reads `H1 Projects` → `H2 For Students` → `H2 MVPhysics Lab`, `H2 MVPlot`, `H2 MYPoirier Science Lab` → `H2 For Teachers` → `H2 MVPlanner`, `H2 Espanso Helper`, `H2 MVP Feedback` → `H2 Other`. Screen-reader heading navigation puts every app card at the same level as its group heading (unlike Home, which properly nests `H2 Current Projects` → `H3 For Students` → `H4 MVPhysics Lab`).
- **Suggested fix:** Change `<h2>{{ p.name | escape }}</h2>` in `projects.html:17` to `<h3>{{ p.name | escape }}</h3>` and update `.pcard h2` in `assets/site.css:187` to `.pcard h3`.

### 2. Toggle icon briefly renders as the Moon on dark-mode page loads until `site.js` runs

- **Severity:** Should fix
- **Confidence:** Certain
- **Where:** `_layouts/mvp.html:27`, `assets/site.css:79-80`, and `assets/site.js:8`
- **Evidence:** The inline `<head>` script sets `document.documentElement.dataset.theme = 'dark'` so dark background colours paint immediately with no flash. However, `assets/site.css:79-80` swaps the Moon/Sun SVGs using `:root[data-dark]`, which is not added until `/assets/site.js` executes at the bottom of `<body>`. On slow connections or fresh dark loads (saved or system dark), the button shows the Moon icon briefly before flipping to the Sun.
- **Suggested fix:** Drive `.theme-btn .sun` and `.theme-btn .moon` directly from the same CSS rules as the dark tokens (`:root[data-theme="dark"]` and `@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) ... }`) so the correct icon draws on first paint without waiting for `site.js`.

### 3. Light-mode amber focus outline and folder badge icon fall below WCAG 3:1 non-text contrast

- **Severity:** Should fix
- **Confidence:** Certain
- **Where:** `assets/site.css:12,49,256`
- **Evidence:**
  - `a:focus-visible, button:focus-visible { outline: 3px solid var(--spark); }` uses `#d98f0b` against `#f4f7fb` page background (**2.48:1**) and `#ffffff` button/card surfaces (**2.66:1**) in light mode (in dark mode `#f2b84b` on `#0b1220` is **10.46:1**).
  - `.folder .badge` (used on `/physics_dp/`, `/physics_myp/`, `/coding_dp/`) uses `color: var(--spark)` (`#d98f0b`) over its 18% `--spark` tinted background (**2.26:1**).
- **Suggested fix:** Use `var(--spark-ink)` (`#9a5a00` in light mode, `#f2b84b` in dark mode) for the `:focus-visible` outline and `.folder .badge` icon colour; in light mode `#9a5a00` achieves **5.45:1** on `#f4f7fb` and **5.85:1** on `#ffffff`.

### 4. `For Students` group subtitle on Projects still omits MVPlot

- **Severity:** Idea
- **Confidence:** Certain
- **Where:** `_data/project_groups.yml:5` — live `/projects/` (`shots/02/01-projects-1280-dark.png`)
- **Evidence:** Since MVPlot (a graphing and data-analysis app) was added under **For Students**, the group subtitle still reads `"Revision sites for my IB DP Physics and MYP Science students."`
- **Suggested fix:** Update the note to mention graphing/labs too, e.g. `"Revision and graphing apps for my IB DP Physics and MYP Science students."`

### 5. Embedded iframes keep a `#fff` background in dark mode

- **Severity:** Idea
- **Confidence:** Certain
- **Where:** `assets/site.css:271,282` (`.frame` and `.prose iframe`) — `/LaTeX-for-DP-Physics-FE2025/` and `/Flappy-Bird-Week-2_2/`
- **Evidence:** Both rules hardcode `background: #fff`, producing bright white boxes on `#0b1220` dark pages. This is helpful for legacy light-only p5.js/Google Drive embeds so transparent backgrounds stay readable, so it isn't a bug.
- **Suggested fix:** Keep `background: #fff` for compatibility, optionally adding `color-scheme: light` on `.prose iframe, .frame iframe` so browser scrollbars inside those white frames stay light rather than dark.

## Questions for the Builder

None.

## Builder's Check (Filled In by the Builder)

| # | Verdict | Reason |
|---|---|---|
| 1 | Confirmed / Rejected / Needs Mike | |
| 2 | Confirmed / Rejected / Needs Mike | |
| 3 | Confirmed / Rejected / Needs Mike | |
| 4 | Confirmed / Rejected / Needs Mike | |
| 5 | Confirmed / Rejected / Needs Mike | |
