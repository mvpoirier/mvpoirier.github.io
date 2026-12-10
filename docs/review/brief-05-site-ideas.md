# Brief 05: Ideas for the Website

**Suggested reviewer:** any · **Effort:** Medium · **Run with:** Neon Medium · Sonnet 5.5 Medium · **Branch:** `review/05-site-ideas` · **Output:** idea files in `docs/ideas/` plus `docs/review/report-05-site-ideas.md` (a short list pointing to them) · **Version to review:** `master` (live site) at the newest commit

## Goal

Suggest improvements to Mike's website for students and teachers, with a first look at one known gap: the **For Students** group says "Revision sites for my IB DP Physics and MYP Science students.", but MVPlot (a graphing and data analysis app for IB Physics labs and IAs) is now in that group and is not a revision site.

## Context

- `AGENTS.md` and `docs/ideas/README.md` (rules, template and index; the index is empty so far).
- `_data/project_groups.yml` (group titles and notes), `_data/projects.yml` (apps, their `group`, `short`, `who`, `about`), `index.html`, `projects.html`.
- Live pages: https://mvpoirier.github.io/ and /projects/, plus the hub pages and blog.
- Do not look at or mention `/portfolio/` (unlisted on purpose).

## Tasks

1. **For Students blurb:** write 3 options for the group note that fit all three apps (MVPlot, MVPhysics Lab, MYPoirier Science Lab), in plain language, short, Title Case where it is a heading. Or say if the group should be split or renamed, with reasons.
2. **Home and Projects:** note up to 5 ideas that would help a student or teacher find the right app faster (order, labels, card text, a "start here" hint). Keep each small.
3. **Blog and hubs:** note up to 3 ideas to keep them fresh or easier to browse.
4. Put each idea worth deciding on its own in `docs/ideas/YYYY-MM-DD-short-name.md` using the template in `docs/ideas/README.md` (Status **Proposed**), and add it to the index. Small polish points go in the report as severity **Idea**.

## Out of Scope

- Ideas for the apps themselves (they go in each app's own repo).
- Tracking, analytics, accounts or anything that sends student data anywhere.
- Any change to the site or building anything.

## Tools Needed

A browser to see the live pages, or reading the files above.

## Output

Idea files in `docs/ideas/`, and `docs/review/report-05-site-ideas.md` following `docs/review/TEMPLATE-report.md`, listing each idea with a one-line summary and a link to its file.

## Done When

- Every task above is answered ("no findings" counts), or marked as not possible with the reason.
- Every finding has evidence and a severity.
- The report is in a pull request on `review/05-site-ideas` and the queue row says **Done (PR #n)**.
