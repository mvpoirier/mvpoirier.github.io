# Report 03: Proofread of the Website's Public Pages and Blog Posts

- **Brief:** [brief-03-proofread.md](brief-03-proofread.md)
- **Model:** Gemini (Antigravity) · **Effort:** Medium · **Date:** 2026-12-10
- **Version reviewed:** `master` at `3cd66e0` (compared against the live apps on https://mvpoirier.github.io/ and each app's README)

## What I Checked

- **Pages:** `index.html`, `projects.html`, `sims-sketches.html`, `blog.md`, `404.md`, `physics.html`, `physics_dp.html`, `physics_dp_2016.html`, `physics_dp_2025.html`, `physics_myp.html`, `coding.html`, `coding_dp.html`, `DP-Physics-FE2025-Retrospective.html`.
- **Data files:** `_data/projects.yml`, `_data/project_groups.yml`, `_data/hubs/physics.yml`, `_data/hubs/physics_dp.yml`, `_data/hubs/physics_myp.yml`, `_data/hubs/coding.yml`, `_data/hubs/coding_dp.yml`.
- **Blog posts:** all 15 files in `_posts/` (14 published + 1 unpublished draft `2021-09-06-Simple-Crypto-in-Java.md`).
- **Live apps & READMEs compared for Task 3:** MVPhysics Lab, MVPlot (`/mvplot/index.html`), MYPoirier Science Lab, MVPlanner, Espanso Helper, and MVP Feedback (live `/mvp-feedback/` v1.0.5).
- **Task 5 check (originality & AI credit):** scanned every page, YAML file, and post for copied IB/publisher prose or AI-maker credits. None found (no IB/publisher text copied; no page names an AI company or model as the site's maker).

## Could Not Check

Nothing — all files and live apps were readable.

---

## Public Pages and Data Files

### `index.html`

| Line | Current text | Suggested text | Kind |
|---|---|---|---|
| 36 | `See all projects →` | `See All Projects →` *(if treated as a button/CTA)* | Title Case |

### `projects.html`

| Line | Current text | Suggested text | Kind |
|---|---|---|---|
| 6 | `Most run in the browser; a few need installing.` | `Most run in the browser; MVP Feedback installs in Chrome.` *(5 of 6 apps run in the browser; only MVP Feedback needs installing)* | Out of Date |

### `_data/project_groups.yml`

| Line | Current text | Suggested text | Kind |
|---|---|---|---|
| 5 | `Revision sites for my IB DP Physics and MYP Science students.` | `Revision and graphing apps for my IB DP Physics and MYP Science students.` *(since MVPlot is now in For Students)* | Out of Date |

### `_data/projects.yml`

| Line | Current text | Suggested text | Kind |
|---|---|---|---|
| 38–42 | `Practice for MYP Science Criterion A (Knowing and understanding), sorted by unit and achievement level.` / `Games, including Blitz` | Accurate, though Science Lab now also includes interactive **Science Skills** drills/guides and **Last Man Standing** live games (optional update if Mike wants to highlight them). | Out of Date |
| 43 | `Printable worksheets and tests` | See **Needs Mike's Judgement** below (`science-lab/AGENTS.md` keeps teacher-only printable tests off student-facing pages; Projects is a public page). | Other |
| 66 | `Organize, search and edit...` | `Organise, search and edit...` *(matches Canadian/British `Favourite` used in `_data/hubs/` and `espanso-helper/README.md`, optional)* | Spelling |
| 79 | `Chrome add-on for marking` | `Chrome extension for marking` *(matches live `/mvp-feedback/` wording, optional)* | Other |

*(MVPhysics Lab, MVPlot, MVPlanner, Espanso Helper, and MVP Feedback descriptions all match their live apps accurately.)*

### `sims-sketches.html`

| Line | Current text | Suggested text | Kind |
|---|---|---|---|
| 13 | `Open full screen ↗` | `Open Full Screen ↗` | Title Case |
| 24 | `suvat question generator` | `SUVAT Question Generator` *(or `suvat Question Generator`)* | Title Case |
| 28 | `Projectile motion` | `Projectile Motion` | Title Case |
| 32 | `Dynamic friction` | `Dynamic Friction` | Title Case |
| 36 | `Relativistic velocity` | `Relativistic Velocity` | Title Case |
| 40 | `Spacetime intervals` | `Spacetime Intervals` | Title Case |
| 44 | `Thermal energy transfer` | `Thermal Energy Transfer` | Title Case |
| 48 | `Paper 1B practice` | `Paper 1B Practice` | Title Case |
| 58 | `LaTeX practice` | `LaTeX Practice` | Title Case |
| 62 | `Statistics for scientists` | `Statistics for Scientists` | Title Case |
| 68 | `Coding sketches` | `Coding Sketches` | Title Case |
| 72 | `Bubble sort` | `Bubble Sort` | Title Case |
| 76 | `Selection sort` | `Selection Sort` | Title Case |
| 80 | `Flappy-style game` | `Flappy-Style Game` | Title Case |
| 84 | `Sooty detector` | `Sooty Detector` | Title Case |
| 88 | `Interactive visuals` | `Interactive Visuals` | Title Case |

### `blog.md`

No findings.

### `404.md`

| Line | Current text | Suggested text | Kind |
|---|---|---|---|
| 3 | `title: Page not found` | `title: Page Not Found` | Title Case |

### `physics.html`

No findings.

### `_data/hubs/physics.yml`

| Line | Current text | Suggested text | Kind |
|---|---|---|---|
| 5 | `My resources` | `My Resources` | Title Case |
| 25 | `DP Physics vocabulary (FE2016)` | `DP Physics Vocabulary (FE2016)` | Title Case |
| 29 | `Favourite websites` | `Favourite Websites` | Title Case |
| 69 | `YouTube channels` | `YouTube Channels` | Title Case |
| 72 | `Chris Donner` | `Chris Doner` *(channel handle on line 74 is `@donerphysics`)* | Spelling |
| 119 | `Vernier Logger Pro` | Vernier retired Logger Pro; consider adding **MVPlot** under `My Resources` or `Tools` (see **Needs Mike's Judgement**). | Out of Date |
| 127 | `My old physics bookmarks` | `My Old Physics Bookmarks` | Title Case |

### `physics_dp.html`

No findings.

### `_data/hubs/physics_dp.yml`

| Line | Current text | Suggested text | Kind |
|---|---|---|---|
| 5 | `Current course (first exams 2025)` | `Current Course (First Exams 2025)` | Title Case |
| 8 | `Course notes` | `Course Notes` | Title Case |
| 21 | `Previous course (first exams 2016)` | `Previous Course (First Exams 2016)` | Title Case |
| 25 | `Course notes` | `Course Notes` | Title Case |
| 29 | `Practical work` | `Practical Work` | Title Case |

### `physics_dp_2016.html` and `physics_dp_2025.html`

No findings (minimal redirect pages).

### `physics_myp.html` and `_data/hubs/physics_myp.yml`

No findings.

### `coding.html`

| Line | Current text | Suggested text | Kind |
|---|---|---|---|
| 11 | `And for Winnipeg Jets fans` | `And for Winnipeg Jets Fans` | Title Case |

### `_data/hubs/coding.yml`

| Line | Current text | Suggested text | Kind |
|---|---|---|---|
| 5 | `My resources` | `My Resources` | Title Case |
| 20 | `Replit lessons` | `Replit Lessons` *(also note Replit ended its free Teams for Education plan — see **Needs Mike's Judgement**)* | Title Case / Out of Date |
| 24 | `DP Computer Science vocabulary` | `DP Computer Science Vocabulary` | Title Case |
| 33 | `Favourite sites` | `Favourite Sites` | Title Case |
| 56 | `My old coding bookmarks` | `My Old Coding Bookmarks` | Title Case |
| 61 | `Languages and tools I use` | `Languages and Tools I Use` | Title Case |
| 85 | `AI tools I use` | `AI Tools I Use` | Title Case |

### `coding_dp.html`

No findings.

### `_data/hubs/coding_dp.yml`

| Line | Current text | Suggested text | Kind |
|---|---|---|---|
| 8 | `SL and HL notes` | `SL and HL Notes` | Title Case |

### `DP-Physics-FE2025-Retrospective.html`

| Line | Current text | Suggested text | Kind |
|---|---|---|---|
| 9 | `This post isn't written yet. See the blog for other posts.` | Redirect works cleanly; since FE2025 exams have passed, optionally change to `This page has moved to the blog.` if Mike does not plan to publish a post at this URL. | Out of Date |

---

## Blog Posts (`_posts/`)

*(Old posts are kept as written; out-of-date notes suggest adding a short banner note rather than rewriting the post.)*

### `_posts/2019-05-15-Hello-World.md`

| Line | Current text | Suggested text | Kind |
|---|---|---|---|
| 56 | `Github` | `GitHub` | Spelling |

*(Already has a helpful 2026 note covering the old Jekyll Now / prose.io setup.)*

### `_posts/2019-05-16-Making-Course-Pages.md`

| Line | Current text | Suggested text | Kind |
|---|---|---|---|
| 11 | `when handeling posts` | `when handling posts` | Spelling |
| 13 | `are setup to show` | `are set up to show` | Grammar |

*(Already has a 2026 note.)*

### `_posts/2019-05-20-Git.md`

| Line | Current text | Suggested text | Kind |
|---|---|---|---|
| 15 | `Intializing a Local Git Repo` | `Initializing a Local Git Repo` | Spelling |

### `_posts/2020-04-06-ChooChoo.md`

| Line | Current text | Suggested text | Kind |
|---|---|---|---|
| 6 | `probject based learning (PBL)` | `project-based learning (PBL)` | Spelling |
| 6, 8, 12, 13, 14, 21 | `Github` | `GitHub` | Spelling |
| 13 | `coding porfolio` | `coding portfolio` | Spelling |
| 14 | `Visit each others Github Page portfolios` | `Visit each other's GitHub Page portfolios` | Grammar |
| 24 | `I hope this can be a very productive and engaging remaining weeks` | `I hope these can be very productive and engaging remaining weeks` | Grammar |

### `_posts/2020-04-12-Flappy-Bird-Week-1.md`

| Line | Current text | Suggested text | Kind |
|---|---|---|---|
| 7 | `Github Repository` | `GitHub Repository` | Spelling |
| 11 | `Setup bird.js and sketch.js` | `Set up bird.js and sketch.js` | Grammar |
| 11 | `[p5.js template](https://github.com/mvpoirier/Javascript/tree/master/p5-js-template)` | That folder is now `TEMPLATE/` in `mvpoirier/Javascript`; suggest a short parenthetical note or updated link. | Out of Date |
| 28 | `Disabled the user ability` | `Disabled the user's ability` | Grammar |

### `_posts/2020-04-14-Flappy-Bird-Week-2_1.md`

No findings.

### `_posts/2020-04-16-Flappy-Bird-Week-2_2.md`

No findings.

### `_posts/2020-04-21-Flappy-Bird-Week-3.md`

| Line | Current text | Suggested text | Kind |
|---|---|---|---|
| 9 | `Annoying on pupose!` | `Annoying on purpose!` | Spelling |
| 15 | `Github Repository` | `GitHub Repository` | Spelling |

### `_posts/2020-10-25-Sooty-Detector-with-ML5.md`

| Line | Current text | Suggested text | Kind |
|---|---|---|---|
| 6 | `When Life Gives You Lockdown... make things!` | `When Life Gives You Lockdown... Make Things!` | Title Case |
| 8 | `Javascript libraries` | `JavaScript libraries` | Spelling |
| 9 | `object dectection model based on Google's Tensorflow` | `object detection model based on Google's TensorFlow` | Spelling |
| 22 | `How it Works in a Nutshell...` | `How It Works in a Nutshell...` | Title Case |
| 66 | `What could be next?` | `What Could Be Next?` | Title Case |

### `_posts/2021-06-30-Quarantine-Reflections.md`

| Line | Current text | Suggested text | Kind |
|---|---|---|---|
| 13 | `over the past year and half` | `over the past year and a half` | Grammar |
| 18 | `asyncronously` | `asynchronously` | Spelling |
| 25 | `online opportunties` | `online opportunities` | Spelling |
| 27 | `invididually` / `new intiatives` | `individually` / `new initiatives` | Spelling |
| 29 | `A silver linining` | `A silver lining` | Spelling |
| 30 | `Build Back Better our schools than we ever could have before` | `Build Back Better — stronger schools than we ever had before` | Grammar |

### `_posts/2021-08-05-PBL-with-Replit.md`

| Line | Current text | Suggested text | Kind |
|---|---|---|---|
| 12 | `prerequsite skills` / `coding excercises` | `prerequisite skills` / `coding exercises` | Spelling |
| 17 | `this PD excercise` | `this PD exercise` | Spelling |
| 21 | `<iframe ... src="https://replit.com/@PDJuly2021/...?lite=true">` | Replit discontinued free `?lite=true` public embeds; suggest a short 2026 note above the iframe (as on the 2019 posts). | Out of Date |

### `_posts/2021-09-06-Simple-Crypto-in-Java.md` *(unpublished draft: `published: false`)*

| Line | Current text | Suggested text | Kind |
|---|---|---|---|
| 7 | `encryptions algorithms` / `reccommend` / `implementining` | `encryption algorithms` / `recommend` / `implementing` | Spelling / Grammar |
| 10 | `Offical Website` | `Official Website` | Spelling |
| 11 | `Github Repository` | `GitHub Repository` | Spelling |
| 20 | `a the message title bar` / `This is can be viewed` / `securily` / `save, and, load, and decrypt` | `the message title bar` / `This can be viewed` / `securely` / `save, load, and decrypt` | Spelling / Grammar |

### `_posts/2022-08-28-YouTube-Tutorials.md`

| Line | Current text | Suggested text | Kind |
|---|---|---|---|
| 24 | `How to Create YouTube Tutorials with your MacBook` | `How to Create YouTube Tutorials With Your MacBook` | Title Case |
| 25 | `Suprisingly` / `built-in to macOS` | `Surprisingly` / `built into macOS` | Spelling / Grammar |
| 27 | `What to do if you make a mistake during recording? Don't Panic!` | `What to Do if You Make a Mistake During Recording? Don't Panic!` | Title Case |
| 28 | `mulitple times` | `multiple times` | Spelling |
| 31 | `about 1-hour` | `about 1 hour` | Grammar |
| 33 | `What's next?` | `What's Next?` | Title Case |
| 37–38 | `Vernier Logger Pro` / `Paper 1, Paper 2, and Paper 3` | Suggest a short note noting this post predates FE2025 (Paper 3 was removed in FE2025, and Vernier retired Logger Pro). | Out of Date |

### `_posts/2023-02-12-LaTeX-for-DP-Physics-FE2025.md`

| Line | Current text | Suggested text | Kind |
|---|---|---|---|
| 7 | `learn to how to use` | `learn how to use` | Grammar |
| 11 | `derviations` | `derivations` | Spelling |
| 22 | `Unsure how to begin for writing` | `Unsure how to begin writing` | Grammar |
| 37 | `One way to use LaTeX in Markdown, is to import the package MathJax into to your webite.` | `One way to use LaTeX in Markdown is to import the package MathJax into your website.` | Spelling / Grammar |

### `_posts/2024-03-28-Gearing-Up-For-The-DP-Physics-FE2025-IA.md`

| Line | Current text | Suggested text | Kind |
|---|---|---|---|
| 3 | `title: Gearing up for the DP Physics FE2025 IA` | `title: Gearing Up for the DP Physics FE2025 IA` | Title Case |
| 8 | `its a new challenge` | `it's a new challenge` | Grammar |
| 24 | `usually ocurring` | `usually occurring` | Spelling |
| 28 | `Its important` | `It's important` | Grammar |

---

## Needs Mike's Judgement

1. **Science Lab card bullet (`_data/projects.yml:43`):** `"Printable worksheets and tests"` is listed publicly on `/projects/`. Since `science-lab/AGENTS.md` keeps teacher-only printable tests out of student-facing text, should that bullet stay for teacher visitors or be replaced with `"Science Skills drills and guides"` / `"Live class games"`?
2. **Physics Hub tools (`_data/hubs/physics.yml:119`):** Keep `Vernier Logger Pro` (retired by Vernier) or replace/supplement it with `MVPlot` (and add `MVPlot` to `My Resources`)?
3. **Coding Hub Replit link (`_data/hubs/coding.yml:20`):** Confirm whether `https://replit.com/@mpoirier` lessons are still active and worth keeping on `/coding/`.
4. **AI Tools card (`_data/hubs/coding.yml:85-95`):** Lists `Claude` and `Antigravity` under `AI Tools I Use`. It does not credit them as the site's maker (passes Task 5), so keep if intended as coding resources Mike uses.
5. **Fixing typos in old blog posts:** Confirm whether Mike wants spelling typos in 2019–2024 posts cleaned up directly, or kept strictly untouched as historical posts (only adding brief 2026 notes for broken embeds like Replit).

## Questions for the Builder

None.

## Builder's Check (Filled In by the Builder)

| # | Verdict | Reason |
|---|---|---|
| 1 | Confirmed / Rejected / Needs Mike | |
