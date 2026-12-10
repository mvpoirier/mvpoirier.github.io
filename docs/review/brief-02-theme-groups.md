# Brief 02: Check the Dark Mode Toggle and the For Students / For Teachers Groups

**Suggested reviewer:** needs a browser · **Effort:** Medium · **Run with:** Neon Medium · Sonnet 5.5 Medium · **Branch:** `review/02-theme-groups` · **Output:** `docs/review/report-02-theme-groups.md` · **Version to review:** `master` at 11f6d59 (live site)

## Goal

On 4 Dec 2026 the site got a dark mode toggle (top right of every page) and the apps were split into **For Students** and **For Teachers** groups on Home and Projects, with an **Other** section on Projects. Nobody has reviewed these yet. Find anything that looks wrong, is hard to use, or is hard to read in either theme.

## Context

- `AGENTS.md` (rules and which paths the website owns) and `README.md` (How It's Built).
- `_layouts/mvp.html`: the toggle button and the small script in `<head>` that applies a saved theme before the page draws.
- `assets/site.js`: the toggle (saves `mvp-theme` in local storage; with nothing saved, the site follows the device's light or dark setting).
- `assets/site.css`: colours for both themes.
- `_data/projects.yml` and `_data/project_groups.yml`: the apps and their groups; `index.html` and `projects.html` show them.
- Live pages: https://mvpoirier.github.io/ and https://mvpoirier.github.io/projects/, plus the hub pages (Physics, Coding and their sub-pages), the blog, a few posts and the 404 page.

## Tasks

1. **Toggle:** on Home, Projects, a hub page, the blog, one post and the 404 page, at 1470 × 956, 1280 × 800 and 390 px, press the toggle. Check it switches cleanly, the icon and `aria-pressed` / label match the theme, and nothing is left in the old colours (images, code blocks, maths, embedded frames, cards, footer).
2. **Remembering:** the choice should survive a reload and moving to another page, with no flash of the wrong theme while loading. With nothing saved (clear local storage), the site should follow the device setting; try both device settings.
3. **Keyboard and screen readers:** reach the toggle with Tab, press it with Enter and Space, and check the focus ring is visible in both themes. Note what a screen reader would announce (from the button's name and state).
4. **Contrast:** check text, links, buttons and card text meet WCAG AA contrast in both themes (a browser contrast checker or dev tools is fine). List any that fail, with the colours.
5. **Groups:** on Home and Projects, check the For Students apps (MVPlot, MVPhysics Lab, MYPoirier Science Lab; MVPlot was added on 10 Dec 2026), the For Teachers apps (MVPlanner, Espanso Helper, MVP Feedback) and the Other section (Sims & Sketches) show correctly at all three sizes, with working links, matching icons and a sensible reading order (headings in order, no empty groups).
6. Check the browser console on each page for errors.

## Out of Scope

- The apps themselves (each app has its own reviewers).
- Any change to the site: describe the fix in the report instead.
- Redesign ideas beyond a short note: put a bigger one in `docs/ideas/`.

## Tools Needed

A browser with dev tools (or headless Chromium with screenshots). Read-only access to this repo. If the live site can't be reached, serve a local build (`bundle install`, then `LANG=C.UTF-8 bundle exec jekyll serve`) and say so in the report.

## Output

`docs/review/report-02-theme-groups.md`, following `docs/review/TEMPLATE-report.md`: at the top your model, effort, the date and how you viewed the site (live or local); then a table (page, size, theme, result), then findings with a severity and evidence (a screenshot, the URL, or file and line). Screenshots in `docs/review/shots/02/`.

## Done When

- Every task above is answered ("no findings" counts), or marked as not possible with the reason.
- Every finding has evidence and a severity.
- The report is in a pull request on `review/02-theme-groups` and the queue row says **Done (PR #n)**.
