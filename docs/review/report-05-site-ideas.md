# Report 05: Ideas for the Website

- **Brief:** [brief-05-site-ideas.md](brief-05-site-ideas.md)
- **Model:** Gemini (Antigravity) · **Effort:** Medium · **Date:** 2026-12-14
- **Version reviewed:** `master` at `4391acd`

## What I Checked

- `_data/project_groups.yml`, `_data/projects.yml`, `index.html`, `projects.html`, `sims-sketches.html`, `blog.md`, `_layouts/mvp.html`, `_layouts/hub.html`, `_data/hubs/*.yml`, `docs/ideas/README.md`, and `docs/review/report-03-proofread.md` (to avoid duplicating suggestions already raised in Review 03).
- Viewed the live pages at https://mvpoirier.github.io/ (`/`, `/projects/`, `/sims-sketches/`, `/physics/`, `/coding/`, `/blog/`).

## Could Not Check

Nothing.

## Task 1: For Students Blurb

*(Note: commit `a2106e8` already updated `_data/project_groups.yml:5` from `"Revision sites..."` to `"Revision and graphing apps for my IB DP Physics and MYP Science students."`, which works well. Since MVPhysics Lab also includes simulations and games and MVPlot covers lab data analysis broadly, here are three even sharper options.)*

1. **(Recommended):** `"Practice, simulations and lab graphing apps for IB DP Physics and MYP Science."`
2. `"Free study and lab tools for IB DP Physics and MYP Science students."`
3. `"Interactive revision and data-analysis apps for DP Physics and MYP Science."`

**Keep one group or split?** **Keep all three in For Students.** Splitting 3 apps into Revision vs Lab Tools would leave an awkward 1-card group and break the balanced 3-column desktop grid (`.projects.three`) on Home.

## Proposed Ideas (`docs/ideas/`)

1. **[Tighten the For Students Group Blurb](../ideas/2026-12-14-students-group-blurb.md)** — Refines the group subtitle with 3 options that cover revision, simulations, and lab graphing while keeping all 3 student apps together.
2. **[Show Course Labels on Home Project Cards](../ideas/2026-12-14-home-course-labels.md)** — Adds a 2–3 word course/task label (`DP Physics`, `DP Labs & IA`, `MYP Science`, etc.) to Home cards so students and teachers spot the right app faster.
3. **[Add Quick-Jump Links on the Projects Page](../ideas/2026-12-14-projects-quick-jump.md)** — Adds `For Students · For Teachers · Sims & Sketches` jump links under the `/projects/` intro so teachers don't have to scroll past student cards on narrow screens.
4. **[Link the Blog in the Footer and Group Posts by Topic](../ideas/2026-12-14-blog-discoverability-topics.md)** — Adds `Blog` to the footer nav so `/blog/` is discoverable, and adds lightweight topic labels (`DP Physics`, `Coding`, `Teaching`) to scan the 14 posts quickly.
5. **[Show Internal vs External Arrows on Hub Cards and Note Archive Dates](../ideas/2026-12-14-hub-link-arrows-and-freshness.md)** — Matches Home's `→` (on-site) vs `↗` (external/Drive) arrow convention on hub cards and adds current/archive status notes on Drive archive pages.

## Findings (Small Polish Points)

### 1. Add a one-line "Practice vs Graphing" hint in `/physics/` under My Resources

- **Severity:** Idea
- **Confidence:** Certain
- **Where:** `physics.html` / `_data/hubs/physics.yml` lines 20–27.
- **Evidence:** On `/physics/`, `MVPhysics Lab` (`"Revision for DP Physics"`) and `MVPlot` (`"Graphs and data analysis for IB labs"`) sit next to each other with short 4–6 word notes, and the `Sims & Sketches` card sits right above them. Adding `"Interactive DP simulations"` vs `"Past Paper 1A/1B/2 practice"` and `"IA/lab graphs & uncertainties"` helps students pick the right link on first visit.
- **Suggested fix:** Expand the two `note:` strings by 2–3 words in `_data/hubs/physics.yml:21,25`.

### 2. Order For Students cards on Home and `/projects/` by workflow or age

- **Severity:** Idea
- **Confidence:** Worth a look
- **Where:** `_data/projects.yml` lines 4–45.
- **Evidence:** Putting `MVPhysics Lab` and `MVPlot` side by side (both IB DP Physics) followed by `MYPoirier Science Lab` (MYP) already groups DP tools neatly on `/projects/` (row 1: DP Physics + MVPlot; row 2: MYP Science). On phones, however, a Year 9–11 student scrolls past two DP cards first, so adding a `"Start here for MYP"` / `"Start here for DP"` label (see Idea 2) solves this without reordering.
- **Suggested fix:** Keep the current `_data/projects.yml` order and add the short course labels from Idea 2.

## Questions for the Builder

None.

## Builder's Check (Filled In by the Builder)

| # | Verdict | Reason |
|---|---|---|
| 1 | Confirmed / Rejected / Needs Mike | |
| 2 | Confirmed / Rejected / Needs Mike | |
