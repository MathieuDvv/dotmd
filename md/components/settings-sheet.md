---
name: settings-sheet
description: Settings sheet. A full-height black page with a serif title and a close ×, rows with a title, a grey current value and a chevron that push sub-pages with a back arrow, uppercase mono group labels, choices as pill chips (the picked one white with a check), and credits at the end, all over a faint ASCII ocean. Use for settings, preferences and sub-menus in this style.
---

# Settings sheet

## Reference captures

- [Settings above the ASCII backdrop](../../previews/img/soma-settings.jpg) · Soma · web, sample data
- [The Appearance sheet](../../previews/img/soma-appearance.jpg) · Soma · web, sample data
- [Focus shortcuts above the main navigation](../../previews/img/soma-focus-nav.jpg) · Soma · web, sample data

Settings in this style are a **page**, not a grouped iOS list. There's a serif title, plain rows separated by hairlines, and choices as pills.

## Anatomy

- **Title**: serif, ~38 px ("Settings", "Appearance"). Close × on the right, and a back ‹ on the left in sub-pages.
- **Row**: title (17 px), the current value under it in grey ("Dark · Male body"), and a chevron on the right. Rows are divided by `1px` hairlines with no card or background.
- **Group label**: mono uppercase, tracked, tertiary ("SOMA AGENT", "THIRD-PARTY PROVIDERS", "CREDITS").
- **Choice chips**: pills with a hairline border. The picked chip is filled white with black text and a ✓. They wrap across lines (languages: English, Français, Deutsch, Español, Português (Brasil), 日本語, 简体中文, Italiano).
- **Toggle row**: title, a grey description in two lines max, and a switch on the right.
- **Disabled controls** say why, in a grey line under them ("Available once you connect your health data.").
- **Credits** last: model and library credits with links and licences. Then a quiet underlined text action ("Replay onboarding").
- **Background**: the ASCII ocean in colour at very low opacity. Content stays readable on pure black.

## Loocal variant

Loocal groups rows into **rounded cards** (radius ~26, hairline) with a 44 pt round icon well on the left (Models, Personas, Voice, Memory, Integrations / Appearance, Shortcuts & Siri), each row having a value line under its title. It closes with a footer line, "Loocal runs entirely on this iPhone." Its title is Instrument Serif.

## Rules

- Each row shows its current value. You should never have to open it to know.
- Two-level depth at most: the page, then one sub-page.
- Pills for 2–8 choices, rows for anything with more.
- Explain disabled things in place, and never hide them.

<sub>Distilled from Soma's `SettingsPanel.tsx` and Loocal's `SettingsView.swift`. Captured live (Soma, web) and in the iOS Simulator (Loocal).</sub>
