---
name: type
description: Typography system. Geist or Inter for interface, Instrument Serif (or a heavy condensed sans) for display, uppercase tracked mono labels, tight negative tracking on headings, tabular numbers. Use when setting type for any screen, site or README visual.
---

# Type

## Reference captures

- [Instrument Serif, italic for emphasis](../../previews/img/loocal-paint-page.jpg) · Loocal · iOS Simulator
- [Geist for everything else](../../previews/img/loocal-settings-dark.jpg) · Loocal · iOS Simulator

Three voices: a neutral **interface** sans, an expressive **display** face used rarely, and a **mono** for labels, numbers and metadata.

## Families

| Role | First choice | Fallbacks | Notes |
| --- | --- | --- | --- |
| Interface | **Geist** | Inter, `system-ui`, `-apple-system`, "DM Sans" | Native apps may use the system font. Bundle Geist/Inter (OFL) when the brand needs it. |
| Display | **Instrument Serif** | Georgia, "Times New Roman" | For big moments only: hero lines, empty states, the wordmark. Italic for emphasis. |
| Display (alt) | System heavy **condensed** | `font-stretch: condensed; font-weight: 800` | The brutalist voice: pass numbers, tickets, big counters. |
| Mono | `ui-monospace` | "SF Mono", "Cascadia Code", Menlo, Consolas | Labels, counts, keys, versions, coordinates. |

```css
:root{
  --ui: "Geist", "Inter", system-ui, -apple-system, "Helvetica Neue", sans-serif;
  --display: "Instrument Serif", Georgia, "Times New Roman", serif;
  --mono: ui-monospace, "SF Mono", "Cascadia Code", Menlo, Consolas, monospace;
}
```

## Scale

| Token | Size / line-height | Weight | Tracking | Use |
| --- | --- | --- | --- | --- |
| hero | `clamp(35px, 8.8vw, 64px) / 1.05–1.13` | 400 serif or 450–500 sans | `-0.035em` to `-0.065em` | one line per screen |
| h2 | `clamp(30px, 3.6vw, 46px) / 1.05` | 500 | `-0.045em` | section heads |
| h3 | `15–24px / 1.12–1.3` | 500–700 | `-0.3px` to `-0.055em` | cards |
| body | `16px / 1.6` | 400 | 0 | paragraphs |
| small | `12–14px / 1.65` | 400 | 0 | card copy, secondary |
| label | `9–10.5px / 1.5` | 500–700 | `+0.08em` to `+0.15em`, uppercase | eyebrows, metadata |
| count | `11px` mono | 400 | 0 | `03 / 12`, versions, sizes |

## Rules

- **Big gets tighter.** Negative tracking grows with size: about `-0.035em` at 32px and `-0.065em` at 64px+. Body text stays at 0.
- **Small gets wider.** Uppercase labels always get positive tracking (`letter-spacing: .1em`, or `kern = size × 0.08`).
- **Emphasis in headings is italic serif**, not bold: `h2 em { font-style: italic; font-weight: 400 }`.
- **Numbers are tabular** wherever they update: `font-variant-numeric: tabular-nums`.
- **Missing values render as `—`**, and zero renders as `0`. Never invent a number.
- **Real typography characters**: `…` not `...`, `’` not `'`, `×` for dimensions, `→` and `›` for paths (`Settings › Profile`), `<kbd>` for keys.
- **Sentence case** for buttons and titles ("Take a look first", "Save image…"). Uppercase only in mono labels.
- **Weight 450** is allowed for big sans lines when the variable font supports it, because it reads lighter than 500 on black.
- `-webkit-font-smoothing: antialiased; text-rendering: optimizeLegibility; font-synthesis: none;`

## Label helper

```css
.label{display:inline-block;font:500 10px/1.5 var(--mono);letter-spacing:.1em;text-transform:uppercase;color:var(--tertiary)}
.eyebrow{font:700 10px/1.5 var(--ui);letter-spacing:.15em;text-transform:uppercase}
.count{font:11px var(--mono);color:var(--secondary);font-variant-numeric:tabular-nums}
.index::before{content:"[ " attr(data-n) " ]";font:11px var(--mono);color:var(--tertiary);margin-right:.6em}
```

```swift
// SwiftUI / AppKit equivalents
static func label(_ text: String, size: CGFloat = 10.5) -> AttributedString  // uppercase, mono .medium, kern size * 0.08
static func display(_ size: CGFloat) -> Font { .system(size: size, weight: .heavy, design: .default).width(.condensed) }
static func serif(_ size: CGFloat, italic: Bool = false) -> Font { .custom(italic ? "InstrumentSerif-Italic" : "InstrumentSerif-Regular", size: size) }
```

<sub>Distilled from Loocal (Geist + Instrument Serif), Peek (`Look.label`, condensed display), Midna (Inter/Geist), Onbun and tempofolio.</sub>
