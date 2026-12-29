# Report 08: Outside Links

- **Brief:** [brief-08-outside-links.md](brief-08-outside-links.md)
- **Model:** Claude Opus 5.6 · **Effort:** Medium · **Date:** 2026-12-28
- **Version reviewed:** site at commit `1a1175d`
- **not independent** (Claude built the site; Mike asked on 28 December for Claude to do every open brief)

## What I Checked

Every link opened from outside, signed out, with a page fetcher, plus YouTube's own look-up.

- **Google Drive:** all 10 folders and all 9 files in blog posts open with the right titles and no sign-in wall.
- **YouTube:** all 7 channels, the Sagan (11 videos), Feynman (5) and LaTeX playlists, and all 9 videos in posts work. Sirius Revision has FE2025 playlists for Topics A to E.
- **Hub cards that work:** Coding Train, CEMC, ib.compscihub.net, Invent with Python, CodingBat, Eclipse, Antigravity, Tsokos, Kognity, InThinking, Grade Gorilla, PhysPort, Feynman Lectures, Surendranath, PhET, Vernier, Goodnotes, Mathcha and Overleaf.
- **Blog links that work:** jekyll, liquid, matter-js, ml5, p5, prose, DensePose, COCO, Project Euler, PRIMM, tablesgenerator, and the five game demos.

## Could Not Check

- **What is inside the Drive folders:** the titles show, but not the file lists, so I can't say none is empty.
- **Refused an automated visit, which doesn't mean they are broken:** the three Quizlet links, the ibo.org physics-updates page, the Replit embed, python.org, code.visualstudio.com, claude.ai, LinkedIn and Twitter. doceri.com didn't answer. Mike can check the Quizlet links in a minute.

## Findings

### 1. The workshop link in PBL with Replit shows a different event

- **Severity:** Should fix
- **Confidence:** Certain
- **Where:** blog post PBL with Replit, Eventbrite link
- **Evidence:** The page is now about another event.
- **Suggested fix:** Remove the link and keep the words.

### 2. NASA's Picture of the Day has moved

- **Severity:** Idea
- **Confidence:** Certain
- **Where:** hub card, `https://apod.nasa.gov/apod/astropix.html`
- **Evidence:** It now goes to `https://science.nasa.gov/apod/`, and the card's note still names apod.nasa.gov.
- **Suggested fix:** Use the new address and note.

### 3. The picture in Quarantine Reflections may be gone

- **Severity:** Idea
- **Confidence:** Likely
- **Where:** blog post, picture from covid-19archive.org
- **Evidence:** The picture gave a server error; the archive's home page opens.
- **Suggested fix:** Look at the post in a normal browser. If it is missing, remove it.

### 4. Three card notes could say more

- **Severity:** Idea
- **Confidence:** Certain
- **Where:** hub cards
- **Evidence:** Most Grade Gorilla quizzes now need a paid account; Vernier's app is now Graphical Analysis Pro; the Drive titles carry years (2021, 2022, FE2025, FE2016).
- **Suggested fix:** Add these to the notes.

## Questions for the Builder

None.

## Builder's Check (Filled In by the Builder)

| # | Verdict | Reason |
|---|---|---|
| 1 | Rejected | Opened 29 Dec: the link still shows Replit Professional Development: Project Based Learning, 26 to 28 July 2021, marked as ended. |
| 2 | Confirmed | Redirects to science.nasa.gov/apod. Fixed. |
| 3 | Needs Mike | The picture gave the builder's fetcher a server error too. Someone needs to look in a normal browser. |
| 4 | Part confirmed | Grade Gorilla: note added. Vernier: rejected, a free Basic version still exists. Drive years: rejected, the archive pages already give them. |
