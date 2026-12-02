---
name: new-tab
description: New tab page. A vignetted page with the dithered chrome globe slowly turning and a bare blinking caret in the middle, with bookmarks along the top. Typing searches, opens a site or asks Chat from the same line. On mobile it's a search capsule with an Ask / New tab menu above it. Use for start pages, launchers and empty states that should feel calm.
---

# New tab

## Reference captures

- [The search capsule and Ask / New tab menu](../../previews/img/peek-mobile-newtab.jpg) · Peek Mobile · iOS Simulator
- [The desktop globe and central search field](../../previews/img/new-tab.gif) · Peek · README media

Almost nothing. There's **a globe, a caret and your bookmarks**, and it's still the most powerful field in the app: typing goes to search, to a URL, or to Chat.

## Mac

- **Background**: a vignette. Dark mode is a soft charcoal middle sinking to true OLED black at the edges. Light mode is a near-white middle warming to soft orange. The top fades fully into the edge colour so the tab and toolbar above flow into the page (see `page-color`). Private windows are flat black with no glow, plus one line saying nothing here is kept.
- **The globe**: the dithered chrome sphere (see `dither`), turning once every 26 s.
- **The caret**: a bare blinking caret in the middle. There's no box, no placeholder and no "Search Google". Clicking anywhere on the empty page keeps focus in the field.
- **Typing** opens the command bar's suggestions in place: a web search, open tabs, history and an "Ask Chat" line (see `command-bar`).
- **Bookmarks** along the top: favicon tiles with truncated titles.

## Mobile

- The same globe, smaller, above a **search capsule** ("Search or enter address", magnifier in a dark disc on the left, metal-ringed ↑ on the right).
- A floating **menu card** above the field with two rows: ✦ **Ask** and + **New tab**, on a `#232325` card with a 1 px hairline divider.
- The keyboard comes up at once. Dismissing it leaves the globe centred.

## Rules

- No logo, no tiles grid, no news. The page waits for you.
- One field, three destinations: search, address and Ask. Never three boxes.
- The globe is decoration. It's `aria-hidden` and pauses with reduced motion.

<sub>Distilled from Peek's `NewTabView.swift` (Mac) and `NewTabView.swift` (Peek Mobile). Captured from Peek's README media and the iOS Simulator.</sub>
