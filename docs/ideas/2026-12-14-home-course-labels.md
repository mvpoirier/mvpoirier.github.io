# Idea: Show Course Labels on Home Project Cards

Status: Built (2026-12-15)
From: Gemini (Antigravity) · Date: 2026-12-14
Area: Home

## The problem or chance

On the Home page (`index.html`), each app card shows only its title and a single short sentence (`p.name` and `p.short` from `_data/projects.yml`), whereas `/projects/` shows the concise `p.who` tag (`IB DP Physics · SL and HL`, `IB Physics · Graphs and data analysis`, `MYP Science · Years 9 to 11`). A Year 9 student or visiting teacher scanning Home has to read all three descriptions to tell which app fits their class or task.

## The idea

Add a tiny, scannable course/audience label above or beside the short line on each Home card (using a short tag field or trimmed `p.who`, such as `DP Physics`, `DP Labs & IA`, `MYP Science`, `Planning`, `Comment Banks`, `Chrome Marking`). Keep each label to 2–3 words so cards stay one compact row.

## Why it should help

Lets students and teachers match their course or job at a glance without adding extra buttons or vertical clutter to the Home page.

## Claude's check

Home cards already carry the course in `short` ("Revision for IB DP Physics, SL and HL", "MYP Science practice for Years 9 to 11"), so a label would repeat it. Touches `index.html` and `projects.yml`. Suggestion: Not doing.

## Decision

Accepted by Mike, 2026-12-15 (all five accepted on a card). Built only after his "go"; the footer Blog link is already live (#49).
