---
name: paper
description: Paper mode, the light counterpart to OLED. Ink on warm paper, 1.5px ink borders, hard offset shadows, faint grain, one warm accent. Use for light themes, landing pages and playful or editorial surfaces in this style.
---

# Paper

## Reference captures

- [Loocal light: ink on paper](../../previews/img/loocal-errand-light.jpg) · Loocal · iOS Simulator

The light side of the system: ink on paper. It's warm off-white instead of clinical white, borders drawn with the same ink as the text, and hard offset shadows that look printed rather than lit. The dark island stays dark on paper.

## Two flavours

| Flavour | Use for | Background | Ink |
| --- | --- | --- | --- |
| **Clean** | apps (health, chat, tools) | `#ffffff` | `#111111` / `#191919` |
| **Warm** | sites, portfolios, editorial | `#f6f1e5` or `#e7dfcf` | `#25251f` / `#191816` |

## Tokens (warm)

```css
:root {
  color-scheme: light;
  --bg:        #f6f1e5;
  --paper:     #fffaf0;   /* raised sheets, glyph tiles */
  --text:      #25251f;   /* ink: text, borders, hard shadows */
  --secondary: #656353;
  --tertiary:  #777463;
  --line:      #25251f33;
  --line-2:    #25251f66;
  --row:       #eee7d6;
  --control:   #e9e1cd;
  --control-2: #ddd3bb;
  --logo:      #efc34b;   /* the one warm highlight: selection, hero blocks */
  --accent:    #de6c50;   /* focus, current item */
  --link:      #954029;
}
```

## Tokens (clean)

```css
:root {
  color-scheme: light;
  --bg: #ffffff; --text: #191919; --secondary: #696969; --tertiary: #9a9a9a;
  --fill: #f2f2f2; --line: #ececec; --line-2: #e3e3e3;
}
.glass { background:#fff; border:1px solid #ececec; box-shadow:0 1px 2px #0000000a, 0 6px 20px #00000012; }
```

## Rules

- **Ink borders.** Structural lines are `1.5px solid var(--text)`. Secondary dividers are `1px solid var(--line)`.
- **Hard shadows.** A raised call-to-action gets `box-shadow: 4px 4px 0 var(--text)`. On hover it moves toward the shadow: `transform: translate(2px,2px); box-shadow: 2px 2px 0 var(--text)`.
- **Buttons.** Outline pill with `1.5px solid var(--text)` and `border-radius: 30px`. Hover lifts it: `translateY(-2px)` plus `box-shadow: 0 3px 0 var(--text)`. Primary is filled ink with paper text.
- **Grain.** A fixed full-screen noise layer at `opacity: .035` over everything. `pointer-events: none`.
- **Selection** uses the logo colour: `::selection { background: var(--logo); color: var(--text) }`.
- **Focus.** `outline: 3px solid var(--accent); outline-offset: 5px`.
- **Grid tables.** Libraries and feature lists sit in a bordered grid: top border `1.5px` ink, cells divided by `1px var(--line)`, and hover fills with the logo colour at ~13% (`#efc34b22`).
- **Glyph tiles.** `44×44`, `background: var(--paper)`, `border: 1.5px solid var(--text)`, `border-radius: 12px`, with a black monochrome icon inside.
- **The island stays dark.** A dark pill (`#25251f` bg, `#fffaf0` text, `border: 1px solid #111`, `box-shadow: 0 4px 0 #25251f20`) is the one dark object on paper.

## Grain overlay

```css
body::before{content:'';position:fixed;inset:0;pointer-events:none;z-index:1000;opacity:.035;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Cpath fill='%23000' filter='url(%23n)' opacity='.7' d='M0 0h180v180H0z'/%3E%3C/svg%3E")}
```

<sub>Distilled from onbun.app (paper), Soma, Loocal light, and the tempofolio portfolio.</sub>
