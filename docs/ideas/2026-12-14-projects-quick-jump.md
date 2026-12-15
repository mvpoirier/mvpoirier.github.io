# Idea: Add Quick-Jump Links on the Projects Page

Status: Built (2026-12-15)
From: Gemini (Antigravity) · Date: 2026-12-14
Area: Portfolio and projects

## The problem or chance

On `/projects/` (`projects.html`), each app renders as a tall feature card in a 2-column grid (`pcard`), with **For Students** (3 cards, making 2 rows) above **For Teachers** (3 cards) and **Other** (`Sims & Sketches`). On phones and laptops, a visiting teacher has to scroll past the entire student section before seeing MVPlanner, Espanso Helper, MVP Feedback, or Sims & Sketches.

## The idea

Add a single compact row of anchor jump links directly beneath the page intro on `/projects/` (`For Students · For Teachers · Sims & Sketches`, linking to `#students`, `#teachers`, `#other`), using the site's existing pill/link styling.

## Why it should help

Saves teachers and returning visitors from scrolling past student apps on narrow screens while keeping the current section order intact.

## Claude's check

Fits. Small: a row of anchor links in `projects.html` plus ids on the group headings; no scripts. Risk: low, mild clutter with only three sections. Suggestion: Later (more useful once there are more apps).

## Decision

Accepted by Mike, 2026-12-15 (all five accepted on a card). Built only after his "go"; the footer Blog link is already live (#49).
