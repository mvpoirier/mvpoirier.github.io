# Brief 06: Code Review of the Site's Templates, CSS and Theme Script

**Suggested reviewer:** any · **Effort:** High · **Run with:** Neon High · Opus 5.5 Medium · **Branch:** `review/06-code-review` · **Output:** `docs/review/report-06-code-review.md` · **Version to review:** `master` at the newest commit

## Goal

Review the code behind the site for bugs, accessibility problems and leftover unused code, now that the dark mode toggle, app groups and data-driven cards are in. A mistake in a shared layout can break every page and every app link, so this is the main safety check.

## Context

- `AGENTS.md` (the shared-file rules matter here) and `README.md` (How It's Built).
- `_layouts/` (`mvp.html`, `hub.html`, `page.html`, `post.html`), `_includes/` (`icon.html`, `page-head.html`, `prose.html`, `social.html`).
- `assets/site.css` and `assets/site.js`: colours for both themes, the toggle, local storage key `mvp-theme`.
- `_data/projects.yml`, `_data/project_groups.yml`, `_data/hubs/*.yml`; `_config.yml` (excludes, plugins).
- An earlier quality pass (Dec 2026) removed old Jekyll Now files; check nothing similar is left.

## Tasks

1. **Theme script:** check the inline script in `<head>` and `assets/site.js` for bugs: no flash of the wrong theme, safe when local storage is blocked (private mode), and correct when the device setting changes while the page is open.
2. **Templates:** check the layouts and includes for invalid HTML, missing or duplicated ids, wrong heading levels, empty groups or cards when a data field is missing, and links built wrongly (for example a missing leading slash).
3. **Accessibility:** buttons and links have names, focus styles exist in both themes, `aria-` attributes match the state, reduced-motion is respected.
4. **CSS:** list unused or duplicated rules and colour tokens, and any text and background pairs that look too low in contrast (give the values).
5. **Config:** check `_config.yml` still keeps agent docs out of the site and that Jekyll leaves the app folders alone (no front matter in them, no files starting with `_` or `.`).
6. **Data:** check every app in `projects.yml` has all fields its templates use, and that the icon files exist.

## Out of Scope

- Changing any file: describe each fix (file, line, what goes wrong, a suggested fix).
- Anything inside `physics-lab/`, `science-lab/`, `mvplanner/` or `mvplot/`.
- Visual review of the live pages (briefs 02 and 04).

## Tools Needed

Read access to this repo. Optionally a local build (`bundle install`, then `LANG=C.UTF-8 bundle exec jekyll build`) and a validator.

## Output

`docs/review/report-06-code-review.md`, following `docs/review/TEMPLATE-report.md`: at the top your model, effort, date and commit; findings with a severity (**Must fix**, **Should fix**, **Idea**), file and line, and a suggested fix.

## Done When

- Every task above is answered ("no findings" counts), or marked as not possible with the reason.
- Every finding has evidence and a severity.
- The report is in a pull request on `review/06-code-review` and the queue row says **Done (PR #n)**.
