---
name: pass-card
description: Pass card. A dark profile or stats card printed like a logistics label, with a big chrome number up the left edge, a name, a grid of locally counted stats, a halftone band, a tear line and a barcode stub. It tilts in 3D toward the pointer with a halftone glare, and exports as a PNG. Use for profiles, receipts, achievements, release cards and shareable summaries.
---

# Pass card

## Reference captures

- [Settings › Profile](../../previews/img/profile.png) · Peek · README media

A profile that looks like a shipping label. Use it where a generic "Account" page would go: it shows who you are and what you've done, counted locally, in a form people want to screenshot.

## Anatomy

```
╭───────────────────────────────────────────────╮  ← 2px liquid-metal rim (see liquid-metal)
│ 0 │  PASS · THIS MAC              №  0042     │
│ 0 │  Ada Lovelace                              │  ← name, display weight
│ 4 │ ┌──────────┬──────────┬──────────┐         │
│ 2 │ │ 1,284    │ 37       │ 2026-03  │         │  ← stat grid, tabular mono
│   │ │ PAGES    │ PINS     │ SINCE    │         │
│   │ └──────────┴──────────┴──────────┘         │
│   │ ░░▒▒▓▓████▓▓▒▒░░  halftone band             │
├ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ┤  ← tear line (dashed, with notches)
│ ▌▌▌ ▌▌ ▌▌▌▌ ▌ ▌▌▌ ▌▌   LOCAL · NOTHING LEAVES │  ← barcode stub
╰───────────────────────────────────────────────╯
```

- **Face**: `linear-gradient(#202020, #000)`, radius 18–22px.
- **Pass number**: condensed heavy display, chrome gradient text, rotated 90° up the left edge.
- **Labels**: mono uppercase 9–10px, tracking `.1em`, `--tertiary`.
- **Stats**: large tabular numbers. A missing value is `—`.
- **Halftone band**: a strip of dots whose size ramps left → right (see `dither`).
- **Tear line**: dashed hairline with two semicircle notches cut from the sides.
- **Barcode**: random-width bars generated from a stable seed (the user's ID hash), never real data.

## Behaviour

- **Tilt toward the pointer**: `rotateX/rotateY` up to ~8°, `perspective: 900px`, eased back on leave.
- **Glare**: a disc of white halftone dots follows the pointer under a `mix-blend-mode: screen` layer, and the metal rim surges while tilting.
- **Save image…** exports the flat face (no tilt) as a 2× PNG.
- **Privacy line**: say plainly that every number is counted on the device and nothing leaves it.

## Code

```html
<div class="pass" tabindex="0">
  <div class="face">
    <b class="no">0042</b>
    <div class="body">
      <span class="lab">Pass · This Mac</span>
      <h3>Ada Lovelace</h3>
      <dl><div><dt>Pages</dt><dd>1,284</dd></div><div><dt>Pins</dt><dd>37</dd></div><div><dt>Since</dt><dd>2026-03</dd></div></dl>
      <i class="band"></i>
    </div>
    <div class="stub"><i class="code"></i><span class="lab">Local · nothing leaves</span></div>
  </div>
</div>
```

```css
.pass{perspective:900px;width:min(420px,100%)}
.face{position:relative;display:grid;grid-template-columns:56px 1fr;border-radius:20px;background:linear-gradient(#202020,#000);border:1px solid #ffffff34;overflow:hidden;transition:transform .5s cubic-bezier(.22,1,.36,1);transform-style:preserve-3d}
.no{writing-mode:vertical-rl;rotate:180deg;display:grid;place-items:center;font:800 44px/1 system-ui;font-stretch:condensed;letter-spacing:-.02em;
  background:linear-gradient(#fff,#9a9da3 30%,#f4f5f7 50%,#55585e 72%,#d6d8dc);-webkit-background-clip:text;background-clip:text;color:transparent;border-right:1px solid #ffffff20}
.body{padding:18px 20px 14px}.lab{font:500 9.5px ui-monospace,monospace;letter-spacing:.1em;text-transform:uppercase;color:#777780}
.body h3{margin:6px 0 14px;font:600 24px/1.1 var(--ui);letter-spacing:-.03em;color:#eeeeef}
dl{display:grid;grid-template-columns:repeat(3,1fr);margin:0;border-top:1px solid #ffffff20}dl div{padding:10px 0 0}
dt{font:500 9px ui-monospace,monospace;letter-spacing:.1em;text-transform:uppercase;color:#777780;order:2}dd{margin:0;font:500 18px ui-monospace,monospace;font-variant-numeric:tabular-nums;color:#eeeeef}
.band{display:block;height:22px;margin-top:14px;background:radial-gradient(circle,#eeeeef 38%,transparent 40%) 0 0/6px 6px;-webkit-mask:linear-gradient(90deg,transparent,#000);mask:linear-gradient(90deg,transparent,#000)}
.stub{grid-column:1/-1;display:flex;align-items:center;justify-content:space-between;gap:14px;padding:14px 20px;border-top:1px dashed #ffffff38;position:relative}
.stub::before,.stub::after{content:'';position:absolute;top:-9px;width:18px;height:18px;border-radius:50%;background:#000}.stub::before{left:-9px}.stub::after{right:-9px}
.code{height:26px;width:150px;background:repeating-linear-gradient(90deg,#eeeeef 0 2px,transparent 2px 4px,#eeeeef 4px 5px,transparent 5px 8px,#eeeeef 8px 11px,transparent 11px 12px)}
```

```js
const pass = document.querySelector('.pass'), face = pass.querySelector('.face');
pass.addEventListener('pointermove', e => {
  const r = pass.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
  face.style.transition = 'transform .1s'; face.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 14}deg)`;
});
pass.addEventListener('pointerleave', () => { face.style.transition = ''; face.style.transform = ''; });
```

<sub>Distilled from Peek's Profile ticket (`TicketView`).</sub>
