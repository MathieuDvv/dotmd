---
name: body-3d
description: 3D body. A low-poly planar human you drag to turn, pinch to zoom and tap to inspect, with a one-paragraph summary beside it, small points where measurements live, and a close-up panel (big number, unit, sparkline, one-line explanation, page dots) when you tap a region. Double-tap returns to the whole body. Use for health, fitness or any data that belongs to a place on the body or an object.
---

# 3D body

## Reference captures

- [Rotate the body, zoom into Blood oxygen and swipe to the next measurement](../../previews/img/soma-body.gif) · Soma · iOS Simulator Safari, sample data
- [The 3D body and the daily summary](../../previews/img/soma-body.jpg) · Soma · web, sample data
- [The Blood oxygen measurement panel](../../previews/img/soma-metric.jpg) · Soma · iOS Simulator Safari, sample data

One body, one summary, one conversation. The home screen of a health app is **you**: a faceted, low-poly human in graphite on black (white on white in light mode), wearing a single dark wristband where the watch is. Data lives on the body, not in cards.

## Anatomy

- **Status line**: wearable battery (`▭ 82%`) on the left, the settings gear on the right.
- **Date**, small and underlined, then the **summary**: one paragraph in large text ("You slept 7h 42m. Your resting heart rate is 58 bpm, a little lower than last week."). Nothing else on the page.
- **The body** fills the right side, cropped by the screen edge, with small grey **points** on regions that hold measurements.
- **ASCII ocean** behind everything at low opacity (see `ascii-field`).
- **Destination bar** at the bottom (see `destination-bar`). With *Focus shortcuts* on, a second row of icons sits above it on a black capsule with a white drop: Home, Sleep, Heart, Health, Effort and Device.

## Interaction

| Gesture | Does |
| --- | --- |
| Drag | turns the body around its vertical axis, with inertia |
| Pinch / scroll | zooms. Zooming into any region hides the overview summary |
| Tap a region or point | flies the camera to a close-up, and the summary becomes a **measurement panel** |
| Swipe the panel | next measurement for that region (page dots show how many) |
| Double-tap / "× All of you" | back to the whole body |

## Measurement panel

`× All of you` (back), the measurement name ("Blood oxygen"), a **big number** with a small unit (`98 %`, `14.2 br/min`), a thin **teal sparkline** of recent nights, a one-line plain explanation ("Average SpO₂ during your main sleep."), and page dots.

## Rules

- **Missing stays `—`, zero stays 0**, and source timestamps stay visible.
- The body is an illustration, not a diagnosis. You choose the male or female body at onboarding (see `onboarding`), and only the illustration changes.
- The camera always eases in (expo-out, ~0.8 s) and never cuts.
- One accent only, the teal of the sparkline, used for data and nothing else.

## Build notes

Three.js scene with a baked, static, normalised low-poly mesh (a CC-BY planar human rig, relaxed arm pose, white materials) lit from the top left so the facets read. Rotation is clamped to the Y axis. Region hit-testing uses named mesh groups. The wristband is a separate dark mesh. Credit the model in Settings.

<sub>Distilled from Soma (`Body.tsx`, `App.tsx`, `styles.css`). Captured live (web, sample data) and in iOS Simulator Safari.</sub>
