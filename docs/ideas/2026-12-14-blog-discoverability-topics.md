# Idea: Link the Blog in the Footer and Group Posts by Topic

Status: Accepted (part built: footer Blog link and hub arrows; archive notes and topic pills wait for Mike)
From: Gemini (Antigravity) · Date: 2026-12-14
Area: Blog

## The problem or chance

`/blog/` (`blog.md`) currently has no link pointing to it from the header, footer, Home, or any hub page, so visitors cannot discover the 14 posts by browsing. In addition, `/blog/` displays all 14 posts (2019–2024) as a single chronological list with no topic hint, making DP Physics posts (`LaTeX`, `DP Physics IA`, `YouTube Tutorials`) blend into 2020 JavaScript journal logs.

## The idea

1. Add a `Blog` link to the footer navigation in `_layouts/mvp.html` (keeping the top header uncluttered with `Projects · Physics · Coding`).
2. Add a small static topic pill or label on each post row in `blog.md` (for example `DP Physics`, `Teaching`, `Coding`) derived from an optional `topic:` front-matter field so visitors can scan for relevant posts at a glance.

## Why it should help

Makes existing IA, LaTeX, and tutorial posts reachable from every page and helps teachers and students skip straight to relevant posts without needing JavaScript filtering or search.

## Claude's check

Part 1 (a Blog link in the footer) is tiny, touches the shared layout `_layouts/mvp.html` (Mike's OK needed, no script). Part 2 (topic pills) needs a `topic:` field on 14 posts: more work for a rarely updated blog. Suggestion: Accept part 1 only if Mike wants the blog found; skip part 2.

## Decision

Accepted by Mike, 2026-12-15 (all five accepted on a card). Built only after his "go"; the footer Blog link is already live (#49).
