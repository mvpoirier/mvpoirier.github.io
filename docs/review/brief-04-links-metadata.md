# Brief 04: Check Links and Page Metadata

**Suggested reviewer:** needs a browser · **Effort:** Medium · **Run with:** Neon Medium · Sonnet 5.5 Medium · **Branch:** `review/04-links-metadata` · **Output:** `docs/review/report-04-links-metadata.md` · **Version to review:** `master` (live site) at the newest commit

## Goal

Find broken or misleading links, missing alt text and metadata problems across the whole public site, including the new MVPlot card and pages. Nobody has checked every link since the redesign.

## Context

- `AGENTS.md` (rules, which paths the website owns) and `README.md` (How It's Built).
- `_data/projects.yml`, `_data/hubs/*.yml`, `_layouts/`, `_includes/`: where cards and links come from.
- `_posts/` (15 blog posts) and the root pages (`index.html`, `projects.html`, `physics*.html`, `coding*.html`, `sims-sketches.html`, `404.md`).
- `media/compsci_bookmarks.html` still contains GitHack links; students should use the GitHub Pages address (`mvpoirier.github.io/...`).
- Live site: https://mvpoirier.github.io/ . Do not review or mention `/portfolio/`: it is unlisted on purpose.

## Tasks

1. **Internal links:** follow every internal link on every public page and post (including the cards on Home and Projects, the MVPlot card and its icon). List any that 404, redirect oddly or open the wrong page.
2. **External links:** check every external link in pages and posts. List dead links, links without `https://`, and any that point to GitHack instead of the GitHub Pages address.
3. **Images:** every image loads and has useful `alt` text (decorative ones may have empty alt). List any missing or unhelpful.
4. **Page metadata:** each page has a sensible `<title>`, description and share image (Open Graph) if the layout provides them; headings go in order (one h1, no skipped levels); the feed link works.
5. **404 page:** open a made-up address and check it shows the site's 404 page with a way home.
6. **Apps are not touched:** do not review inside `physics-lab/`, `science-lab/`, `mvplanner/` or `mvplot/`; only check the links that point to them.

## Out of Scope

- The apps' own content and links (each app has its own reviewers).
- Spelling and wording (brief 03) and dark mode (brief 02).
- Any change to the site: describe the fix instead.

## Tools Needed

A browser, or a link checker run against the live site. Read-only access to this repo. If the live site can't be reached, serve a local build (`bundle install`, then `LANG=C.UTF-8 bundle exec jekyll serve`) and say so in the report.

## Output

`docs/review/report-04-links-metadata.md`, following `docs/review/TEMPLATE-report.md`: at the top your model, effort, date and how you viewed the site; a table of every link problem (page, link, problem, suggested fix); then other findings with a severity and evidence.

## Done When

- Every task above is answered ("no findings" counts), or marked as not possible with the reason.
- Every finding has evidence and a severity.
- The report is in a pull request on `review/04-links-metadata` and the queue row says **Done (PR #n)**.
