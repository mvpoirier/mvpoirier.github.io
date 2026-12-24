# Report 07: Live Re-Check of Fix Groups D, E and Accepted Ideas

- **Brief:** [brief-07-live-recheck.md](brief-07-live-recheck.md)
- **Model:** Gemini (Antigravity) · **Effort:** Medium · **Date:** 2026-12-16
- **Version reviewed:** live `https://mvpoirier.github.io/` (`master` after commit `5fbe44f`)

## Verdict

All seven checks on the live site **pass** with **0 Must fix** and **0 Should fix** issues. Titles, per-page meta/Open Graph tags, footer/post/redirect/404 links, Sims & Sketches keyboard focus and dark Skills contrast, Home/Projects responsive tags and jump links, all five Hub card arrow sets at `390 px`, and `<pre tabindex="0">` focus rings work cleanly across light and dark modes.

## What I Checked & Verified

1. **Titles (`/blog/`, `/Flappy-Bird-Week-1/`, `/YouTube-Tutorials/`):**
   - `/Flappy-Bird-Week-1/`: raw `<title>` is `Flappy Bird Clone &gt; Week 1 Progress · Mike Poirier` (no double escaping), rendered `<title>` and `<h1>` display `Flappy Bird Clone > Week 1 Progress`, and `/blog/` lists `Flappy Bird Clone > Week 1 Progress`.
   - `/YouTube-Tutorials/`: raw `<title>` is `YouTube Tutorials for DP Physics &amp; DP CompSci · Mike Poirier` (no double escaping), rendered `<title>` and `<h1>` display `YouTube Tutorials for DP Physics & DP CompSci`, and `/blog/` lists `YouTube Tutorials for DP Physics & DP CompSci`.

2. **Meta & Open Graph Descriptions + Canonical URLs:**
   - Live raw HTML verified `HTTP 200` with unique per-page `<meta name="description">` and `<meta property="og:description">` matching each page's intro on `/projects/`, `/physics/`, `/blog/`, and `/404.html`.
   - Canonical tags on `/DP-Physics-FE2025-Retrospective/` (`https://mvpoirier.github.io/blog/`), `/physics_dp_2016/` (`https://mvpoirier.github.io/physics_dp/`), and `/physics_dp_2025/` (`https://mvpoirier.github.io/physics_dp/`) all use absolute `https://mvpoirier.github.io/...` URLs.

3. **Footer & Links:**
   - `"Blog"` (`href="/blog/"`) is present in `<footer>` across all tested page types (`/`, `/projects/`, `/sims-sketches/`, `/physics/`, `/blog/`, `/404.html`).
   - Fixed post links verified live: `/Flappy-Bird-Week-1/` links to `https://github.com/mvpoirier/Javascript/tree/master/TEMPLATE`; `/Hello-World/` links to `https://github.com/mvpoirier/` and `https://mvpoirier.github.io/`; `/Gearing-Up-For-The-DP-Physics-FE2025-IA/` links to `/physics_dp/`.
   - `/404.html` includes `MVPlot` (`/mvplot/`) alongside `MVPhysics Lab`, `MYPoirier Science Lab`, `MVPlanner`, `Projects`, `The Physics Hub`, and `The Coding Hub`.

4. **Sims & Sketches (`/sims-sketches/`):**
   - Focusing `.tile` and pressing `Enter` moves focus to `#player-close` (`Close`); pressing `Escape` closes the overlay and returns focus to the triggering `.tile`.
   - Under `prefers-reduced-motion: reduce`, `matchMedia('(prefers-reduced-motion: reduce)')` is active and root `scrollBehavior` is `'auto'`.
   - Dark-mode Skills covers (`.cover.skill`) render with `rgb(18, 118, 98)` (`#127662`) background and `rgb(255, 255, 255)` text (`5.44:1` contrast).
   - Playwright accessibility tree snapshot (`aria_snapshot`) for the tile reads `"A.1 SUVAT Question Generator New kinematics questions with worked solutions"`; both `<svg aria-hidden="true">` and `<span class="play" aria-hidden="true">▶</span>` are excluded from screen readers.

5. **Home and Projects (`/` and `/projects/`):**
   - Course tags on Home (`.ptag`) and Projects (`.who`) remain on single lines (`1` rect line, `clipped: 0`, horizontal overflow `0`) across `1280×800`, `1024×768`, and `390×844` in both light and dark modes.
   - Projects `"Jump to"` links (`#students`, `#teachers`, `#other`) target matching `<section>` IDs and scroll directly to them.

6. **Hub Cards at `390 px` (`/physics/`, `/coding/`, `/physics_dp/`, `/physics_myp/`, `/coding_dp/`):**
   - Verified `30`, `18`, `6`, `3`, and `2` arrow cards respectively; `0` arrow mismatches (`→` on internal paths, `↗` on external links), `0` text/arrow overlaps, and `0` horizontal overflow on all five pages.

7. **Code Block Focus Ring:**
   - `<pre tabindex="0">` on `/Flappy-Bird-Week-1/` receives keyboard focus and displays a clear `3px solid` outline (`outlineOffset: 3px`) in both light (`rgb(154, 90, 0)`) and dark (`rgb(242, 184, 75)`) modes.

## Must Fix

None.

## Should Fix

None.

## Ideas / Notes

- Remaining external `http://` links in `_data/hubs/physics.yml` (`surendranath.org`, `thinkib.net`), `_data/hubs/coding.yml` (`ib.compscihub.net`), and older posts (`jasypt.org`, `densepose.org`) were unchanged by Groups D/E; no regressions found.

## Checks Run

- Raw HTTP checks (`urllib.request`) of live `https://mvpoirier.github.io/` HTML source, meta tags, OG tags, and redirect canonicals.
- Chromium Playwright verification (`ignore_https_errors=True` for sandbox proxy cert) across light/dark themes, `1280×800`, `1024×768`, `390×844`, keyboard navigation, ARIA snapshot, and `prefers-reduced-motion: reduce`.
