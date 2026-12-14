# Report 04: Check Links and Page Metadata

- **Brief:** [brief-04-links-metadata.md](brief-04-links-metadata.md)
- **Model:** Gemini (Antigravity) · **Effort:** Medium · **Date:** 2026-12-14
- **Version reviewed:** Live site `https://mvpoirier.github.io/` (`master` at `4391acd`)

## What I Checked

- **Live site crawl (Playwright headless Chrome, `1280 × 800`):**
  - All 9 public root and hub pages: `/`, `/projects/`, `/sims-sketches/`, `/physics/`, `/physics_dp/`, `/physics_myp/`, `/coding/`, `/coding_dp/`, and `/blog/`.
  - All 14 published blog posts linked from `/blog/` (confirmed `_posts/2021-09-06-Simple-Crypto-in-Java.md` is unpublished with `published: false`).
  - The 4 redirect pages: `/physics_dp_2016/`, `/physics_dp_2025/`, `/mvphysics/`, and `/DP-Physics-FE2025-Retrospective/`.
  - `/404.html` (via `/nonexistent-check-404/`), `/feed.xml`, and `/sitemap.xml`.
- **Internal links, images, and metadata:** Verified all 49 unique internal URLs (including `/mvplot/`, `/physics-lab/`, `/science-lab/`, `/mvplanner/`, `/espanso-helper/`, `/mvp-feedback/`, all 14 `/Javascript/...` sketch embeds/links, and all 6 app icons including `/images/icons/mvplot.svg`), all 11 `github.com` links, all `<img>` elements and `alt` attributes, `<title>`, meta descriptions, Open Graph tags, canonical links, heading order, and duplicate IDs.
- **Source scan:** Checked `_data/hubs/*.yml`, `_data/*.yml`, `_posts/*.md`, root `.html`/`.md` pages, `media/compsci_bookmarks.html`, and `media/physics_bookmarks.html` for plain `http://` links, GitHack links, and relative links.

## Could Not Check

- **Live HTTP status of non-GitHub external links** (YouTube, Google Drive, Quizlet, PhET, `surendranath.org`, `thinkib.net`, `ib.compscihub.net`, `covid-19archive.org`, etc.): this VM's sandboxed network only resolves GitHub and GitHub Pages hosts (`getaddrinfo EAI_AGAIN` on other external domains). All external links were audited in source for scheme (`http://` vs `https://`), GitHack URLs, and syntax instead.

## Summary of Passed Checks

- **Internal links:** 49 unique internal links across pages, posts, and embeds — 0 broken links (HTTP 404/5xx). All 6 app cards (including MVPlot and `/images/icons/mvplot.svg`) and all 14 `/Javascript/...` sims/sketches load cleanly (HTTP 200).
- **Heading order & IDs:** Every public page and published post has exactly one `<h1>` and zero skipped heading levels or duplicate `id` attributes.
- **Feed & Sitemap:** `/feed.xml` returns HTTP 200 (`application/xml`, 10 entries); `/sitemap.xml` returns HTTP 200 (27 URLs).
- **Open Graph & Icons:** `/images/mvpoirier.jpg`, `/images/favicon.svg`, `/images/favicon.png`, and `/images/404.jpg` all return HTTP 200. All decorative app card icons intentionally use `alt=""` and content photos carry descriptive `alt` text.
- **404 Page:** Returns HTTP 404 with `Page Not Found · Mike Poirier`, `<h1>Page Not Found</h1>`, `/images/404.jpg`, and working links home.

## Link Problems

| Page | Link | Problem | Suggested Fix |
|---|---|---|---|
| `_posts/2020-04-12-Flappy-Bird-Week-1.md` (line 11) | `https://github.com/mvpoirier/Javascript/tree/master/p5-js-template` | Returns HTTP 404 (the folder was renamed to `TEMPLATE`) | Update the link to `https://github.com/mvpoirier/Javascript/tree/master/TEMPLATE` |
| `_posts/2019-05-15-Hello-World.md` (line 15) | `http://github.com/mvpoirier/` | Uses plain `http://` (returned HTTP 403 over HTTP) | Change to `https://github.com/mvpoirier/` |
| `_data/hubs/physics.yml` (line 42) | `http://www.surendranath.org/` | Uses plain `http://` instead of `https://` | Test `https://www.surendranath.org/` in a browser and upgrade if supported |
| `_data/hubs/physics.yml` (line 58) | `http://www.thinkib.net/physics` | Uses plain `http://` instead of `https://` | Change to `https://www.thinkib.net/physics` |
| `_data/hubs/coding.yml` (line 42) | `http://ib.compscihub.net/` | Uses plain `http://` instead of `https://` | Test `https://ib.compscihub.net/` in a browser and upgrade if supported |
| `_posts/2020-10-25-Sooty-Detector-with-ML5.md` | `http://densepose.org/` | Uses plain `http://` instead of `https://` | Test `https://densepose.org/` in a browser and upgrade if supported |
| `_posts/2024-03-28-Gearing-Up-For-The-DP-Physics-FE2025-IA.md` (line 37) | `/physics_dp_2025` | Missing trailing slash and points to an old redirect page (double redirect `/physics_dp_2025` → `/physics_dp_2025/` → `/physics_dp/`) | Point directly to `/physics_dp/` |
| `media/compsci_bookmarks.html` (lines 748–752) | `https://raw.githack.com/` & icon `rawcdn.githack.com/.../sushi.png` | GitHack bookmark entry in the April 2020 bookmarks export (not a student project link; all student sketch embeds already use `mvpoirier.github.io/Javascript/...`) | Keep as an April 2020 bookmark archive or remove that entry; note that `media/compsci_bookmarks.html` and `media/physics_bookmarks.html` also contain ~303 legacy `http://` links from 2020 |

*(Note: `_posts/2021-09-06-Simple-Crypto-in-Java.md` also has 3 `http://www.jasypt.org/...` links, though that post is `published: false`.)*

## Findings

### 1. Hub, Projects, Sims & Sketches, Blog, and 404 pages ignore `page.intro` and all share the same generic `site.description`

- **Severity:** Should fix
- **Confidence:** Certain
- **Where:** `_layouts/mvp.html` line 7 (affecting `/projects/`, `/sims-sketches/`, `/physics/`, `/physics_dp/`, `/physics_myp/`, `/coding/`, `/coding_dp/`, `/blog/`, `/404.html`).
- **Evidence:** All 9 pages set `intro:` in their front matter rather than `description:`. `_layouts/mvp.html:7` only checks `page.description`, `page.excerpt`, and then falls back to `site.description`, so all 9 pages output the identical 78-character fallback `"Physics and science teacher. Web apps and resources for students and teachers."` in both `<meta name="description">` and `og:description`.
- **Suggested fix:** Add an `elsif page.intro` branch in `_layouts/mvp.html:7` (`{%- elsif page.intro -%}{%- assign desc = page.intro | strip_html | normalize_whitespace | truncate: 160 -%}`).

### 2. Dead GitHub link (HTTP 404) in Flappy Bird Week 1 post

- **Severity:** Should fix
- **Confidence:** Certain
- **Where:** `_posts/2020-04-12-Flappy-Bird-Week-1.md` line 11.
- **Evidence:** `https://github.com/mvpoirier/Javascript/tree/master/p5-js-template` returns HTTP 404 even though the adjacent note already mentions the folder was renamed to `TEMPLATE`.
- **Suggested fix:** Change the link URL to `https://github.com/mvpoirier/Javascript/tree/master/TEMPLATE`.

### 3. Plain `http://` external links on active hubs and published posts

- **Severity:** Should fix
- **Confidence:** Certain
- **Where:** `_data/hubs/physics.yml` lines 42 and 58; `_data/hubs/coding.yml` line 42; `_posts/2019-05-15-Hello-World.md` line 15; `_posts/2020-10-25-Sooty-Detector-with-ML5.md`.
- **Evidence:** Five active links on public pages/posts use `http://` (`http://github.com/mvpoirier/` returned HTTP 403 over plain HTTP when checked directly).
- **Suggested fix:** Change `http://github.com/mvpoirier/` and `http://www.thinkib.net/physics` to `https://`, and upgrade the remaining three (`surendranath.org`, `ib.compscihub.net`, `densepose.org`) to `https://` if each site serves HTTPS.

### 4. Double-redirect internal link in FE2025 IA post and relative canonical URLs on redirect pages

- **Severity:** Should fix
- **Confidence:** Certain
- **Where:** `_posts/2024-03-28-Gearing-Up-For-The-DP-Physics-FE2025-IA.md` line 37; `physics_dp_2016.html` line 8; `physics_dp_2025.html` line 8; `DP-Physics-FE2025-Retrospective.html` line 8.
- **Evidence:** Line 37 of the IA post links to `/physics_dp_2025` (no trailing slash), causing `/physics_dp_2025` → `/physics_dp_2025/` → meta-refresh to `/physics_dp/`. Also, the three redirect pages use relative `<link rel="canonical" href="/physics_dp/">` (and `/blog/`) instead of absolute `https://mvpoirier.github.io/...` URLs.
- **Suggested fix:** Link directly to `/physics_dp/` in the IA post, and use full `https://mvpoirier.github.io/...` URLs in `<link rel="canonical">` on the redirect pages.

### 5. Blog (`/blog/`) is orphaned — not linked from the header, footer, Home, or any hub

- **Severity:** Should fix
- **Confidence:** Certain
- **Where:** `_layouts/mvp.html` lines 38–42 (top menu) and 53–55 (footer nav); `index.html`.
- **Evidence:** There is no link to `/blog/` in the top navigation bar (`Projects`, `Physics`, `Coding`), the footer (`Home`, `Projects`, `Physics`, `Coding`), Home, or any hub page. Visitors can only find the 14 blog posts by typing `/blog/` directly or following the feed link.
- **Suggested fix:** Add a `Blog` link in the footer navigation (or header navigation) in `_layouts/mvp.html`.

### 6. `404.md` Projects bullet omits MVPlot

- **Severity:** Idea
- **Confidence:** Certain
- **Where:** `404.md` line 14.
- **Evidence:** The 404 page's `Projects` list mentions MVPhysics Lab, MYPoirier Science Lab, and MVPlanner, omitting the new MVPlot app.
- **Suggested fix:** Add `[MVPlot](/mvplot/)` to the list on `404.md:14`.

### 7. Seven embedded Google Drive iframes share generic `title="Google Drive file"`, and Quarantine Reflections hotlinks an external image

- **Severity:** Idea
- **Confidence:** Certain
- **Where:** `_posts/2024-03-28-Gearing-Up-For-The-DP-Physics-FE2025-IA.md` lines 9, 13, 17, 21, 25, 29, and 40; `_posts/2021-06-30-Quarantine-Reflections.md` line 11.
- **Evidence:** All 7 embedded PDFs/docs in the FE2025 IA post share the identical accessible frame title `"Google Drive file"`, making screen-reader frame navigation ambiguous. In the 2021 Quarantine post, the meme `<img src="https://covid-19archive.org/...">` is hotlinked from an external domain (not checkable in this sandbox).
- **Suggested fix:** Give each `<iframe>` a descriptive `title` matching its section heading (for example `"DP Physics IA Assessment Rubric"`), and verify in a regular browser that the `covid-19archive.org` image still loads.

## Questions for the Builder

- Does `media/compsci_bookmarks.html` need any cleanup for its April 2020 `raw.githack.com` bookmark and legacy `http://` links, or should both `media/*_bookmarks.html` files stay untouched as 2020 archives?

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
