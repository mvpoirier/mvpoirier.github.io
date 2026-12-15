# Idea: Tighten the For Students Group Blurb

Status: Built (2026-12-15)
From: Gemini (Antigravity) · Date: 2026-12-14
Area: Home

## The problem or chance

`_data/project_groups.yml` line 5 was recently updated to `"Revision and graphing apps for my IB DP Physics and MYP Science students."`, which already fixes the original omission of MVPlot (`"Revision sites..."`), though MVPhysics Lab also includes interactive simulations and games and MVPlot covers lab data analysis more broadly than just graphing.

## The idea

Keep all three apps together under **For Students** (splitting 3 apps into two groups would leave one 1-card group and break the 3-column Home desktop grid `.projects.three`), and optionally refine the `note` in `_data/project_groups.yml` line 5 using one of these three plain-language options:

1. **(Recommended)** `"Practice, simulations and lab graphing apps for IB DP Physics and MYP Science."`
2. `"Free study and lab tools for IB DP Physics and MYP Science students."`
3. `"Interactive revision and data-analysis apps for DP Physics and MYP Science."`

## Why it should help

Accurately covers MVPhysics Lab (practice + simulations), MVPlot (lab graphing & data analysis), and MYPoirier Science Lab (practice + games) in one plain sentence while keeping the balanced 3-card layout on Home.

## Claude's check

Fits the rules (plain, no AI/model names). Tiny: one line in `_data/project_groups.yml`. The current blurb (from #37) already names MVPlot, so the gain is small. Risk: none. Suggestion: Later, or Accept option 1 if Mike prefers it.

## Decision

Accepted by Mike, 2026-12-15 (all five accepted on a card). Built only after his "go"; the footer Blog link is already live (#49).
