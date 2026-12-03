# Brief 01: Check the Website and Every App Still Load After This Week's Releases

**Suggested reviewer:** needs a browser · **Effort:** Low · **Run with:** Neon Low · Sonnet 5.5 Low · **Branch:** `review/01-site-check` · **Output:** `docs/review/report-01-site-check.md`

## Goal

Between 28 Nov and 3 Dec 2026 the apps on this site were released many times (MVPhysics Lab up to Beta 2.4.22, MYPoirier Science Lab Beta 1.6). The website itself did not change. Check that the home page and every app still load and link to each other correctly, on desktop and phone.

## Context

- `AGENTS.md` (the table of which project owns which paths) and `README.md` (How It's Built).
- Live pages: https://mvpoirier.github.io/ (home), https://mvpoirier.github.io/physics-lab/, https://mvpoirier.github.io/mvphysics/ (redirect to physics-lab), https://mvpoirier.github.io/science-lab/, https://mvpoirier.github.io/mvplanner/.
- Recent site commits: `git log --oneline -15` (all app releases).

## Tasks

1. Open the home page and each app at 1470 × 956, 1280 × 800 and 390 px. Each must load with no console errors and no broken images.
2. Check every link from the home page to an app, and the apps' links back to https://mvpoirier.github.io/ (MVPhysics Lab footers and credits link there since 2.4.16). Note any 404.
3. Check `/mvphysics/` redirects to `/physics-lab/`.
4. Check the published site does not serve agent docs: `/AGENTS.md`, `/CLAUDE.md`, `/REVIEWER.md`, `/docs/review/QUEUE.md` should all give 404.
5. Check no app page shows Jekyll front matter or site layout around it (apps must be served as is).

## Out of Scope

Testing the apps' own features (each app has its own reviewers); any change to the site.

## Tools Needed

A browser. Read-only access to this repo.

## Output

`docs/review/report-01-site-check.md`: at the top your model, effort and the date and devices you checked; then a table (page, size, result, notes), then findings with a severity (High / Medium / Low) and evidence (a screenshot or the URL).

## Done When

Every page and task has a result or "no findings", and the pull request is open.
