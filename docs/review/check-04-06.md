# Builder Check: Reports 04, 05 and 06

Checked 2026-12-14 against `master` (done by Claude Sonnet 5.5; Gemini wrote all three). The three PRs (#44, #45, #46) changed only `docs/review/` and `docs/ideas/` files.

## Report 04: Links and Metadata

| # | Verdict | Reason |
|---|---|---|
| 1 | Confirmed | `_layouts/mvp.html:7` ignores `page.intro`, so hub, Projects, Blog and 404 pages share one description. Add an `elsif page.intro` branch. Same as report 06 finding 6. |
| 2 | Confirmed | The `p5-js-template` link in the Flappy Bird post is dead; `TEMPLATE` exists in the Javascript repo. |
| 3 | Confirmed, partly | Upgrade `http://github.com/mvpoirier/` now. The other four `http://` links (surendranath.org, thinkib.net, compscihub.net, densepose.org) can't be tested from here: **Needs Mike** (or leave). |
| 4 | Confirmed | `/physics_dp_2025` double redirect in the IA post; the redirect pages use relative canonical URLs. Small. |
| 5 | Needs Mike | `/blog/` is not linked from the header, footer, Home or hubs (checked). It may be deliberate for a "rarely updated" blog. Also idea 4 in report 05. |
| 6 | Confirmed (Idea) | `404.md:14` lists three apps and omits MVPlot (and Espanso Helper, MVP Feedback). Easy. |
| 7 | Confirmed (Idea) | Seven iframes share one title; the hotlinked meme image needs a check in a browser. Low priority. |
| Q | Answered | Leave `media/*_bookmarks.html` untouched as 2020 archives. |

## Report 05: Ideas

Blurb: `project_groups.yml:5` already covers MVPlot (fixed in #37). Option 1 is a mild improvement, optional. Findings 1 and 2 are polish; finding 2 is Rejected (the order already groups DP apps and Home cards already carry the course in `short`). See each idea file's "Claude's check".

## Report 06: Code Review

| # | Verdict | Reason |
|---|---|---|
| 1 | Confirmed, downgraded to Should fix | `mvp.html:6`, `post.html:8`, `blog.md`, `page-head.html:6` don't escape titles. Browsers render `>` and a bare `&` fine, but a `<` would break the page. One-word fix (`\| escape`). |
| 2 | Confirmed | Dark `--g-skill` #178a73 gives 4.27:1 with white (computed); #127662 gives 5.54:1. Drop `opacity: .9` on `.cover .code`. Accessibility, Should fix. |
| 3 | Confirmed | `_includes/social.html` has no `aria-hidden`; tile SVGs and the play glyph on `/sims-sketches/` leak into link names. |
| 4 | Confirmed | `site.js:85` always smooth-scrolls; no focus move and no Escape. Small JS change. |
| 5 | Confirmed | `pre[tabindex]` has no focus style (`site.css:49`). One selector. |
| 6 | Rejected as a fix | Empty-list guards cover cases no page triggers today. The `page.intro` part is report 04 finding 1. |
| 7 | Confirmed (Idea) | Cleanups: merge `nav.menu a`, reuse `dmq`, add `mvplot` to the `_config.yml` comment (shared file: needs Mike's OK, comment only). Low value, bundle with group A or skip. |

## Fix Groups

- **D Accessibility and structure:** escape titles, Skills tile contrast, `aria-hidden` on decorative SVGs, player motion/focus/Escape, pre focus style.
- **E Links and metadata:** `page.intro` descriptions, Flappy Bird link, `http` to `https` (GitHub), IA post link, canonical URLs, MVPlot on the 404 page.
- **F Ideas Mike accepts** (blurb, quick jump, blog link, arrows), after his decisions.
