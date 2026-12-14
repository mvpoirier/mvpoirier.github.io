# Report 06: Code Review of the Site's Templates, CSS and Theme Script

- **Brief:** [brief-06-code-review.md](brief-06-code-review.md)
- **Model:** Gemini (Antigravity) · **Effort:** High · **Date:** 2026-12-14
- **Version reviewed:** `master` at `4391acd`

## What I Checked

- **Templates & includes:** `_layouts/mvp.html`, `_layouts/hub.html`, `_layouts/page.html`, `_layouts/post.html`, `_includes/icon.html`, `_includes/page-head.html`, `_includes/prose.html`, `_includes/social.html`.
- **Stylesheet & script:** `assets/site.css` (all 334 lines) and `assets/site.js` (all 93 lines).
- **Config, data & public pages:** `_config.yml`, `_data/projects.yml`, `_data/project_groups.yml`, `_data/hubs/*.yml`, `index.html`, `projects.html`, `sims-sketches.html`, `blog.md`, `404.md`, `physics*.html`, `coding*.html`, `DP-Physics-FE2025-Retrospective.html`, `mvphysics/index.html`.
- **Automated checks:**
  - Computed WCAG contrast ratios across all light and dark token pairs in `assets/site.css`.
  - Cross-referenced all CSS classes in `assets/site.css` and all icon names in `_includes/icon.html` against all templates, pages, hubs, and JS.
  - Scanned all 5 app/redirect folders (`physics-lab/`, `science-lab/`, `mvplanner/`, `mvplot/`, `mvphysics/`) for `_` or `.` filenames and Jekyll front matter (`---`).
  - Checked all 6 apps in `_data/projects.yml` for required fields (`name`, `group`, `link`, `icon`, `short`, `who`, `about`, `features`, `button`) and verified all 6 icon files exist on disk and return HTTP 200 live.
  - Inspected live DOM attributes (`aria-label`, `aria-pressed`, `aria-hidden`, email links) on `https://mvpoirier.github.io/` in Playwright headless Chrome.

## Could Not Check

- **Local `bundle exec jekyll build` and HTML validator:** Ruby/Jekyll is not installed in this VM. Verified the live GitHub Pages build of the exact same commit (`master` at `4391acd`) instead.

## Summary of Passed Checks

- **Theme script (`_layouts/mvp.html:27`, `assets/site.js:3–20`, `assets/site.css:79–84`):** Inline `<head>` script applies `data-theme` before paint with no flash of wrong theme or wrong sun/moon button icon; `localStorage` access is wrapped in `try/catch` (safe in private mode); `matchMedia('(prefers-color-scheme: dark)')` listener syncs live device changes while `data-theme` is unset.
- **Unused CSS & icons:** Zero unused CSS classes across public templates and pages; all 17 icons in `_includes/icon.html` are used and zero icon names are missing. No old Jekyll Now leftovers remain.
- **Config & app-folder safety:** `_config.yml` excludes `AGENTS.md`, `REVIEWER.md`, `CLAUDE.md`, `GEMINI.md`, `docs`, `README.md`, `LICENSE`, `CNAME`, `Gemfile`, and `Gemfile.lock`. All 5 app/redirect folders (`physics-lab/`, `science-lab/`, `mvplanner/`, `mvplot/`, `mvphysics/`) have zero `_` or `.` entries and zero Jekyll front matter.
- **Projects data:** All 6 entries in `_data/projects.yml` have every required field and all 6 icon files exist in `images/icons/` (HTTP 200 live).

## Findings

### 1. Unescaped `page.title` and `post.title` produce invalid HTML (`>` and `&`) on `<title>`, post `<h1>`, and `/blog/`

- **Severity:** Must fix
- **Confidence:** Certain
- **Where:** `_layouts/mvp.html` line 6, `_layouts/post.html` line 8, `blog.md` line 13, and `_includes/page-head.html` line 6 (`page.parent`).
- **Evidence:** Titles containing `>` or `&` — such as `"Flappy Bird Clone > Week 1 Progress"` (`_posts/2020-04-12-Flappy-Bird-Week-1.md:3`) and `"YouTube Tutorials for DP Physics & DP CompSci"` (`_posts/2022-08-28-YouTube-Tutorials.md:3`) — are rendered without `| escape` in `<title>`, `<h1>`, and `<span class="t">`, producing unescaped `>` and `&` in HTML (whereas `_layouts/mvp.html:15` escapes `og:title` and `_includes/page-head.html:7` escapes `<h1>`).
- **Suggested fix:** Add `| escape` to `page.title` in `_layouts/mvp.html:6` and `_layouts/post.html:8`, to `post.title` in `blog.md:13`, and to `page.parent` in `_includes/page-head.html:6`.

### 2. Dark-mode Skills tile covers on `/sims-sketches/` fail WCAG AA text contrast (`4.27:1` before opacity, `~3.7:1` at `opacity: .9`)

- **Severity:** Should fix
- **Confidence:** Certain
- **Where:** `assets/site.css` lines 29, 37 (`--g-skill: #178a73`), 165 (`color: #fff`), 170 (`.cover.skill`), and 172 (`.cover .code` with `opacity: .9`).
- **Evidence:** White `#ffffff` text on dark-mode `--g-skill` `#178a73` has a contrast ratio of **4.27:1**, and drops to **~3.7:1** for the small `0.78rem` `.cover .code` labels (`"LaTeX"`, `"Stats"`) because line 172 applies `opacity: .9`. Even in light mode (`#13806b`, 4.85:1), `opacity: .9` drops `.cover .code` to ~4.15:1. (All other text/background pairs in both themes pass ≥ 4.5:1: `ink/bg` 16.09/15.91, `muted/bg` 5.72/7.60, `accent/surface` 9.33/8.37, `spark-ink/surface` 5.47/9.61, folder badge 4.64/6.62, card badge 7.65/6.68.)
- **Suggested fix:** Darken dark-mode `--g-skill` to `#127662` (5.3:1 with `#fff`) and set `.cover .code` to `opacity: 1`.

### 3. Decorative `<svg>` elements in `_includes/social.html` and `sims-sketches.html` (plus `▶` play glyph) lack `aria-hidden="true"`

- **Severity:** Should fix
- **Confidence:** Certain
- **Where:** `_includes/social.html` lines 2–5; `sims-sketches.html` lines 23–88.
- **Evidence:** Live DOM inspection on Home shows 8 `<svg>` icons (4 in the hero social row, 4 in the footer) without `aria-hidden="true"`, unlike `_includes/icon.html` and `_layouts/mvp.html:43`. On `/sims-sketches/`, all 14 tile cover `<svg>`s and `<span class="play">▶</span>` also omit `aria-hidden="true"`, leaking `"▶"` and the `<text>E=mc²</text>` SVG text into the tile link's accessible name.
- **Suggested fix:** Add `aria-hidden="true"` to all 4 `<svg>` elements in `_includes/social.html` and to every decorative cover `<svg>` and `<span class="play">` in `sims-sketches.html`.

### 4. `Sims & Sketches` player ignores `prefers-reduced-motion: reduce` when scrolling and lacks keyboard focus management and `Escape` handling

- **Severity:** Should fix
- **Confidence:** Certain
- **Where:** `assets/site.js` lines 70–91 (specifically line 85 `scrollIntoView({ behavior: 'smooth', block: 'start' })`).
- **Evidence:** Clicking a tile always smooth-scrolls (`behavior: 'smooth'`) even when the user enables `prefers-reduced-motion: reduce` (unlike the hero wave at `site.js:30` and `.tile:hover .cover` at `site.css:169`). Opening the player also leaves keyboard focus on the tile far below, closing leaves focus lost when the player hides, and pressing `Escape` does not close it.
- **Suggested fix:** Check `window.matchMedia('(prefers-reduced-motion: reduce)').matches` so `scrollIntoView` uses `'auto'` when reduced motion is preferred; move focus into `#player-close` (or `#player-title` with `tabindex="-1"`) when opened, return focus to the last clicked tile on close, and allow `Escape` to close the player.

### 5. Keyboard-focusable code blocks (`pre.highlight[tabindex="0"]`) have no custom `:focus-visible` style

- **Severity:** Should fix
- **Confidence:** Certain
- **Where:** `_includes/prose.html` line 2 and `assets/site.css` line 49.
- **Evidence:** `_includes/prose.html:2` adds `tabindex="0"` to `<pre class="highlight">` so keyboard users can scroll long code blocks, but `assets/site.css:49` only defines `a:focus-visible, button:focus-visible`, leaving `<pre>` with browser-default focus outlines that vary across dark/light themes.
- **Suggested fix:** Extend `assets/site.css:49` to `a:focus-visible, button:focus-visible, pre[tabindex]:focus-visible`.

### 6. Templates omit empty-list guards (`apps.size`, `p.features`, `card.note`) and `_layouts/mvp.html:7` ignores `page.intro`

- **Severity:** Should fix
- **Confidence:** Certain
- **Where:** `index.html` lines 23–35, `projects.html` lines 9–25, `_layouts/hub.html` lines 14–23, and `_layouts/mvp.html` line 7.
- **Evidence:** If a group in `project_groups.yml` has 0 matching apps, `index.html` and `projects.html` render an empty heading and empty grid container; if an app omits `features`, `projects.html:19` outputs an empty `<ul class="feats"></ul>`; if a hub card omits `note`, `_layouts/hub.html:19` outputs an empty `<span class="s"></span>`; and `_layouts/mvp.html:7` falls back to `site.description` on every hub/projects/blog/404 page instead of reading `page.intro`.
- **Suggested fix:** Guard each group with `{% if apps.size > 0 %}`, `ul.feats` with `{% if p.features.size > 0 %}`, `span.s` with `{% if card.note %}`, and `hub` sections with `{% if page.hub %}`; add `{%- elsif page.intro -%}` in `_layouts/mvp.html:7`.

### 7. Duplicated dark-mode CSS token block, split `nav.menu a` rule, and minor cleanups

- **Severity:** Idea
- **Confidence:** Certain
- **Where:** `assets/site.css` lines 25–40 (duplicate 14-token dark block, slight indent drift on line 35), lines 72 and 236 (split `nav.menu a`), and lines 223/288 (`--spark` 2.66:1 decorative bar in light mode); `assets/site.js` line 54 (duplicate `matchMedia` call); `_includes/social.html` line 5 (`href="/"` no-JS fallback on Email link); `_config.yml` line 5 (comment omits `mvplot`).
- **Evidence:** All 14 dark-mode tokens are duplicated between `@media (prefers-color-scheme: dark)` and `:root[data-theme="dark"]`; `nav.menu a` is split across lines 72 and 236; `assets/site.js:54` constructs a second `(prefers-color-scheme: dark)` `MediaQueryList` identical to `dmq` at line 4; `_config.yml:5` lists `(physics-lab, science-lab, mvplanner)` without `mvplot`; and `_includes/social.html:5` uses `href="/"` before JS replaces it, which fails silently if JS is off.
- **Suggested fix:** Merge the two `nav.menu a` rules, reuse `dmq` in `site.js` (or dispatch `mvp-theme` from `sync`), add `mvplot` to the `_config.yml:5` comment, keep a short reminder above the dark-mode CSS blocks (or use `light-dark()` if target browsers support it), and optionally note contact alternatives on `href="/"` or leave intentional obfuscation.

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
| 6 | Confirmed / Rejected / Needs Mike | |
| 7 | Confirmed / Rejected / Needs Mike | |
