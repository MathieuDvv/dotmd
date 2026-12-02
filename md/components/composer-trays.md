---
name: composer-trays
description: Composer trays. The + button unrolls into a capsule tray of attachment icons (Photos, Camera, Files, Connectors) that pages to a row of connectors (Search, Maps, Calendar, Reminders, Clipboard, Web, Integrations). Picking one drops its island into the prompt at the cursor. Attachments float above the prompt as tilted paper and prints. Use for AI composers and any input with attachable sources.
---

# Composer trays

## Reference captures

- [Open Attach, pick the Maps connector, then hold Send to reveal the persona choices](../../previews/img/loocal-trays.gif) · Loocal · iOS Simulator
- [Photos, Camera, Files and Connectors](../../previews/img/loocal-attach-tray.jpg) · Loocal · iOS Simulator
- [The connector picker](../../previews/img/loocal-connectors-tray.jpg) · Loocal · iOS Simulator
- [The persona capsule unrolls from Send](../../previews/img/loocal-persona-capsule.jpg) · Loocal · iOS Simulator
- [The composer at rest before opening a tray](../../previews/img/loocal-new-chat.jpg) · Loocal · iOS Simulator

The composer is one capsule: **+** on the left, the prompt, a voice button, and Send. Every extra lives in a tray that grows out of a button and folds back into it.

## The + tray

- **Tap +**: the button becomes × and a black capsule unrolls **rightward** over the prompt, holding the first page: **Photos · Camera · Files · Connectors**.
- **Connectors** pages the tray in place to: ‹ back, Search, Maps, Calendar, Reminders, Clipboard, Web, and the **Integrations** tile (a 2 × 2 grid of app colours).
- **Tap an icon**, or **press, slide and release** like the persona capsule (an ink circle glides under the icon you're on).
- Picking a connector closes the tray and drops its **island** into the prompt at the cursor (see `tool-capsules`). Send turns white because there's something to send.
- The persona capsule unrolls from the other side (see `personas`). Both trays share one motion: unroll on `--morph`, icons fade in after a short delay, and fold back on close.

## Attachments

- They float **above** the prompt, slightly askew. A photo is a small print with a white border. A document is a sheet of paper with a folded corner, a few lines of "text" and its type along the bottom.
- Each has a small remove badge.
- Its island in the text points at it, so you can say where it matters.
- Files are trimmed to fit the context (text, Markdown, code, CSV, JSON, PDF, up to 4,000 characters).

## Rules

- No sheet or menu. Everything opens in the composer's own row and closes back into its button.
- Icons are line icons at full ink on the black tray. Colour appears only in the Integrations tile and in the islands.
- In paint mode the + dims, because the picture model takes words only.

<sub>Distilled from Loocal's `AttachMenu.swift` and `ChatView`. Captured in the iOS Simulator.</sub>
