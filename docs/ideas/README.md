# Ideas Inbox

A shared inbox for ideas and mock-ups for Mike's website, from Mike, reviewers and the builder. **One file per idea**: `docs/ideas/YYYY-MM-DD-short-name.md`. Mock-up images or HTML go next to it with the same name (`…-short-name.png` / `.html`).

## Flow

1. **Proposed:** anyone adds an idea file and a row in the index below. Reviewers may add ideas on any brief (see `REVIEWER.md`), on their review branch, in a pull request.
2. **Checked:** the builder adds a "Claude's check" section: fit with the rules, how hard it is, what it touches, risks, and a suggestion.
3. **Decided:** the builder asks Mike about checked ideas with a multiple-choice pop-up (he can pick several), then sets the status Mike chose. Accepted ideas get a target date; the idea file stays as the record.
4. **Built:** once released, the status becomes **Built (version)**.

The builder keeps the index current whenever an idea's status changes.

## Template

```
# Idea: <Title Case Name>
Status: Proposed | Accepted | Accepted (target version) | Built (version) | Later | Not doing
From: Mike | <reviewer model> | Claude · Date: YYYY-MM-DD
Area: Home | Physics pages | Coding pages | Blog | Portfolio and projects | Layout and theme

## The problem or chance
Who it helps (visitor, student or teacher) and why.

## The idea
What they would see and do. Link any mock-up.

## Why it should help
Evidence or reasoning.

## Claude's check
(added by the builder)

## Decision
(added by Mike, via the builder)
```

## Rules for ideas

- Check the index first: it may already be there, planned, built or turned down.
- Everything in `AGENTS.md` applies. Never put passwords, tokens, keys or access codes in an idea or mock-up.
- Mock-ups show the look and flow only; the real thing is built in code to match the site.
- Small polish points found during a review go in the report as severity **Idea**; an idea file is for something worth deciding on its own.
- Ideas here are for the website itself. Ideas for the student apps it serves (`physics-lab/`, `science-lab/`, `mvplanner/`, …) go in that app's own repo.
- `docs/` is excluded from the published site, so nothing here goes live.

## Index

| Idea | Area | From · Date | Status |
|---|---|---|---|
| [Tighten the For Students Group Blurb](2026-12-14-students-group-blurb.md) | Home | Gemini (Antigravity) · 2026-12-14 | Built (2026-12-15) |
| [Show Course Labels on Home Project Cards](2026-12-14-home-course-labels.md) | Home | Gemini (Antigravity) · 2026-12-14 | Built (2026-12-15) |
| [Add Quick-Jump Links on the Projects Page](2026-12-14-projects-quick-jump.md) | Portfolio and projects | Gemini (Antigravity) · 2026-12-14 | Built (2026-12-15) |
| [Link the Blog in the Footer and Group Posts by Topic](2026-12-14-blog-discoverability-topics.md) | Blog | Gemini (Antigravity) · 2026-12-14 | Built (2026-12-24) |
| [Show Internal vs External Arrows on Hub Cards and Note Archive Dates](2026-12-14-hub-link-arrows-and-freshness.md) | Physics pages | Gemini (Antigravity) · 2026-12-14 | Built (2026-12-24) |
| [What's New Strip on Home and Projects](2026-12-28-whats-new-strip.md) | Home | Claude · 2026-12-28 | Built (2026-12-29) |
| [Start With Your Course on the Physics Hub](2026-12-28-physics-hub-for-my-students.md) | Physics pages | Claude · 2026-12-28 | Built (2026-12-29) |
| [Point Old Sims to Newer Versions](2026-12-28-sims-newer-version-links.md) | Portfolio and projects | Claude · 2026-12-28 | Accepted |
| [DP Physics IA Guide Page](2026-12-29-ia-guide-page.md) | Physics pages | Claude · 2026-12-29 | Built (2026-12-29) |
| [Show on the Board](2026-12-29-show-on-the-board.md) | Portfolio and projects | Claude · 2026-12-29 | Not doing |
| [Find Your Topic](2026-12-29-find-your-topic.md) | Physics pages | Claude · 2026-12-29 | Not doing |
