# Idea: Show Internal vs External Arrows on Hub Cards and Note Archive Dates

Status: Accepted (part built: hub arrows, and notes on the DP Physics FE2016 and DP Computer Science folders; the MYP folders need Mike to say whether they are current)
From: Gemini (Antigravity) · Date: 2026-12-14
Area: Physics pages

## The problem or chance

On the Home page (`index.html`), the Resources lists already distinguish internal pages (`→`) from external links (`↗`). On `/physics/` and `/coding/` (`_layouts/hub.html`), however, internal pages (`/physics_dp/`, `/mvplot/`, `/physics-lab/`, `/sims-sketches/`) look identical to external Google Drive, Quizlet, and YouTube links, so visitors cannot tell whether a card leaves the site. Similarly, archive hub pages (`/physics_dp/`, `/physics_myp/`, `/coding_dp/`) open Google Drive folders with no quick note on whether the folders are actively updated.

## The idea

1. In `_layouts/hub.html`, show a subtle trailing `→` on internal links (starting with `/`) and `↗` on external links, matching the Home Resources convention.
2. Add an optional short note (or `flag`, like the existing `No longer updated` pill on FE2016) on `/physics_dp/`, `/physics_myp/`, and `/coding_dp/` indicating current vs archived status (for example `Updated for FE2025` vs `FE2014 archive`).

## Why it should help

Prevents surprises when clicking cards into Google Drive or external sites and reassures teachers and students which Drive folders reflect current syllabuses.

## Claude's check

Part 1 (arrows) is a small change in `_layouts/hub.html` and matches Home. Part 2 (current vs archive notes) needs Mike's facts about each Drive folder. Risk: low. Suggestion: Accept part 1, Later for part 2.

## Decision

Accepted by Mike, 2026-12-15 (all five accepted on a card). Built only after his "go"; the footer Blog link is already live (#49).
