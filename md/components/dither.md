---
name: dither
description: Ordered dithering and halftone. Draw spheres, icons, hero art and backgrounds as dots on a 4×4 Bayer grid, so tone comes from how many dots are on rather than blur or alpha, with an optional chrome gradient fill. Use for hero art, empty states, app icons, loaders and anywhere a gradient would otherwise be used.
---

# Dither

## Reference captures

- [Peek's new tab globe](../../previews/img/new-tab.gif) · Peek · README media
- [The same globe on the phone](../../previews/img/peek-mobile-newtab.jpg) · Peek Mobile · iOS Simulator

Tone is carried by **how many dots are on**, never by blur or alpha. Every piece of art is a brightness function `tone(x, y) → 0…1`, sampled on a coarse grid. A cell is drawn as a dot when its tone beats the Bayer threshold for that position (ordered dither). In halftone mode the dot's area follows the tone instead.

## Two modes

| Mode | Cell is drawn when | Dot size | Feels like |
| --- | --- | --- | --- |
| **Ordered dither** | `tone > bayer[(row & 3) * 4 + (col & 3)]` | fixed: `cell − max(0.6, cell × 0.18)` | screen, LED, Game Boy |
| **Halftone** | `tone > 0.02` | diameter `cell × 1.05 × √tone` | print, newspaper, pass cards |

Dots can be round or square (`data-shape="square"`). The fill is solid white, or a **chrome** gradient for the liquid-metal look:

```js
const CHROME = ['#fff', '#9a9da3', '#f4f5f7', '#55585e', '#d6d8dc'];  // at stops 0, .3, .5, .72, 1
```

## Core

```js
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(v => (v + .5) / 16);
const threshold = (col, row) => BAYER[(row & 3) * 4 + (col & 3)];

/** Draw `tone(nx, ny)` (nx, ny in −1…1) as ordered-dither dots into a square canvas. */
function dither(ctx, size, cells, tone, { round = true, fill = '#fff' } = {}) {
  const cell = size / cells, r = (cell - Math.max(.6, cell * .18)) / 2;
  ctx.clearRect(0, 0, size, size);
  ctx.fillStyle = fill; ctx.beginPath();
  for (let j = 0; j < cells; j++) for (let i = 0; i < cells; i++) {
    const v = tone((i + .5) / cells * 2 - 1, (j + .5) / cells * 2 - 1);
    if (v <= threshold(i, j)) continue;
    const x = (i + .5) * cell, y = (j + .5) * cell;
    if (round) { ctx.moveTo(x + r, y); ctx.arc(x, y, r, 0, Math.PI * 2); } else ctx.rect(x - r, y - r, r * 2, r * 2);
  }
  ctx.fill();   // one path, one fill: thousands of dots stay cheap
}

/** A lit sphere with latitude/longitude lines, fading toward the bottom. `phase` turns it. */
function sphere(nx, ny, phase = 0) {
  const r2 = nx * nx + ny * ny; if (r2 > 1) return 0;
  const z = Math.sqrt(1 - r2), ca = Math.cos(phase), sa = Math.sin(phase);
  const lon = Math.atan2(nx * ca - z * sa, nx * sa + z * ca), lat = Math.asin(ny), step = Math.PI / 7;
  const off = a => Math.abs(((a / step % 1 + 1.5) % 1) - .5);
  const grid = off(lat) < .11 || off(lon) < .132 / Math.max(.25, Math.cos(lat));
  const light = Math.max(0, -.45 * nx - .55 * ny + .7 * z);           // lit from the top left
  const v = Math.max(light * .55, grid ? .95 : 0, r2 > .93 ? .9 : 0); // solid rim
  return v * (1 - (ny + 1) * .275);
}
```

### Animated

Turn the sphere at **one revolution per 26 seconds** and redraw at most every 32ms. Make the canvas a `<button>` that pauses and plays (`aria-label="Pause globe rotation"`), and start paused under reduced motion. See `motion`.

### Chrome fill

```js
const g = ctx.createLinearGradient(.15 * size, .1 * size, .85 * size, .9 * size);
CHROME.forEach((c, i) => g.addColorStop([0, .3, .5, .72, 1][i], c));
dither(ctx, size, Math.floor(size / 3), (x, y) => sphere(x * 1.04, y * 1.04, phase), { fill: g });
```

### Swift

```swift
enum Dither {
    static let bayer: [CGFloat] = [0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map { (CGFloat($0) + 0.5) / 16 }
    static func threshold(_ i: Int, _ j: Int) -> CGFloat { bayer[(j & 3) * 4 + (i & 3)] }
    static func fill(_ ctx: CGContext, cols: Int, rows: Int, cell: CGFloat, round: Bool, color: CGColor, _ tone: (Int, Int) -> CGFloat) {
        ctx.setFillColor(color); let gap = max(0.6, cell * 0.18)
        for j in 0..<rows { for i in 0..<cols where tone(i, j) > threshold(i, j) {
            let r = CGRect(x: CGFloat(i) * cell + gap / 2, y: CGFloat(j) * cell + gap / 2, width: cell - gap, height: cell - gap)
            round ? ctx.fillEllipse(in: r) : ctx.fill(r)
        } }
    }
}
```

## Uses

- **New-tab / hero**: the slowly turning globe above a blinking caret.
- **App icon**: a dithered chrome object tucked into the corner of a black tile.
- **Section art**: sound waves, a planet rising from the bottom edge, a phone or PC silhouette drawn on the grid (`fillRect` shapes, then dithered).
- **Bands**: a halftone strip across a card (pass card, receipts).
- **Loaders**: a dithered ring whose threshold drifts.

## Rules

- Cell size is about 3 CSS px for heroes (`cells = floor(size / 3)`), and 5–8px for chunky retro art.
- Scale the canvas by `min(devicePixelRatio, 3)` so it stays sharp.
- Ship a static PNG fallback (`<img class="fallback">`) and hide it once the canvas context exists.
- Keep everything else on the page flat. Dither is the only texture.

<sub>Distilled from Peek's `Look.Dither` and new-tab globe, and the halftone art on onbun.app (`dots.js`).</sub>
