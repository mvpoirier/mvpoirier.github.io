# Idea: What's New Strip on Home and Projects
Status: Built (2026-12-29)
From: Claude · Date: 2026-12-28
Area: Home

## The problem or chance
The apps change almost daily, but the site looks the same each visit. A returning student or colleague can't tell that, say, MVPlot now analyses video.

## The idea
A slim "What's New" list of three lines under Educational Projects: app name, one plain sentence, month, and a link to the app. The full list sits at the bottom of Projects.

## Why it should help
It gives returning visitors a reason to look again, and shows the apps are alive.

## Claude's check
Fits the rules. Small job: one data file (`_data/updates.yml`) and one shared include, no scripts. The risk is that it goes stale, so it should hold only big features and hide lines older than about three months at build time. Suggestion: accept.

## Decision
Mike picked option B on a card, 29 Dec 2026: a New line on the app cards instead of a list. It hides after about three months. Mock-ups were in the project files (`whats-new-mockup/`).
