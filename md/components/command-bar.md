---
name: command-bar
description: Peek-style command bar with a pill-shaped input, an unbroken list of icon-led results, and compact keyboard controls at the bottom. Use for launchers, browser omniboxes, and app-wide search.
---

# Command bar

## Reference captures

- [⌘K over GitHub](../../previews/img/command-bar.gif) · Peek · README media
- [Quick Peek from any app](../../previews/img/quick-peek.gif) · Peek · README media

A floating charcoal rectangle holds one search pill, one continuous list, and a quiet line of keyboard hints. The captures on this page show the actual Peek command bar and Quick Peek. Press **⌘K** on the [dot.md component page](../../#/command-bar) to try the site implementation.

## Anatomy

| Element | Implementation |
| --- | --- |
| Panel | A floating rectangle around 640 px wide on desktop, with continuous 20 px corners, a charcoal surface, a hairline edge, and a soft shadow. Leave room around it on narrow screens. |
| Search pill | Inset 8 px across the top. Use a quieter raised fill, a 48 px height, and fully rounded ends. Place a globe on the left, the single-line field in the middle, and a 32 px Run button with an upward arrow and a chrome ring on the right. |
| Results | One list, with no visible section headings or badges. Use a small leading glyph and a single line of text, truncated if needed. The selected row has a lighter charcoal fill and rounded corners. Keep the row height around 36 px. |
| Footer | Put `↑↓ Select`, `↵ Run`, and `esc Close` at the bottom. Use small type with slightly stronger key symbols. In dot.md, the Escape hint reads **Clear** while the field contains a query. |

The dark Peek capture gives approximate fills of `#1c1c1e` for the panel, `#252527` for the input capsule, and `#2b2b2e` for the selected row. Keep the metallic treatment on Run so the search field and results can stay matte.

## Behaviour

| Key | Action |
| --- | --- |
| <kbd>⌘</kbd><kbd>K</kbd> or <kbd>Ctrl</kbd><kbd>K</kbd> | Open the palette and focus the search field. |
| <kbd>↑</kbd> <kbd>↓</kbd> | Move the selection, wrapping at either end. |
| <kbd>Enter</kbd> | Run the selected result. The arrow button does the same thing. |
| <kbd>⌘</kbd><kbd>Enter</kbd> | Open a matching destination in a new tab. |
| <kbd>Esc</kbd> | Clear the field, then close when it is empty. |
| <kbd>/</kbd> | Focus the page search when no field is focused. |

- A typed query produces a web-search result, followed by relevant local matches. In dot.md, those matches come from guides, icons, and recently opened pages.
- A supported calculation or conversion appears inline above the search result.
- Selecting the current page closes the palette and leaves the page in place.
- Update local results as the user types. Keep focus in the field and use the active result to communicate selection to assistive technology.

<sub>Based on Peek’s `CommandBar.swift` and the real Peek and Quick Peek captures.</sub>
