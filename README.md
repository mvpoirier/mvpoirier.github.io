# Mike Poirier's Website

My website at <https://mvpoirier.github.io/>: physics and coding resources for students and teachers, and the home of my web apps. Built with [Jekyll](https://jekyllrb.com/) on [GitHub Pages](https://pages.github.com/).

## How It's Built
- **One layout** for every page: `_layouts/mvp.html` (header, footer, link previews), with `page.html` (simple pages), `post.html` (blog posts) and `hub.html` (hubs, archives and Projects) on top of it.
- **One stylesheet and one script:** `assets/site.css` and `assets/site.js`.
- **Link cards live in data files**, so adding a link doesn't mean touching HTML:
  - `_data/hubs/*.yml`: the cards on /physics/, /coding/ and the three archives.
  - `_data/projects.yml`: the apps on the home page and /projects/.
- **Shared pieces** in `_includes/`: `icon.html` (line icons by name), `social.html` (GitHub, YouTube, LinkedIn, Email), `page-head.html` and `prose.html`.
- **Blog posts** are Markdown files in `_posts/`. Maths works on a post with `math: true` (MathJax 3).
- **Apps** (`physics-lab/`, `science-lab/`, `mvplanner/`) are released by their own projects. See [AGENTS.md](AGENTS.md).

To preview locally: `bundle install`, then `bundle exec jekyll serve` and open <http://localhost:4000>.

## Licensing
- **MVPhysics Lab** (`physics-lab/`) and **MYPoirier Science Lab** (`science-lab/`): © 2026 Mike Poirier, all rights reserved. Free for students and teachers; no copying, hosting elsewhere, adapting, or commercial or tutoring use without written permission.
- **Everything else** I have written here (pages, posts, resources, code examples): [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/), unless a file says otherwise.
- **Theme:** originally based on [Jekyll Now](https://github.com/barryclark/jekyll-now/) (MIT); the current design is my own.
- Details: see [LICENSE](LICENSE).


## For AI Agents

AI agents read [AGENTS.md](AGENTS.md) first. Reviewers follow [REVIEWER.md](REVIEWER.md) and take work from [docs/review/QUEUE.md](docs/review/QUEUE.md); the builder follows [CLAUDE.md](CLAUDE.md).
