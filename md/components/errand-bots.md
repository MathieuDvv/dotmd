---
name: errand-bots
description: Errand bots. Background AI agents given a face, each a glossy ink pebble with two pill eyes that blink, glance, follow your typing and change mood (15 moods). One big bot on the errand page catches the task you hand it, and a crew of small bots shows what's running, each card saying its state. Use to make background agents, jobs or automations feel present and legible.
---

# Errand bots

## Reference captures

- [The bot and its crew](../../previews/img/loocal-errand-crew.jpg) · Loocal · iOS Simulator
- [Fifteen moods](../../previews/img/loocal-moods.png) · Loocal · rendered in the Simulator
- [Light: ink on paper](../../previews/img/loocal-errand-light.jpg) · Loocal · iOS Simulator
- [The Results destination keeps completed errands together](../../previews/img/loocal-results.jpg) · Loocal · iOS Simulator

An errand is an agent task: instructions carried out on the device, now or on a schedule. Each one gets **a little bot**, so you can see at a glance what's running, what's done and what tripped.

## The bot

- **Body**: a tilted pebble, wider than tall and sitting a little lower on the left, "a river stone at rest". It's ink on paper, so it flips with dark mode (white pebble on black, black pebble on white), with a soft gloss from top-left to bottom-right.
- **Eyes**: two vertical pills. They **blink**, **glance around** on their own, **follow the text you type**, and change with mood.
- **Idle life**: breathing, blinking and glancing. Left alone for a while it dozes off, and any touch wakes it. Off for tiny list icons.
- **Reactions**: a `reaction` counter makes it hop, plus short-lived faces and lines after a poke or a handoff.
- **Personas** get their own body shape (pebble, round, squircle, capsule, droplet, rounded triangle) and a muted tint that still sits quietly in the monochrome app.

### Moods

`neutral` · `attentive` · `curious` · `excited` · `working` · `happy` (^ ^) · `sad` · `sleepy` (‿ ‿) · `waiting` · `love` (hearts) · `surprised` · `wink` · `dizzy` (× ×) · `proud` (smug half-lids) · `annoyed` (flat slanted lids)

## The errand page

1. **The bot in the middle**, big, with a one-line headline in Instrument Serif under it ("Back with *results.*").
2. **The crew** below it: one card per errand in flight or just done, side by side in a 2-column grid. Each card holds a small bot whose face is the status (working, happy when done, dizzy when it failed), a title, and "Done · tap to read".
3. **The composer**: "Describe an errand", with **Sources** (which connected data it may read) and a **cadence** chip (Now, Daily, Weekly) inside it, plus voice and send.
4. **Handoff**: sending turns the draft into a **ticket** that flies up to the bot, which catches it. Then a new crew card appears.
5. **Hold the bot** to open the persona arc: slide to a persona's bot and let go.

## Rules

- A face is a status. Don't add a separate status icon or colour dot.
- Results are kept on the device. A run can be continued in a chat.
- The bot is the app icon too (rendered at 1024, light and dark), and its sleeping version (closed eyes and a "z") sits on the Dynamic Island while a reply waits for you.
- Respect reduced motion: no idle animation and no hop, just faces.

## Pebble path (unit square)

```swift
struct PebbleShape: Shape {
    func path(in rect: CGRect) -> Path {
        func p(_ x: CGFloat, _ y: CGFloat) -> CGPoint { CGPoint(x: rect.minX + x * rect.width, y: rect.minY + y * rect.height) }
        var path = Path()
        path.move(to: p(0.03, 0.59))
        path.addCurve(to: p(0.45, 0.14), control1: p(0.01, 0.33), control2: p(0.21, 0.15))
        path.addCurve(to: p(0.97, 0.44), control1: p(0.71, 0.13), control2: p(0.97, 0.23))
        path.addCurve(to: p(0.55, 0.87), control1: p(0.97, 0.67), control2: p(0.79, 0.87))
        path.addCurve(to: p(0.03, 0.59), control1: p(0.29, 0.87), control2: p(0.05, 0.82))
        path.closeSubpath()
        return path
    }
}
```

```svg
<path d="M3 59C1 33 21 15 45 14C71 13 97 23 97 44C97 67 79 87 55 87C29 87 5 82 3 59Z"/>  <!-- viewBox 0 0 100 100 -->
```

<sub>Distilled from Loocal's `Errands.swift`, `Pebble.swift` and `Shared/PebbleShape.swift`. Captured in the iOS Simulator (`-uiDemo -crewDemo`), moods rendered with `-renderMoods`.</sub>
