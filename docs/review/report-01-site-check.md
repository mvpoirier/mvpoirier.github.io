# Report 01: Website and App Load Check

- **Brief:** `docs/review/brief-01-site-check.md`
- **Reviewer model:** Gemini (Antigravity)
- **Effort / thinking level:** Medium (brief asks Low)
- **Date:** 2026-12-05
- **Commit reviewed:** `eef64e6` (`master`; includes MVPhysics Lab Beta 2.5, MYPoirier Science Lab 1.6.1, MVPlanner in `mvplanner/`, and Website PR #18)
- **Devices / sizes checked:** Headless Chromium (Playwright) at `1470 × 956`, `1280 × 800`, and `390 × 844` against a local HTTP server serving `master` (`eef64e6`), plus static verification of templates, `_config.yml`, assets, and built app bundles.

> **Note on live-network checks (What I Couldn't Check):** This review environment blocks outbound HTTP requests to `mvpoirier.github.io` and does not have `jekyll` installed locally. All static app pages (`/physics-lab/`, `/science-lab/`, `/mvplanner/`, `/mvphysics/`), all icons/images, and a faithfully expanded local preview of `index.html` + `_layouts/mvp.html` + `assets/site.css` + `assets/site.js` were checked in headless Chromium at all three viewports, and `_config.yml` exclusions were verified. Live GitHub Pages HTTP responses (confirming 404 on `/AGENTS.md`, `/CLAUDE.md`, `/REVIEWER.md`, `/docs/review/QUEUE.md` and 200 on the separate project-site repos `/espanso-helper/` and `/mvp-feedback/`) could not be fetched directly from this VM and should be spot-checked once in a browser.

## Page Check Summary

| Page | Sizes tested | Result | Notes |
|---|---|---|---|
| Home (`index.html` via `_layouts/mvp.html`, local preview) | `1470×956`, `1280×800`, `390×844` | Pass | All 6 local images/icons load; 0 JS/console errors; 0 horizontal overflow; dark mode button (`#theme-btn`) toggles `data-theme="dark"`. Minor heading-level issue noted below. |
| `/physics-lab/` (`physics-lab/index.html`, Beta 2.5) | `1470×956`, `1280×800`, `390×844` | Pass | Loads cleanly (`title="MVPhysics Lab"`, 0 page/console errors, 0 broken local images, 0 horizontal overflow). No Jekyll front matter (`<!doctype html>`); no site header wrapper; footer and credits link back to `https://mvpoirier.github.io/`. |
| `/science-lab/` (`science-lab/index.html`, 1.6.1) | `1470×956`, `1280×800`, `390×844` | Pass | Loads cleanly (`title="MYPoirier Science Lab"`, 0 page/console errors, 0 broken local images, 0 horizontal overflow). No Jekyll front matter (`<!doctype html>`); no site header wrapper; footer and print footers link back to `https://mvpoirier.github.io/`. |
| `/mvplanner/` (`mvplanner/index.html`) | `1470×956`, `1280×800`, `390×844` | Pass | Loads cleanly (`title="MVPlanner — Teacher Timetable Binder"`, 0 page/console errors, 0 broken local images, 0 horizontal overflow). No Jekyll front matter; no site header wrapper. |
| `/mvphysics/` (`mvphysics/index.html`) | `1470×956`, `1280×800`, `390×844` | Pass | Redirects immediately via `location.replace('../physics-lab/' + location.hash)` (with `<meta http-equiv="refresh">` fallback) to `/physics-lab/`. |
| Agent doc exclusions (`_config.yml`) | Static check | Pass (config) | `_config.yml:47–57` excludes `AGENTS.md`, `REVIEWER.md`, `CLAUDE.md`, `GEMINI.md`, and `docs` (so GitHub Pages Jekyll build will not publish `/AGENTS.md`, `/CLAUDE.md`, `/REVIEWER.md`, or `/docs/review/QUEUE.md`). |
| App folders (`physics-lab/`, `science-lab/`, `mvplanner/`, `mvphysics/`) | Static check | Pass | Zero files or folders starting with `_` or `.`, and zero app HTML files starting with `---` front matter. |

## Links Check

- **Home page → apps (`_data/projects.yml`):**
  - `/physics-lab/` → present (`physics-lab/index.html`), icon `/images/icons/mvphysics-lab.svg` exists.
  - `/science-lab/` → present (`science-lab/index.html`), icon `/images/icons/science-lab.svg` exists.
  - `/mvplanner/` → present (`mvplanner/index.html`), icon `/images/icons/mvplanner.png` exists.
  - `/espanso-helper/` and `/mvp-feedback/` → icons exist (`/images/icons/espanso-helper.svg`, `/images/icons/mvp-feedback.png`); both targets are served from separate GitHub Pages repos (not hosted inside this repo; verify live 200 in browser).
- **Home page → internal sections (`index.html`, `_layouts/mvp.html`):** `/projects/`, `/physics/`, `/coding/`, `/physics_dp/`, `/physics_myp/`, `/coding_dp/` all have matching source pages (`projects.html`, `physics.html`, `coding.html`, `physics_dp.html`, `physics_myp.html`, `coding_dp.html`) and all referenced icon names exist in `_includes/icon.html`.
- **Apps → `https://mvpoirier.github.io/`:**
  - `physics-lab/index.html` links back to `https://mvpoirier.github.io/` in the footer, credits, and print footers.
  - `science-lab/index.html` links back to `https://mvpoirier.github.io/` in the footer and print footers.
  - `mvplanner` does not have a visible footer/about link back to `https://mvpoirier.github.io/` (only uses `https://mvpoirier.github.io` as a non-browser fallback for `window.location.origin`). That is optional and belongs in the `mvplanner` repo if desired.

## Findings

### 1. Project cards on the home page use `<h3>` right underneath `<h3>` group headings

- **Severity:** Low (Idea)
- **Evidence:** `index.html:25` renders the group headings (`For Students`, `For Teachers`) as `<h3 class="pgroup">`, and `index.html:30` renders each app card title (`MVPhysics Lab`, `MYPoirier Science Lab`, `MVPlanner`, etc.) as `<h3>` too. That puts the individual apps at the same outline level as their parent group heading (`H2: Current Projects` → `H3: For Students` → `H3: MVPhysics Lab`).
- **Suggested fix:** Change the project card titles on `index.html:30` from `<h3>` to `<h4>` (and update the matching `.proj h3` CSS selector in `assets/site.css` to `.proj h4` or `.proj h3, .proj h4`) so the heading outline reflects the new For Students / For Teachers grouping.

## Questions for the Builder

- Please confirm live in a browser that `/espanso-helper/` and `/mvp-feedback/` return HTTP 200 and that `/AGENTS.md`, `/CLAUDE.md`, `/REVIEWER.md`, and `/docs/review/QUEUE.md` return HTTP 404 on GitHub Pages (since outbound access to `mvpoirier.github.io` is blocked in this VM).

## Builder Check (Claude, 5 Dec 2026)

| # | Finding | Verdict | Reason |
|---|---|---|---|
| 1 | App cards use `<h3>` under the `<h3>` group headings | Confirmed (Idea) | `index.html:25` and `:30`; `.proj h3` in `assets/site.css:126`. Making the cards `<h4>` is a small, safe tidy-up for screen readers; no visual change if the CSS selector moves too. |
| Q | Live 200/404 checks | Needs Mike | Cloud sessions can't reach github.io either. Quick browser check: `/espanso-helper/` and `/mvp-feedback/` open, and `/AGENTS.md` shows "not found". `_config.yml` does exclude the agent docs. |
| Note | MVPlanner has no link back to the site | Not for this repo | Belongs to the mvplanner project if Mike wants it. |

Everything else passed. Fix plan for Mike's "go": the `<h4>` change only (Website, quick check).
