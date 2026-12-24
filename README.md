# Mike Poirier

My website at <https://mvpoirier.github.io/>: physics and coding resources for students and teachers, and the home of my web apps.

## What's Here
- **Home:** a short intro, my current projects and links to everything else.
- **Projects** (`/projects/`): my apps and tools, each released from its own repo:
  - [MVPhysics Lab](https://mvpoirier.github.io/physics-lab/): IB DP Physics revision.
  - [MVPlot](https://mvpoirier.github.io/mvplot/): graphs and data analysis for IB Physics labs and IAs.
  - [MYPoirier Science Lab](https://mvpoirier.github.io/science-lab/): MYP Science Criterion A revision.
  - [MVPlanner](https://mvpoirier.github.io/mvplanner/): a timetable and lesson planner for teachers.
  - [Espanso Helper](https://mvpoirier.github.io/espanso-helper/): organise and edit Espanso comment banks.
  - [MVP Feedback](https://mvpoirier.github.io/mvp-feedback/): a Chrome side panel with a comment bank and IB rubrics.
  - Sims & Sketches: a gallery of my JavaScript physics sims and sketches.
- **Physics** and **Coding** hubs, with archives for DP Physics, MYP Physics and DP Computer Science.
- **Blog** (`/blog/`): occasional posts on teaching, physics and coding.

## How It's Built
Plain HTML, CSS and a little JavaScript with my own design (no theme), put together by [Jekyll](https://jekyllrb.com/) on [GitHub Pages](https://pages.github.com/). Jekyll does the behind-the-scenes work: one shared layout, link cards from data files, the blog, the sitemap and the feed.

- **One layout** for every page: `_layouts/mvp.html` (header, footer, link previews), with `page.html` (simple pages), `post.html` (blog posts) and `hub.html` (hubs, archives and Projects) on top of it.
- **One stylesheet and one script:** `assets/site.css` and `assets/site.js`. The fonts are served from `assets/fonts/`, not from Google.
- **Link cards live in data files**, so adding a link doesn't mean touching HTML:
  - `_data/hubs/*.yml`: the cards on /physics/, /coding/ and the three archives.
  - `_data/projects.yml`: the apps on the home page and /projects/.
- **Shared pieces** in `_includes/`: `icon.html` (line icons by name), `social.html` (GitHub, YouTube, LinkedIn, Email), `page-head.html` and `prose.html`.
- **Blog posts** are Markdown files in `_posts/`. Maths works on a post with `math: true` (MathJax 3).
- **Apps** (`physics-lab/`, `science-lab/`, `mvplanner/`, `mvplot/`) are built elsewhere and only copied here; Jekyll leaves them untouched. See [AGENTS.md](AGENTS.md).

To preview locally: `bundle install`, then `bundle exec jekyll serve` and open <http://localhost:4000>.

## Licensing
- **MVPhysics Lab** (`physics-lab/`) and **MYPoirier Science Lab** (`science-lab/`): © 2026 Mike Poirier, all rights reserved. Free for students and teachers; no copying, hosting elsewhere, adapting, or commercial or tutoring use without written permission.
- **Everything else** I have written here (pages, posts, resources, code examples): [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/), unless a file says otherwise.
- **Design:** my own. The site first started from the [Jekyll Now](https://github.com/barryclark/jekyll-now/) theme (MIT), which has since been replaced.
- Details: see [LICENSE](LICENSE).

## For AI Agents

AI agents read [AGENTS.md](AGENTS.md) first. Reviewers follow [REVIEWER.md](REVIEWER.md) and take work from [docs/review/QUEUE.md](docs/review/QUEUE.md); the builder follows [CLAUDE.md](CLAUDE.md).
