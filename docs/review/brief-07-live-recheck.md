# Brief 07: Live Re-Check of Fix Groups D, E and the Accepted Ideas

**Suggested reviewer:** needs a browser · **Effort:** Medium · **Run with:** Neon Medium · Sonnet 5.5 Medium · **Branch:** `review/07-live-recheck` · **Output:** `docs/review/report-07-live-recheck.md` · **Version to review:** live site, `master` at or after commit `5fbe44f`

## Goal

The builder could not build Jekyll in its cloud session, so three releases went live without a local build. Check that they work on the live site in both themes and at laptop and phone widths.

## Context

- `docs/review/check-04-06.md`: what was fixed and why.
- PR #48 (group D): page and post titles escaped; darker dark-mode Skills tile; `aria-hidden` on decorative SVGs; Sims & Sketches player respects reduced motion, moves focus to Close, closes on Escape and returns focus to the tile; focus ring on code blocks.
- PR #49 (group E): hub, Projects, Blog and 404 pages use their intro as the meta and Open Graph description; footer Blog link; fixed Flappy Bird p5 template link; https GitHub link in Hello World; IA post links straight to `/physics_dp/`; absolute canonical URLs on three redirect pages; MVPlot on the 404 page.
- PR #54 (ideas): new For Students blurb; small course tag on each Home card; "Jump to" row on `/projects/`; hub cards show → for on-site links and ↗ for external links.
- Live site: https://mvpoirier.github.io/ . Do not review `/portfolio/` (unlisted on purpose) or app folders.

## Tasks

1. **Titles:** open the Flappy Bird Week 1 post and the YouTube Tutorials post (titles with `>` and `&`). Check the tab title, h1 and `/blog/` list show them correctly, with no stray `&amp;`.
2. **Meta:** view source on `/projects/`, `/physics/`, `/blog/` and `/404.html`: the description and `og:description` are each page's own intro, not the site default.
3. **Footer and links:** Blog appears in the footer of every page type and opens `/blog/`. Check the fixed links in the three posts, the three redirects and the 404 list.
4. **Sims & Sketches:** open a tile with the keyboard, check focus lands on Close, Escape closes it, focus returns to the tile; repeat with reduced motion on (no smooth scroll). Check the Skills tiles in dark mode and the screen-reader name of a tile (no "▶" or SVG text).
5. **Home and Projects:** course tags read well and don't crowd the cards at 1280, 1024 and 390 px, in both themes; the "Jump to" links scroll to the right sections.
6. **Hub cards:** arrows show on `/physics/`, `/coding/`, `/physics_dp/`, `/physics_myp/`, `/coding_dp/`, are correct (→ on-site, ↗ external) and don't wrap or overlap long card text at 390 px.
7. **Focus ring:** tab into a long code block on a post and check the outline is visible in both themes.

## Out of Scope

- Anything in `physics-lab/`, `science-lab/`, `mvplanner/`, `mvplot/`; blog topic pills and archive notes (not built yet).

## Tools Needed

A browser at several widths with dark mode and reduced-motion emulation, and view-source. If a tool is missing, do the rest and say so in the report.

## Output

The file named above, following `docs/review/TEMPLATE-report.md`. Screenshots, if any, in `docs/review/shots/07/`.

## Done When

- Every task above is answered ("no findings" counts), or marked as not possible with the reason.
- Every finding has evidence and a severity.
- The report is in a pull request on `review/07-live-recheck` and the queue row says **Done (PR #n)**.
