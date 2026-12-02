---
name: oled
description: OLED black design system. True-black canvas, near-black surfaces stepped in tiny increments, hairline borders instead of shadows, monochrome with colour only where it carries meaning. Use when building any dark interface, app, site or widget in this style.
---

# OLED

## Reference captures

- [Soma, dark](../../previews/img/soma-body.jpg) · Soma · web
- [Loocal Settings](../../previews/img/loocal-settings-dark.jpg) · Loocal · iOS Simulator
- [Peek tabs](../../previews/img/peek-mobile-tabs.jpg) · Peek Mobile · iOS Simulator

A dark system built for OLED panels. The canvas is `#000`, so those pixels are off and the hardware edge disappears into the UI. Everything else is near-black, layered in very small steps, separated by translucent white hairlines.

## Principles

1. **Black is the material, not a theme.** The canvas is pure `#000`. Bezels, notches, rounded screen corners and menu bars should melt into it.
2. **Layers step up by a few units.** A raised surface is `#09090b`, not `#222`. Depth comes from stacking these steps. Large grey slabs are not used.
3. **Hairlines, not shadows.** Drop shadows vanish on black. Separate surfaces with 1px translucent white lines (`#ffffff20`). A shadow is used only when something floats over content.
4. **Monochrome by default, colour by meaning.** The interface is greys and white. Colour appears only when it carries information: a tool's identity, an album cover, the site's header colour, a destructive action. One splash per view.
5. **Tone through dots, not blur.** Gradients, glows and glassy blur blobs are avoided. Tone is carried by dithering, halftone and ASCII (see `dither`, `ascii-field`).
6. **Quiet until touched.** At rest, controls are thin and grey. They brighten on hover or focus, and they never jump around.

## Tokens

```css
:root {
  color-scheme: dark;

  /* Surfaces: each step is a few units brighter than the last */
  --bg:        #000000;  /* canvas, OLED off */
  --base:      #060608;  /* page body when the canvas needs a hint of lift */
  --island:    #09090b;  /* floating pill / island */
  --card:      #0c0c10;  /* list rows, cards */
  --raised:    #101014;  /* panels, inputs, store tiles */
  --paper:     #111114;  /* sheets */
  --control:   #1b1b20;  /* buttons, chips at rest */
  --control-2: #27272d;  /* hover / pressed */

  /* Ink */
  --text:      #eeeeef;  /* primary, never pure #fff for body copy */
  --bright:    #ffffff;  /* hover, focus, the one thing that must pop */
  --secondary: #a3a3ac;
  --tertiary:  #777780;
  --faint:     #4a4a52;  /* disabled, placeholder decoration */

  /* Lines */
  --line:      #ffffff20; /* hairline, 1px */
  --line-2:    #ffffff38; /* stronger divider, input border */
  --line-3:    #ffffff70; /* outline button border on hover */

  /* Signal colours, used sparingly and only for meaning */
  --red:    #ff453a;
  --orange: #ff9f0a;
  --amber:  #ffd60a;
  --green:  #30d158;
  --blue:   #0a84ff;
  --pink:   #ff375f;

  /* Shape */
  --r-0: 0;        /* brutalist cards, store tiles, panels */
  --r-tile: 10px;  /* icon glyph tiles */
  --r-row: 11px;   /* list rows inside an island */
  --r-pill: 999px; /* buttons, islands, chips */

  /* Elevation (only for floating things over content) */
  --float: 0 8px 30px #0006;
}
```

### Light pair

When an OLED app also ships a light appearance, invert the ink and paper. Do not design a second system. See `paper`.

| Role | Dark | Light |
| --- | --- | --- |
| paper | `#0A0A0A` | `#FFFFFF` |
| primary | `#F4F4F4` | `#111111` |
| secondary | `#9A9A9A` | `#6B6B6B` |
| tertiary | `#6B6B6B` | `#9A9A9A` |
| fill (bubbles, selected pill) | `#1C1C1C` | `#F2F2F2` |
| hairline | `#262626` | `#E8E8E8` |

## Rules

**Surfaces**
- A card on black uses `background: var(--card)` plus `border: 1px solid var(--line)`. Don't use both a shadow and a border.
- Panels and tiles default to `border-radius: 0`. Rounding is for things you hold: pills, buttons, glyph tiles, islands.
- A floating island over content gets `background: var(--island); border: 1px solid #ffffff34; box-shadow: var(--float)`.

**Buttons**
- Primary: light pill. `background: #eeeeef; color: #0b0b0e; border: 1px solid #eeeeef; border-radius: 25px; min-height: 46px; padding: 10px 22px; font-weight: 600–700; font-size: 12–13px`.
- Secondary: outline pill. `border: 1px solid #ffffff40; background: transparent`. Hover is `background: #ffffff09`.
- No lift, scale or shadow on hover in dark mode. Hover changes fill or brightness only.
- Press: scale `.96–.97`, opacity `.85` (see `motion`).

**Text**
- Body copy is `--text` on `--bg`. Paragraphs default to `--secondary`, and headings are the only thing at full `--text`.
- Selection: `::selection { background: #eeeeef; color: #09090b; }`.
- Focus: `outline: 1px solid #fff; outline-offset: 5px; border-radius: 4px;`. It must stay visible on black.

**Icons**
- Stroke icons, `stroke-width: 1.7`, round caps and joins, `currentColor`.
- Monochrome glyphs inside tiles: `filter: brightness(0) invert(1)` on raster logos so every brand mark becomes white.
- Favicons and logos that are near-black get recoloured to the text colour so they never disappear.

**Colour by meaning**
- Derive accent colour from content when content exists: the dominant colour of an album cover, a site's header colour. Use white when that colour is close to black.
- Pick black or white text on a coloured fill by WCAG contrast. Don't hand-pick it.
- Tool or connector identity colours (Maps green, Calendar red, Reminders orange, Web blue, Files amber, Photos pink) live only inside small capsules.

**Decoration**
- Background art sits at opacity `.08–.22` and is masked with a vertical gradient so it fades before content: `mask-image: linear-gradient(to bottom, transparent, #000 12%, #000 78%, transparent)`.
- Paper grain (`feTurbulence` overlay) is for paper mode only. Turn it off on OLED.
- Never stack backdrop blur on pure black. There's nothing behind it to blur.

**Edges**
- On full-screen surfaces, paint the safe areas black (`env(safe-area-inset-*)`) and let content inset.
- On desktop, a black menu bar plus rounded black screen corners hides the notch. The UI should look like it was cut from the panel itself.

## Starter CSS

```css
*{box-sizing:border-box}
html{-webkit-text-size-adjust:100%}
body{margin:0;background:var(--bg);color:var(--text);font:16px/1.6 var(--ui);-webkit-font-smoothing:antialiased;overflow-x:clip}
p{color:var(--secondary)}
a{color:inherit;text-underline-offset:.24em}
a:hover{color:var(--bright)}
:where(a,button,input,textarea):focus-visible{outline:1px solid #fff;outline-offset:5px;border-radius:4px}
::selection{background:#eeeeef;color:#09090b}
button{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
.card{background:var(--card);border:1px solid var(--line)}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:46px;padding:10px 22px;border:1px solid #ffffff40;border-radius:25px;font-size:12px;font-weight:700;text-decoration:none;transition:background .2s}
.btn:hover{background:#ffffff09}
.btn.primary{background:#eeeeef;color:#0b0b0e;border-color:#eeeeef}
.btn:active{transform:scale(.97)}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
```

## Don't

- Don't use `#121212` Material-grey backgrounds or blue-tinted dark themes.
- Don't add coloured glows, neon gradients or glassmorphism blobs.
- Don't use pure `#fff` for long body text, because it blooms on OLED. Keep it for hover and focus.
- Don't use a shadow and a border on the same element.
- Don't add colour for decoration. If you can't say what a colour means, make it grey.

<sub>Distilled from Onbun's night theme, Peek, Loocal's `Ink` palette and Unified's screen corners.</sub>
