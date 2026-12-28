# Brief 08: Outside Link Check

**Suggested reviewer:** needs a browser with open internet access · **Effort:** Low · **Run with:** Neon Low · Sonnet Low · **Branch:** `review/08-outside-links` · **Output:** `docs/review/report-08-outside-links.md` · **Version to review:** live site, `master` at or after commit `72f4142`

## Goal

Find outside links that are dead, moved, renamed or closed to visitors. The builder's cloud session can't open Google Drive, Quizlet and many other sites, and on 28 Dec 2026 it found one YouTube channel that had been renamed, so its link was dead.

## Context

- `_data/hubs/*.yml`: the link cards on `/physics/`, `/coding/`, `/physics_dp/`, `/physics_myp/` and `/coding_dp/`.
- `_posts/*.md`: links, images and embeds in the blog posts (skip any post with `published: false`).
- `docs/review/check-04-06.md`: the last link check (Dec 2026). Mike chose to keep the plain `http://` links, so don't report those unless they no longer open.
- Live site: https://mvpoirier.github.io/ . Use a private window, signed out of Google, so you see what a visitor sees.

## Tasks

1. **Drive folders:** open every Google Drive folder on the three archive pages signed out. Does it open without asking for access, isn't empty, and matches its card's title and note?
2. **Quizlet:** open the three Quizlet links. Do they show the right sets without an error?
3. **Hub cards:** open every other outside card on `/physics/` and `/coding/`. Is it the site the card names? Note redirects to a new name or owner, and give the new address.
4. **YouTube:** check every channel and playlist opens. Check Sirius Revision (was OSC Guide) covers DP Physics FE2025, as its card says.
5. **Blog posts:** open every link and check each embed and outside image loads (Drive previews, Mathcha, Replit, YouTube and the picture in Quarantine Reflections).
6. For each broken link, suggest a working replacement from the same author or organisation, or say to remove it.

## Out of Scope

- The app folders, `/portfolio/` (unlisted on purpose), the old bookmark files in `media/`, and how the linked sites look.

## Tools Needed

A browser with open internet access and a private window. If a site blocks you or asks for a sign-in, say so instead of calling it broken.

## Output

The file named above, following `docs/review/TEMPLATE-report.md`. Screenshots, if any, in `docs/review/shots/08/`.

## Done When

- Every task above is answered ("no findings" counts), or marked as not possible with the reason.
- Every finding has evidence and a severity.
- The report is in a pull request on `review/08-outside-links` and the queue row says **Done (PR #n)**.
