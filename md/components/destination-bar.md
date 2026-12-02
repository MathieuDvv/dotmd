---
name: destination-bar
description: Destination bar. Three label-free icons sitting directly on the page background (no container, no floating capsule), the selected one on a soft pill. Loocal adds two sets of three you swipe between and drawn glyphs that animate when picked. Use as the primary navigation of a focused mobile app.
---

# Destination bar

## Reference captures

- [Soma: Body, Questions, Plan, on the page](../../previews/img/soma-body.jpg) · Soma · web, sample data
- [Loocal: History, Chat, Settings](../../previews/img/loocal-chat-dark.jpg) · Loocal · iOS Simulator
- [Loocal: the Errands set, light](../../previews/img/loocal-errand-light.jpg) · Loocal · iOS Simulator

A focused app has very few places to go. The bar is **three icons on the page itself**: it has no background, border, blur or shadow, and it isn't a floating capsule. Only the selected icon gets a soft pill behind it, so the bar reads as part of the page.

## Anatomy

- Row **300 pt wide** (`min(300px, 100% − 48px)`), **54 pt tall**, centred, `justify-content: space-between`.
- Each item is **72 × 42**, radius 21, with the icon at 20 pt and stroke 1.7.
- Unselected icon: `#9a9a9a`. Selected: ink (`#161616` light / `#f4f4f4` dark) on a pill of `#efefef` light / `#1c1c1c` dark.
- Bottom: `max(4px, safe-area-bottom − 14px)`. It sits low, in the home-indicator zone, because it has no container to lift.
- The content above fades out softly before the bar (a gradient mask), rather than ending on a hard edge.

## Rules

- **Three destinations.** Need more? In Loocal's case, a second set of three: swipe the bar sideways to flip between *Chats* (History · Chat · Settings) and *Errands* (Results · Bot · Routines). Two small marks under the bar show which set you're on. The active mark stretches while you swipe, and the marks hide when you're not swiping.
- **No labels.** Each item has an accessibility label, and arrow keys, Home and End move between items (`role="tablist"`).
- **The pill moves, the icons don't.** `matchedGeometryEffect` in one namespace per set, `spring(response: .38, damping: .78)`.
- **Swipe physics.** Past 45% of the width, or a flick faster than 380 pt/s, commits the flip and carries the finger's speed. Pulling past the end rubber-bands (`60 × (1 − 1/(d/60 × .55 + 1))`). The page underneath leans along with the bar and lands on the same spring (`interpolatingSpring(duration: .48, bounce: .04)`).
- **Glyphs that react.** The drawn icons fill in when picked: the bot's eyes cut through, the clock hands tick a full turn, the chat bubble rises like a sent message, and the gear turns an eighth. Each pops once (scale .82 → 1, bouncy). See the icons page for the SVGs.
- **The double tap on the centre item** is a second action: start a fresh chat, or focus the prompt.
- Haptics: `.selection` on a change, and a light impact on a set flip.

## Web

```html
<div class="destination-bar" role="tablist" aria-label="Navigation">
  <button role="tab" aria-selected="true" aria-label="Body">…</button>
  <button role="tab" aria-selected="false" aria-label="Questions">…</button>
  <button role="tab" aria-selected="false" aria-label="Plan">…</button>
</div>
```

```css
.destination-bar{position:absolute;z-index:8;left:50%;bottom:max(4px,calc(env(safe-area-inset-bottom) - 14px));transform:translateX(-50%);
  width:min(300px,calc(100% - 48px));height:54px;display:flex;align-items:center;justify-content:space-between}
.destination-bar button{width:72px;height:42px;display:flex;align-items:center;justify-content:center;border-radius:21px;color:#9a9a9a;
  transition:background .2s ease,color .2s ease}
.destination-bar button[aria-selected="true"]{background:#efefef;color:#161616}
@media (prefers-color-scheme:dark){.destination-bar button[aria-selected="true"]{background:#1c1c1c;color:#f4f4f4}}
```

## SwiftUI

```swift
HStack {
    ForEach(tabs, id: \.self) { item in
        Button { choose(item) } label: {
            TabGlyph(tab: item, selected: item == selection)
                .frame(width: 72, height: 42)
                .background { if item == selection { Capsule().fill(Ink.fill).matchedGeometryEffect(id: "pill", in: pill) } }
                .contentShape(.capsule)
        }
        .buttonStyle(PressStyle(scale: 0.9))
        .accessibilityLabel(item.label)
        if item != tabs.last { Spacer(minLength: 0) }
    }
}
.padding(.horizontal, 24)
.frame(maxWidth: 348, minHeight: 54)
.animation(.spring(response: 0.38, dampingFraction: 0.78), value: selection)
```

## Variant: the drop

Soma's secondary nav (focus between body regions) is a row of 38 pt icons with a black **drop** under the selected one. The drop springs between items (`cubic-bezier(.3,1.45,.45,1)` over .55s). Hold the drop to lift it (scale 1.12), then slide: it follows the finger every frame, stretches with speed (`scaleX 1 + s`, `scaleY 1 − .45 s`, s ≤ .3), and releases onto the nearest item.

<sub>Distilled from Soma's `destination-bar` and `ViewNav`, and Loocal's `DestinationBar`. Captured from Soma (web) and Loocal (iOS Simulator).</sub>
