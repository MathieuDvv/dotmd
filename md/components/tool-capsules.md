---
name: tool-capsules
description: Tool islands. Glossy capsules set inline in a monochrome prompt, one per tool, connector or attachment, each painted edge to edge with a tiny scene of the app it stands for (a scrap of map for Maps, a ruled page with today's date for Calendar). The one splash of colour on the page. Use for AI composers, mentions and any structured token living in free text.
---

# Tool islands

## Reference captures

- [Maps and Calendar islands in a prompt](../../previews/img/loocal-chat-dark.jpg) · Loocal · iOS Simulator
- [What a Maps island brings back](../../previews/img/loocal-map-widget.jpg) · Loocal · iOS Simulator

The page is monochrome, and the islands are where the colour lives. A tool, connector or attachment becomes a small capsule *inside* the prompt, between words, so you can say where it matters: "find a quiet café ⟦Maps⟧ that doesn't clash with ⟦Calendar⟧". The model reads them by name.

They are **not flat tints**. Each island is a little rounded object, lit like an app icon (a gloss across the top, shade gathering underneath, a lit upper rim and a darker lower one), with a miniature scene of its app painted edge to edge under the name.

## Scenes and colours

Gradient stops run top to bottom, with no outline.

| Island | Stops | Scene |
| --- | --- | --- |
| Maps | `#7BDD72 → #34B556` | a scrap of street map: land, a park, the sea on the right, streets, a highway, a red pin |
| Calendar | `#FF6F61 → #E5302A` | a ruled page with a red top edge and today's date fading off the end |
| Reminders | `#FFB24A → #FF7A1C` | faint rules and the three coloured list dots |
| Web | `#5BBDFF → #1A73F0` | Safari blue with a globe's meridians showing through |
| Clipboard | `#BE96FF → #7D4AEA` | lavender with two copied sheets stacked at the end |
| Files | `#FFE07A → #F6C12E` | a notepad: yellow top, ruled paper below |
| Photos | `#FFB86B → #FF5E8E → #A86DFF` | a tilted instant print of the actual photo |
| Wikipedia | `#F7F7F7 → #DCDCDC` | an encyclopedia page with faint lines of text |
| MCP | `#5ADBCB → #14968F` | a deep teal circuit board |
| Translate | `#938CFF → #4F46E5` | letters from other scripts floating behind |
| Integrations | the app's own colours (Claude `#E69476 → #C8613C`, GitHub `#3A424B → #161B22` …) | the app's mark along the end |

## Rules

- **Inline and atomic.** In storage it's a marker, `⟦id⟧`. On screen it's an image attachment, so the same capsule renders in the text field, in sent messages and in chips. Backspace removes it whole, and long-press drags it elsewhere in the text.
- **Readable over busy art.** A soft glow sits behind the name, and there's room at the end for part of the scene to show (the date, the dots).
- **Scope = this message.** Deleting an island turns the tool off. Nothing persists silently.
- **Typed words can become islands.** A recognised tool name in the draft is tappable and turns into its island.
- **Attachments float above the prompt.** Their island in the text *points* to them.
- **Results come back as widgets** right after the reply's first paragraph: a map with numbered places and distances, a calculation, a translation.
- **Fold the plumbing.** Tool calls collapse to one grey line, "Used 2 tools", or a live "Reading your calendar ›" while running, which opens to show each step and its sources.

<sub>Distilled from Loocal's `Islands.swift` and `IslandArt.swift`. Captured in the iOS Simulator (demo mode).</sub>
