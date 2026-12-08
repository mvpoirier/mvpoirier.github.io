# Brief 03: Proofread the Website's Public Pages and Blog Posts

**Suggested reviewer:** any · **Effort:** Medium · **Run with:** Neon Medium · Sonnet 5.5 Medium · **Branch:** `review/03-proofread` · **Output:** `docs/review/report-03-proofread.md` · **Version to review:** `master` at 11f6d59

## Goal

Proofread the text people read on the website: spelling, grammar, heading style and facts about the apps that may now be out of date. The site has had a redesign and many app releases since its text was last read as a whole.

## Context

- `AGENTS.md`: rules and which paths the website owns. Only website text is in scope (see the table there).
- Pages: `index.html`, `projects.html`, `sims-sketches.html`, `blog.md`, `404.md`, the hub pages (`physics.html`, `physics_dp.html`, `physics_dp_2016.html`, `physics_dp_2025.html`, `physics_myp.html`, `coding.html`, `coding_dp.html`), `DP-Physics-FE2025-Retrospective.html` and every post in `_posts/`.
- Card and list text lives in `_data/projects.yml`, `_data/project_groups.yml` and `_data/hubs/*.yml`, not in the pages.
- The live apps, to compare their descriptions: https://mvpoirier.github.io/physics-lab/, https://mvpoirier.github.io/science-lab/, https://mvpoirier.github.io/mvplanner/, https://mvpoirier.github.io/espanso-helper/, https://mvpoirier.github.io/mvp-feedback/.

## Tasks

1. Spelling and grammar on every page and post listed above. Canadian or British spelling is fine if consistent within a page; "practice" is used for both noun and verb.
2. **Title Case** for headings, card titles and buttons (Mike's rule). List any that aren't.
3. Check each app's name and description in `_data/projects.yml` against the live app: name, what it does, who it's for. List anything out of date.
4. Flag wording in older posts that is now wrong (dead tools, old syllabus names, "coming soon" items that came or never will). Suggest a short note rather than a rewrite: old posts are kept as written.
5. Flag anything that reads as copied from IB or publisher material, or that names a company or AI model as the site's maker.

## Out of Scope

- Text inside the apps' own folders (`physics-lab/`, `science-lab/`, `mvplanner/`, `mvphysics/`).
- Pages not listed above.
- Any change to the site: give the exact current text and your suggested text in the report.
- Layout and colours (brief 02 covers those).

## Tools Needed

Read access to this repo; a browser to read the live apps (if you can't reach them, compare with each app's own README on GitHub and say so).

## Output

`docs/review/report-03-proofread.md`, following `docs/review/TEMPLATE-report.md`: at the top your model, effort and the date; then one table per file (file and line, current text, suggested text, kind: Spelling / Grammar / Title Case / Out of Date / Other). Keep a separate short list for anything that needs Mike's judgement.

## Done When

- Every file above is listed with its findings or "no findings".
- Every finding gives the file and line and a suggested fix.
- The report is in a pull request on `review/03-proofread` and the queue row says **Done (PR #n)**.
