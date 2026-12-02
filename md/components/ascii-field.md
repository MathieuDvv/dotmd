---
name: ascii-field
description: ASCII field. Turn images, scenes or simulations into monospaced character art on a canvas, with brightness mapped to a glyph ramp, a gentle column wave, masked edges and low opacity. Use for ambient backgrounds, hero art, terminal-flavoured READMEs and playful empty states.
---

# ASCII field

## Reference captures

- [Soma's sign-in, an ASCII shark in the water](../../previews/img/soma-login.jpg) · Soma · web
- [The quiet ocean behind Questions](../../previews/img/soma-questions.jpg) · Soma · web

Character art as texture. A source (an image, a 3D scene, a small simulation like an ocean with sharks) is sampled into a coarse grid. Each cell becomes a glyph from a brightness ramp, drawn in a monospace font on a canvas, and the whole field sits far behind the content.

## Ramp

```js
const RAMP = ' .,:;i1tfLCG08@';   // dark → bright, 15 steps
const glyph = v => RAMP[Math.min(RAMP.length - 1, Math.max(0, Math.round(v * (RAMP.length - 1))))];
```

## Rules

- **Behind, not on.** Opacity `.05–.22`, masked so it fades out before the content area:
  `mask-image: linear-gradient(to bottom, #000 0%, #000 48%, transparent 83%)`. A quiet variant (`.055`) fades in from the bottom instead.
- **On light backgrounds** draw white on black, then `filter: invert(1) grayscale(1)` so it reads as ink.
- **Cache the texture.** Render the glyphs once to an offscreen canvas. Animate by shifting **columns** vertically with a sine wave (`amplitude ≈ 2–5px`, enveloped by `sin(x/width · π)` so the edges stay still) instead of re-rasterising text each frame.
- **A light band** may travel slowly across the glyphs, brightening them a little.
- **Cap at 24 fps.** Pause when hidden, and render one still frame under reduced motion.
- **Interaction is opt-in.** The field ignores pointer events (`pointer-events: none; aria-hidden="true"`). If it reacts to taps, the app calls `field.summon(x, y)` from a handler on the empty background, so taps on controls never ripple it.
- Labelled sample or demo data stays labelled. ASCII art doesn't replace real charts.

## Image → glyphs

```js
/** Rasterise an image into a cached glyph texture. Returns a canvas to drawImage() each frame. */
function asciiTexture(img, width, height, { cell = 8, color = '#fff', dpr = Math.min(devicePixelRatio || 1, 2) } = {}) {
  const cols = Math.floor(width / cell), rows = Math.floor(height / (cell * 1.2));
  const probe = new OffscreenCanvas(cols, rows).getContext('2d', { willReadFrequently: true });
  probe.drawImage(img, 0, 0, cols, rows);
  const px = probe.getImageData(0, 0, cols, rows).data;
  const out = document.createElement('canvas'); out.width = width * dpr; out.height = height * dpr;
  const g = out.getContext('2d'); g.scale(dpr, dpr);
  g.font = `${cell * 1.2}px ui-monospace, SFMono-Regular, Menlo, monospace`; g.textBaseline = 'top'; g.fillStyle = color;
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
    const i = (y * cols + x) * 4, a = px[i + 3] / 255;
    const v = a * (.2126 * px[i] + .7152 * px[i + 1] + .0722 * px[i + 2]) / 255;
    const ch = glyph(v); if (ch !== ' ') g.fillText(ch, x * cell, y * cell * 1.2);
  }
  return out;
}

/** Draw the cached texture with a gentle column wave. */
function paintWave(ctx, tex, width, height, t, { cell = 8, amp = 2.2, dpr = 1 } = {}) {
  ctx.clearRect(0, 0, width, height);
  for (let x = 0; x < width; x += cell) {
    const p = x / width, w = (Math.sin(p * 6.283 * 1.6 - t * .85) + .28 * Math.sin(p * 6.283 * 3.1 + t * .5)) * amp * Math.sin(p * Math.PI);
    ctx.drawImage(tex, x * dpr, 0, cell * dpr, tex.height, x, w, cell, height);
  }
}
```

## Fields worth reusing

- **Ocean**: a noise heightfield rendered with `~-=` glyphs, plus a couple of slow ASCII sharks. Calling `summon(x, y)` makes one swim toward the tap.
- **Sculptures**: classical statue photos turned into glyphs, for store or gallery covers, waving gently on hover.
- **Airship / terminal banner**: a single ASCII object drifting across a terminal window, used as the README hero (SVG with `<text>` rows animates without JS on GitHub).
- **Decorative rules** in Markdown: `/\-_=+|<  ─/=  ~:*-/  ────────  NAME  ────────  ~:*-/  =\-_=+|>`

<sub>Distilled from Soma's ASCII ocean, onbun.app's ASCII sculptures, Blimp's airship banner and PENNA's README rules.</sub>
