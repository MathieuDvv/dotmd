---
name: model-selector
description: Model selector with a paint mode. A centred capsule hugging the current model's name that widens into a drag carousel. Picture models sit past a brush-marked gap that takes extra effort to cross, and landing on one turns the capsule to wet flowing paint, pours paint across the screen and turns the empty chat into a painter's page. Use for picking modes, models or engines where one category deserves its own world.
---

# Model selector

## Reference captures

- [The model selector expands and returns to a chat model](../../previews/img/loocal-selector.gif) · Loocal · iOS Simulator
- [Crossing the brush floods the screen and reveals the painter’s page](../../previews/img/loocal-paint-pour.gif) · Loocal · iOS Simulator
- [Wet paint on a picture model](../../previews/img/loocal-paint-selector.jpg) · Loocal · iOS Simulator
- [The painter's page](../../previews/img/loocal-paint-page.jpg) · Loocal · iOS Simulator
- [At rest on a chat model](../../previews/img/loocal-chat-dark.jpg) · Loocal · iOS Simulator

A capsule at the top centre shows the current model's name and nothing else. Press and drag sideways and it **widens into a carousel** that follows your finger. The height never changes. It snaps to the nearest name and ticks as each one passes the centre.

## Anatomy

- At rest: `Geist Medium 15`, capsule height **38**, width = text + 34, fill `Ink.fill`. While a model is still downloading, it's dimmed.
- Expanded: same height, width grows to fit the carousel, and a hairline appears. Names fade at the ends through a horizontal gradient mask (clear → black at 20% → black at 80% → clear).
- The chat underneath fades out as it scrolls up beneath the selector.

## The gap

Chat models come first, then **picture models on the far right**, across a gap marked by a small **brush**.

- On screen the gap is `0.55` of a slot wide. Under the finger it costs an extra `0.8` slot to cross (`barrier`).
- Across the barrier the names hold back for the first half of the way, then catch up (`smoothstep`), so the crossing feels like pushing through.
- Crossing lands with more weight: `.impact(.medium, intensity: 0.9)` instead of the `.selection` tick, and opening the carousel gives a light impact.

## Paint mode

When a picture model is picked:

1. **The capsule turns to wet paint.** A 3 × 3 `MeshGradient` whose points wander slowly and whose colours glide around a palette (rose `#FF3D80`, tangerine `#FF8C33`, violet `#8C5CFF`, sky `#33C7FF`, yolk `#FFD140`). A soft-light sheen slides along it. Its outline is a `WetEdge`: three and five lobes travelling in opposite directions, so it swells like a drop holding its shape. It runs at 30 fps and pauses under reduced motion.
2. **Paint pours.** A fluid-acrylic pour (Metal shader) wells up around the selector, rounded like the pill, and runs down to fill the screen with a dripping front. Then it drains from the top while fading. The pill is drawn on top, as if the paint came out from under it. It lasts about 1.3 s.
3. **The page becomes a painter's.** The empty chat shows "What are we *painting?*" in Instrument Serif, above a painted village (Pissarro, Knokke 1894) with its sky cut away, so it stands on the page itself, with a few clouds left floating.
4. **The composer changes.** The placeholder reads "Describe a picture", and the send button becomes a brush.
5. **While painting**, the reply is a grey rounded square slowly covered in random, overlapping, textured brush strokes, with the percentage in the corner. The finished picture is then brushed in over them with broad diagonal strokes.

## Rules

- One gesture does everything: press, drag, release. A tap without a drag does nothing surprising.
- Going past either end resists (rubber-band) instead of stopping dead.
- The accessibility value reads the name, plus ", paints pictures" for picture models.
- Measure in **screen space** during the drag. The capsule widens mid-gesture, which would otherwise shift local coordinates under the finger.

<sub>Distilled from Loocal's `ModelSelector.swift`, `PaintEffects.swift` and `Pour.metal`. Captured in the iOS Simulator.</sub>
