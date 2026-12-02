---
name: personas
description: Personas. Up to three named system prompts, each with an icon for chat and a bot body (shape and tint) for agent errands. Switched by holding the send button (a capsule unrolls leftward) or holding the errand bot (an arc of persona bots fans out). Use for switchable AI personalities, roles or agent profiles.
---

# Personas

## Reference captures

- [Hold the errand bot to bring up the persona arc](../../previews/img/loocal-persona-arc.jpg) · Loocal · iOS Simulator
- [Choose the bot’s shape and tint in the Errands editor](../../previews/img/loocal-persona-errands.jpg) · Loocal · iOS Simulator
- [The persona bots fan out above the errand bot](../../previews/img/loocal-persona-arc.gif) · Loocal · iOS Simulator
- [Switch to Errands and try different shapes and tints](../../previews/img/loocal-persona-custom.gif) · Loocal · iOS Simulator
- [Settings › Personas](../../previews/img/loocal-personas.jpg) · Loocal · iOS Simulator
- [The Chat tab edits the persona’s icon and instructions](../../previews/img/loocal-persona-editor.jpg) · Loocal · iOS Simulator

A persona is a **named system prompt with a face**. You can have up to three. The active one replaces the default prompt for every reply, and the composer then reads "Ask ⟨persona⟩". There's no settings dive to switch: you **hold the thing you'd press anyway**.

## Switch in chat: hold Send

The send button doubles as the persona switcher, in the same language as the model selector: one capsule that only grows sideways.

- **Tap** sends.
- **Press and hold**: a black capsule unrolls **leftward** out of the button, holding the persona icons in a row. From the button outward: ×, the loop mark (no persona, the default prompt), the personas, and + (new persona).
- **Slide** along it and a white ink circle glides under the icon you're on. **Release** to pick.
- Releasing on the button itself leaves the capsule open for a tap.
- It closes with the same unroll, reversed.

## Switch for errands: hold the bot

On the errand page, **hold the big bot**. The headline changes to "Who's *going?*", and an **arc** of persona bots fans out above it inside a dark rounded band, with + at the end. Slide to a bot and let go: that persona runs the errand. The big bot follows your finger with its eyes while you choose.

## Customise

Settings › Personas lists them as cards: the persona's bot with its chat icon in a small badge, the name, the first lines of the instructions, and a dashed "+ New persona · 2 of 3" card. The note under it is "Hold the send button, or the errand bot, to switch personas".

The editor is a sheet (Cancel / Save) with the persona big at the top and a **Chat | Errands** segmented control:

| Tab | Picks |
| --- | --- |
| Chat | **Icon in chat**: 16 line icons in 44 pt circles (sparkles, brain, book, pen, briefcase, heart, leaf, flame, moon, cup, cap, masks, terminal, globe, note, camera). The picked one inverts to white. |
| Errands | **Shape** (pebble, round, squircle, capsule, droplet, rounded triangle) and **Colour** (ink, terracotta, sage, slate blue, plum, ochre: muted, so bots still sit quietly in a monochrome app) |

Both tabs keep **Name** and **Instructions** (with a counter, `106 / 2,000`). The preview bot reacts with a happy face each time you change something.

## Rules

- Three at most. A fourth is a sign you want a different app.
- No persona is a choice too: the loop mark always sits next to the button.
- The persona's icon is used in chat, and its body is used for errands. Don't mix them.
- Tints stay muted (≈ 50% saturation) so they read in both light and dark.

<sub>Distilled from Loocal's `SendControl.swift`, `Persona.swift`, `Errands.swift` and the persona editor. Captured in the iOS Simulator.</sub>
