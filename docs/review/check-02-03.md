# Builder Check: Reports 02 and 03

Checked 2026-12-14 against `master` (done by Claude Sonnet 5.5, Gemini wrote both reports). Both PRs changed only `docs/review/` files.

## Report 02: Dark Mode Toggle and Groups

| # | Verdict | Reason |
|---|---|---|
| 1 | Confirmed | `projects.html:17` uses `<h2>` for app names under `<h2>` group headings; `.pcard h2` at `site.css:187`. Change both to h3. |
| 2 | Confirmed | `site.css:79-80` swaps the icon on `:root[data-dark]`, which only `site.js:8` sets after load. The head script sets `data-theme` only. Minor flash. |
| 3 | Confirmed | `site.css:49` (focus outline) and `:256` (folder badge) use `--spark` (#d98f0b, about 2.5:1 in light). `--spark-ink` fixes it. Accessibility, so Should fix. |
| 4 | Confirmed (Idea) | `project_groups.yml:5` omits MVPlot. Same as report 03 wording suggestion. |
| 5 | Rejected as a fix | White iframe backgrounds are deliberate for light-only embeds. Optional `color-scheme: light` is a polish idea. |

## Report 03: Proofread

Confirmed (spot-checked in source): `projects.html:6` intro ("a few need installing" is out of date, only MVP Feedback installs); `project_groups.yml:5`; Title Case slips in `sims-sketches.html`, hub YAML headings, `404.md`, `coding.html`; typos in posts (13 `Github`/typo lines found); `Chris Donner` (hub YAML line 76; confirm spelling from the channel handle). `projects.yml:43` "Printable worksheets and tests" is listed publicly, and Science Lab's rules keep printable tests teacher-only: **Needs Mike**.

Rejected: the Title Case change on `See all projects →` (it is a link, not a button; leave) and rewording Science Lab bullets as optional polish.

Needs Mike: (1) Science Lab bullet "Printable worksheets and tests"; (2) Vernier Logger Pro in the Physics hub (retired) vs adding MVPlot; (3) Replit link in the Coding hub; (4) Claude and Antigravity under AI Tools (passes the AI-credit rule, keep unless he says otherwise); (5) fix typos in old posts or leave as historical. The Replit `?lite=true` embed and the p5.js template link in the Flappy Bird post are likely stale: add a short 2026 note.

## Fix Groups

- **A Accessibility and structure (one small release):** card headings h2 to h3, icon flash fix, focus ring and badge contrast, group subtitle mentioning MVPlot.
- **B Wording:** Title Case and typos in pages and hub data, projects intro, Donner spelling, 2026 notes on the Replit and p5.js posts. Typos in old posts depend on Mike's answer (5).
- **C Content decisions:** Science Lab bullet, Logger Pro vs MVPlot, Replit link.
