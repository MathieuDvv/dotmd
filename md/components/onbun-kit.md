---
name: onbun-kit
description: Onbun app kit. Apps described once as screen JSON (layout, content and control components with bindings and actions) and drawn natively by each phone, SwiftUI with Liquid Glass on iPhone and Compose Material 3 Expressive on Android, plus an optional part on the PC island. Includes the app store design (illustrated category cards, bundles, default apps). Use when designing server-driven UIs, plug-in app formats or an app store in this style.
---

# Onbun app kit

## Reference captures

- [A landscape app with a side rail, split panes and a volume slider](../../previews/img/onbun-layout.jpg) · onbun.app · live, cropped from the layout viewer
- [Phone layout, component tree and inspector in the layout viewer](../../previews/img/onbun-viewer.jpg) · onbun.app · live
- [App store categories and bundles](../../previews/img/onbun-store.jpg) · onbun.app · live
- [App covers and discovery filters](../../previews/img/onbun-store-apps.jpg) · onbun.app · live

An Onbun app runs on the PC. The phones **only draw** its `ui/screen.json` with native components, so an app is written once for every phone. When something looks wrong on one phone, fix that phone's renderer. When the format can't express something, add a component to the kit and implement it in **both** renderers.

## A screen

```json
{
  "type": "screen", "title": "Hello", "chrome": "fullscreen", "accent": "teal",
  "state": { "query": "" },
  "bar": {
    "leading":  [{ "type": "label", "text": "$pc", "symbol": "desktopcomputer", "glass": true, "shape": "capsule", "padding": [0, 14], "height": 42 }],
    "trailing": [{ "type": "button", "variant": "glass", "symbol": "plus", "action": { "command": "add", "value": 1 } }]
  },
  "body": { "type": "scroll", "children": [
    { "type": "each", "items": "$items", "as": "item",
      "template": { "type": "row", "title": "$item.title", "subtitle": "{{item.created|age}}", "accessory": "chevron",
                    "action": { "cover": "detail", "params": "$item" } } } ] },
  "covers": { "detail": { "body": { "type": "text", "text": "$params.title", "style": "title2" } } }
}
```

- **Bindings**: `"$items"`, `"$item.title"`, `"{{count}} hellos"`, and operators such as `{"if": [{"gt": ["$count", 0]}, "Some", "None"]}`.
- **Screen state** (`$ui.name`) holds what only the phone cares about, changed with `set` / `toggle`.
- **Actions**: `command` (to the backend), `sheet`, `cover`, `dismiss`, `open`, `set`, `haptic`. A list runs in order, and a failing command runs its `onError`.
- **Optimistic updates**: set a variable, send the command, clear it, and show `{"coalesce": ["$ui.pending", "$saved"]}`.

## Components

| Kind | Components |
| --- | --- |
| Layout | `stack`, `layers`, `split` (two panes in landscape, stacked or hidden in portrait; `ratio` 0.2–0.8), `scroll`, `grid`, `list`, `section`, `card`, `each`, `if`, `pager`, `spacer`, `divider` |
| Content | `text`, `label`, `symbol`, `image`, `gallery`, `video`, `media`, `badge`, `stat`, `progress`, `gauge`, `chart`, `avatar`, `row`, `comment`, `empty`, `lyrics`, `clock`, `web` |
| Controls | `button`, `pill`, `menu`, `toggle`, `slider`, `scrubber`, `stepper`, `picker`, `field`, `link` |

## Design rules

- **Glass only floats.** `"glass": true` / `"variant": "glass"` (Liquid Glass on iPhone, a tonal surface on Android) is used only for floating controls in the bar and over media. Content sits on flat `card` and `section` surfaces.
- **Landscape first.** The phone is a control surface on its side. Use `split` for two panes, with a side rail of icon buttons for sections.
- `chrome: "fullscreen"` gives the app the whole content area down to the edge. Scrolls run under it, and backgrounds reach it while controls stay inside the margin.
- `height: "screen"` with `snap` makes paging cards.
- Components keep each platform's own look. Layout rules (stacks, frames, `fill`, edges) behave the same on both.

## The PC island part

An app can add a part to the PC island (see `island`): the resting pill shows the most important part (while music plays, the cover, title and a waveform in the cover's colour), and the expanded island lists one card per app.

## App store

- Header "Apps for *your island.*" in serif, then a mono subline and a "Publish an app ↗" link.
- **Categories**: square dark cards with a hairline, a mono count ("03 APPS"), a rubber-hose illustration in white line art with gloved hands, the name, and ↗.
- **Bundles**: a wide carousel card ("Audio essentials": three apps with glyph tiles, "View bundle"), with pause / ← / → and a `01 / 03` counter.
- **Explore**: a big search capsule with `/`, filter pills (All apps, Default apps, More developer apps, Made by users), and coloured app covers with an illustration and a mono `DESKTOP / 02` label.

## Try a layout

The layout viewer (onbun.app/viewer) renders any `screen.json` in the browser at phone sizes with outlines, an inspector, the component tree, mock data and the activity log. Native fonts, symbols and controls differ on phones.

<sub>Distilled from Onbun's `docs/apps/README.md` and `components.md`. Captured live on onbun.app (viewer and app store).</sub>
