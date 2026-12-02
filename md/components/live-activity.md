---
name: live-activity
description: Live Activity island. The app's presence in the Dynamic Island while it works in the background, with the loop mark on the left and the errand bot on the right, which sleeps (closed eyes and a drifting "z") when a reply is waiting for you. One colour on black. Use for background AI work, downloads or agents that report to the Dynamic Island.
---

# Live Activity

## Reference captures

- [The sleeping pebble in the compact island](../../previews/img/loocal-island-sleep.png) · Loocal · rendered in the Simulator

When Loocal works in the background (a reply, an errand, a model download), it lives in the **Dynamic Island**. The compact island is a black capsule with two marks and nothing else:

- **Leading**: the **loop mark** (Loocal's writing loop), stroked 1.6 pt in white.
- **Trailing**: the **errand bot** in white. It works with pill eyes while busy and **sleeps** when it's done and waiting for you: closed eyes (‿ ‿) and a small bold rounded "z" at its shoulder that drifts up and fades on each beat of the activity (three steps, the third at 55% opacity).

## Rules

- One colour on black. The island is part of the hardware, so it gets no tint.
- The state is the face. The sleeping bot replaces a "Done" label, so there's no extra text in the compact view.
- The expanded view repeats the same two marks with one line of text (the errand's title) and one action (Open).
- Use the same pebble geometry as in the app (see `errand-bots`). The sleeping pebble is drawn in a square, at 80% scale, in the bottom-left corner, leaving room for the "z".

## Geometry

```swift
// The compact island while paused, as rendered at 3×.
HStack {
    LoopMarkShape().stroke(.white, style: StrokeStyle(lineWidth: 1.6, lineCap: .round, lineJoin: .round)).frame(width: 22, height: 11)
    Spacer()
    SleepingPebble(drift: beat).frame(width: 18.4, height: 18.4)
}
.padding(.horizontal, 10)
.frame(width: 230, height: 37)
.background(Color.black, in: .capsule)
```

The sleeping pebble is also in the icons library as `loocal/pebble-asleep`.

<sub>Distilled from Loocal's `IslandActivity` extension and `IconRender.sleep()` (rendered in the Simulator with `-renderSleep`).</sub>
