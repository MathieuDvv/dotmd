# dotmd: the whole library


<!-- md/agents/house-style.md -->

# House style

## Reference captures

- [Soma](../previews/img/soma-body.jpg) · Soma · web
- [Loocal](../previews/img/loocal-paint-page.jpg) · Loocal · iOS Simulator
- [Peek](../previews/img/peek-mobile-newtab.jpg) · Peek Mobile · iOS Simulator
- [Loocal errands](../previews/img/loocal-errand-crew.jpg) · Loocal · iOS Simulator
- [Onbun](../previews/img/onbun-island-open.jpg) · onbun.app · live
- [Midna’s System widget](../previews/img/midna/system.png) · Midna · app widget preview

Design an interface that makes the user's work easy to see and act on. The default mood is quiet, tactile, and precise. A few well-placed elements should carry the whole screen. Let the product's content provide the character, then choose one authored detail that rewards a closer look. A screen should still read clearly when the imagery and motion are gone.

## Set the hierarchy before styling

Identify what the user came to accomplish, what they need to understand before acting, and what they should see after the action. Give the main object or action the strongest position, scale, and contrast. Quiet supporting information through spacing and type. Put implementation detail, long-form explanation, and occasional settings one intentional action away. Keep consequential state and recovery in view when they matter.

Group by purpose. Align related text and controls to a shared edge. Use space for the first level of separation, a hairline for the next, and a distinct surface when it marks a real change in context. A short stack can sit directly on the page. A boundary is useful when it defines a new interaction area, keeps scrolling content legible, or signals that a surface floats above the page. Let dense screens stay dense where the work benefits from comparison. Give an isolated action room when it needs attention.

Design narrow widths, landscape, and text enlargement from the same hierarchy. Let layouts reflow, wrap, or split at meaningful points. Keep the primary action reachable, and let secondary tools move to a predictable place. Use safe areas on edge-to-edge surfaces and check that software keyboards, scroll containers, and long labels leave the controls usable.

## Give each visual treatment a job

In an OLED appearance, use pure black for the canvas and raise supporting surfaces in slight steps. Keep the top edges and dividers restrained so related content can read as one surface. Reserve pronounced borders for controls, focus, and areas that need a clear edge. Use shadow to show actual elevation. In a light appearance, think paper and ink. Keep the same hierarchy and roles, adjust their contrast, and let edges carry the weight. Use the host platform's material when it contributes depth or communicates a familiar interaction.

Keep structural UI neutral. Colour earns its place by expressing content, identity, selection, or a semantic state such as an error. When content supplies an accent, choose a readable foreground and keep that accent close to the source. Keep a strong accent local so it doesn't compete with the main content or imply a status it doesn't represent. Pair status colour with a label, shape, or icon.

Match shape to purpose. A panel groups information, a chip carries a value or state, and a pill feels like something to press or hold. Share a small set of radii and use tighter inner corners when shapes nest. Make the geometry of a new control feel related to the rest of the interface. Use one expressive material or illustration where it has a reason to exist. Dots, halftone, and ASCII can provide soft texture. Keep them out of the reading area. Give decorative artwork enough room to work on its own.

## Typography and language

Use Geist or the platform's existing neutral sans for the interface. Use Instrument Serif for a headline or a moment that deserves a slower read. Italic can put emphasis on a few words when the sentence benefits from it. Keep the type system small. Distinguish headings, body text, and controls through size, weight, and spacing. Reserve monospace for code, identifiers, technical metadata, and figures where alignment matters. Use tabular numerals for changing or comparable measurements.

Write labels that name the action or destination. Use a short sentence when the state, consequence, or next step needs explanation. Keep helper copy near the control it explains. Indicate what changed after an action and what to do if it failed. Empty states should tell the user what belongs there or how to start. For missing data, use a clear unavailable state and preserve the difference between zero, loading, and unknown. Check the hierarchy with realistic copy, long names, and the languages the product supports.

## Icons and references

Start with the [dot.md icon library](../#/icons) for authored glyphs and artwork. Preserve the existing geometry of brand marks and custom assets. For common controls, use the project's established family. If the project needs a family, consider [Lucide](https://lucide.dev/icons) or [Hugeicons Stroke Rounded](https://hugeicons.com/docs/features/icon-library). Choose a consistent outline or fill style across the surface. Match apparent weight, corner treatment, and optical centering at the rendered size. Use `currentColor` for monochrome UI glyphs and give icon-only controls an accessible name. Use an actual label for unfamiliar or ambiguous actions.

Consult the [component library](../#/library/components) when an existing pattern fits the user's task. Read its linked technical guide for behavior, states, and reference material. Adapt the pattern to the actual content, platform, and layout. Let the task determine which parts of the library are relevant.

## Motion and interaction

Give movement a reason. It can show that a press registered, indicate where a surface came from, or connect two states of the same object. Respond to input immediately. Use a short settling curve for feedback, and give larger changes enough time for their relationship to be understood. Preserve continuity of position, focus, and selection when an interface moves. Keep ambient motion secondary to the work and make it pausable when it loops.

Use conventional interactions for the platform. A novel gesture can make an experience distinctive, and the action should still have a path through visible controls, keyboard input, or assistive technology where appropriate. Make focus and selection clear. Keep tap targets comfortable even if their visible glyphs are small. Under reduced motion, keep the same information and outcome through a static state or a brief change in opacity.

## Design a new component

1. **Define its job.** Write down who uses it, what input it accepts, what it shows, and how the user knows it worked. Decide which states belong inside the component and which belong to the surrounding screen.
2. **Choose the closest existing foundation.** Reuse the app's type, colour roles, spacing, icon family, controls, and motion. Start with the simplest layout that holds real content. Add a new visual treatment when it clarifies a behavior or makes an important action easier to find.
3. **Design the complete interaction.** Cover the default state, hover or focus where applicable, press, selection, and disabled behavior. Add empty, loading, success, and error states when the operation calls for them. Keep feedback near its cause. State how to recover and what input is preserved when a request fails.
4. **Give it a stable contract.** Define the slots, inputs, and events callers can rely on. Keep page-level navigation and data decisions with the page. Let the component handle its own accessibility semantics and local interaction. Introduce a variant only when it represents a recurring need.
5. **Verify it in context.** Use representative data and a real screen. Check compact and expanded sizes, keyboard and touch, focus order, contrast, long content, and reduced motion. Look for an element you can remove or combine while keeping the task understandable. Document the behavior and any deliberate deviation where the next builder can find it.

<!-- md/agents/agent-rules.md -->

# Agent rules

## References

- [Example verification and compatibility notes](../md/writing/readme.md)
- [Native renderer reference](../md/platform/swiftui-ink.md)

How to work on these projects. These rules apply on top of whatever the repository's own `CLAUDE.md` / `AGENTS.md` says. When they disagree, the repository wins.

## Build

- **Native first.** SwiftUI/AppKit on Apple platforms, Jetpack Compose (Material 3 Expressive) on Android, WPF/WinUI 3 on Windows. Use each platform's real materials (Liquid Glass on iOS/macOS 26 with a system-material fallback, Acrylic/Mica on Windows 11). Never fake them with blur and white.
- **Zero dependencies by default.** Reach for the standard library and the platform SDK first. When a capability truly needs a package (MLX, a codec, a TTS engine), pin it by version and checksum, vendor it if it ships badly, and record its licence.
- **Websites are static.** Vanilla HTML, CSS and JS with no build step unless one is unavoidable. They should be hostable as-is on GitHub Pages or Vercel.
- **Write once, render natively.** When one description drives several platforms (a screen JSON, a component kit), fix rendering bugs in the platform's renderer, never in the shared description. A new capability goes into the shared kit and **every** renderer in the same change.
- **Design follows the house system.** Read `oled`, `type`, `motion` and `voice` before touching UI. Monochrome, hairlines, colour only for meaning, reduced motion respected.

## Verify

- **Run it before you say it works.** Build, lint and test. Then launch the real app and look at the changed screen.
- **Install where the user uses it.** After each completed pass, install the updated build locally (for example `scripts/build.sh --install` for the Mac app, and build, sign and `xcrun devicectl device install app` for the paired iPhone). Keep bundle identifiers stable so it updates in place.
- **Report per device.** If one device is unavailable or its install is blocked, finish the others and name the exact blocker.
- **Pixel claims need pixels.** Don't call a page "1:1" with a design unless you rendered it at the reference viewport and compared it against the reference export. Iterate until no unexplained difference remains.
- **Test the failure paths**: missing data, sync failure, offline, empty state, reduced motion, large Dynamic Type.

## Safety

- **Secrets stay local.** Keys go in an ignored `.env` / Keychain / Secret Service. Never commit them, never bundle a server key into a shipping client, and call out any dev-only exception in the README.
- **Real user data never goes to AI in tests.** Mock live endpoints, and use labelled sample data.
- **No cloud or deploy changes** unless explicitly asked.
- **Keep old names working.** On a rename, keep bundle IDs, service names, profile folders, file formats and release repos, so existing installs, pairings and data keep working. Explain the old name once.

## Communicate

- Be concise. Say what changed, how it was verified, and what wasn't.
- When something is a trade-off or unverified on hardware, say so plainly (see `voice`).
- Prefer doing the work over proposing a plan, unless the decision is genuinely the user's.

<sub>Distilled from Peek's `AGENTS.md`, Onbun's `CLAUDE.md`, tempofolio's `createProjectPage.md` and the Soma README.</sub>

<!-- md/design/oled.md -->

# OLED

## Reference captures

- [Soma, dark](../previews/img/soma-body.jpg) · Soma · web
- [Loocal Settings](../previews/img/loocal-settings-dark.jpg) · Loocal · iOS Simulator
- [Peek tabs](../previews/img/peek-mobile-tabs.jpg) · Peek Mobile · iOS Simulator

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

<!-- md/design/paper.md -->

# Paper

## Reference captures

- [Loocal light: ink on paper](../previews/img/loocal-errand-light.jpg) · Loocal · iOS Simulator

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

<!-- md/design/type.md -->

# Type

## Reference captures

- [Instrument Serif, italic for emphasis](../previews/img/loocal-paint-page.jpg) · Loocal · iOS Simulator
- [Geist for everything else](../previews/img/loocal-settings-dark.jpg) · Loocal · iOS Simulator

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

<!-- md/design/motion.md -->

# Motion

## Reference captures

- [Chrome following the page's colour](../previews/img/page-color.gif) · Peek · README media

Motion should feel physical and short. Things settle quickly and never bounce for show. Ambient loops are slow enough that you only notice them after a while.

## Curves

```css
:root{
  --ease:  cubic-bezier(.22, 1, .36, 1);   /* default for everything: fades, slides, pops */
  --morph: cubic-bezier(.2, .85, .2, 1);   /* shape changes: island resize, radius, position */
  --spring: cubic-bezier(.3, 1.45, .45, 1); /* rare: one small overshoot for a celebratory pop */
  --exit:  cubic-bezier(.4, 0, 1, 1);      /* leaving the screen */
}
```

SwiftUI: `.snappy(duration: 0.2)` for state, `.spring(response: 0.3, dampingFraction: 0.7)` for presses.
Core Animation: `CAMediaTimingFunction(controlPoints: 0.22, 1, 0.36, 1)`.

## Durations

| What | Duration | Detail |
| --- | --- | --- |
| Press | 0.2s | scale `.96–.97`, opacity `.8–.85` |
| Hover fill / colour | 0.2s | background and colour only |
| Fade in | 0.2s | optional `translateY(4–6px)` → 0 over 0.23s |
| Slide (tabs, panes) | 0.23s | horizontal offset → 0 |
| Pop in (chips, buttons appearing) | 0.22s | from `scale(.85)`, opacity reaches 1 at 80% |
| Morph (island, sheet) | 0.42s | width, height, radius, top together on `--morph` |
| Content swap inside a morph | out 0.1–0.12s, in 0.2s with 0.06–0.09s delay | old content leaves before the shape finishes |
| Theme / background crossfade | 0.2–0.32s | animate from the *presented* colour, not the model value |
| Ambient loop | 6–26s per cycle | sway ±0.6°, globe turn 26s |

## Rules

- **Press feedback on every tappable thing.** Squeeze and dim, then release with a spring.
- **Morph, don't swap.** When a control becomes a panel, animate the container's size and radius, cross-fade the content, and keep the anchor edge fixed (`transform-origin: 50% 0`).
- **Interrupting is safe.** Start a new animation from the current presented value so nothing snaps.
- **Ambient loops are budgeted.** Cap canvas loops at 24–30 fps (`if (now - last < 33) return`), stop when `document.hidden` or the window is occluded, and stop when off-screen (`IntersectionObserver`).
- **A pause control for continuous motion.** Anything that moves for more than 5 seconds can be paused. Make the art itself the button with an `aria-label` of "Pause …" / "Play …".
- **Reduced motion means none.** Under `prefers-reduced-motion: reduce` (or `accessibilityDisplayShouldReduceMotion`), render the final frame. Use no transitions and skip the animation.
- **Speed tells state.** A looping effect can encode state through its speed: 0.6× at rest, 1× on hover, 2.4× for a moment after a click.
- **Short taps never ripple decoration.** Decorative layers react only through an explicit hook (`summon(x, y)`), never through raw pointer events that pass through controls.

## Snippets

```css
.pressable{transition:transform .2s var(--ease),opacity .2s var(--ease)}
.pressable:active{transform:scale(.97);opacity:.85}

.pop-in{animation:pop .22s var(--ease) both}
@keyframes pop{from{opacity:0;transform:scale(.85)}80%{opacity:1}to{transform:none}}

.fade-in{animation:fade .23s var(--ease) both}
@keyframes fade{from{opacity:0;transform:translateY(6px)}}

@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}html{scroll-behavior:auto}}
```

```js
// A budgeted ambient loop: 30 fps max, paused when hidden or off-screen, respects reduced motion.
function ambient(el, draw, fps = 30) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let id = 0, last = 0, visible = true, t = 0;
  const tick = now => {
    id = 0;
    if (now - last >= 1000 / fps) { t += (now - (last || now)) / 1000; last = now; draw(t); }
    schedule();
  };
  const schedule = () => { if (!id && visible && !document.hidden && !reduce.matches) id = requestAnimationFrame(tick); };
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; last = 0; schedule(); }).observe(el);
  document.addEventListener('visibilitychange', () => { last = 0; schedule(); });
  reduce.addEventListener('change', () => { draw(t); schedule(); });
  draw(0); schedule();
  return { stop() { cancelAnimationFrame(id); id = 0; visible = false; } };
}
```

<sub>Distilled from Peek's `BrowserMotion`, Soma's stylesheet, Loocal's `PressStyle`, the Onbun island and Peek's metallic rim.</sub>

<!-- md/components/notch.md -->

# Notch

## Reference captures

- [1 · Reading: just the host](../previews/img/notch-1-reading.jpg) · Peek Mobile · iOS Simulator
- [2 · Address and tab count](../previews/img/notch-2-address.jpg) · Peek Mobile · iOS Simulator
- [3 · Swiped up: options](../previews/img/notch-3-options.jpg) · Peek Mobile · iOS Simulator

All the chrome lives in one black shape that grows out of the bottom edge of the screen. It works like the camera notch turned upside down: the top corners are rounded and the two feet flare out into the edge, so the edge seems to lift into it. You don't get a toolbar or a tab bar, just the notch.

## Three states

| State | When | Shows | Size |
| --- | --- | --- | --- |
| **1 · Reading** | scrolling down a page | the host only (`en.wikipedia.org`) in a small pill | width ≤ 150, pill height 18, corner 12, flare height 10 |
| **2 · Address** | at rest, scrolling up, or tapping the pill | host in bold + page title in grey, and the tab count on a liquid-metal ring | row 48 + home-indicator clearance, corner 18, flare 22 × 16 |
| **3 · Options** | swipe up on the notch | a row of 48 pt controls above the address (back, forward, reload, copy link, files), on soft `#1c1c1c` pills | address + 48 |

Between states, the shape morphs on one spring (`Motion.notch`). The content goes in and out with a blur-fade, and the options row rises in with a blur. Haptic: `.selection` when options open.

## Gestures

| Gesture | Does |
| --- | --- |
| Tap | edit the address (it becomes the command bar, sharing the shape through `matchedGeometryEffect`) |
| Hold | Ask (AI about this page) |
| Swipe sideways | switch tabs: the page slides off the way you swiped and the next one comes in from the other side |
| Swipe up | options |
| Swipe down | put the options away, then shrink to the reading pill |

- Touches register over the controls only, never in the home-indicator strip below them. The system home gesture still owns the edge.
- Page loading shows as a hairline of light along the notch's top edge.

## Geometry

The feet stand clear of the display's corner curve: the side inset is `displayCorner × 0.6` in the address state and `× 1.15` otherwise. Maximum width is 360 with a URL and 320 without. Every corner is a smooth cubic (k = 0.55, soft = 0.62), so the turns look like a squircle rather than a circle.

```swift
struct NotchShape: Shape {
    var corner: CGFloat, flareWidth: CGFloat, flareHeight: CGFloat
    var animatableData: AnimatablePair<CGFloat, CGFloat> {
        get { AnimatablePair(corner, flareHeight) } set { corner = newValue.first; flareHeight = newValue.second }
    }
    func path(in rect: CGRect) -> Path {
        let w = rect.width, h = rect.height
        let fw = min(flareWidth, w / 4), fh = min(flareHeight, h / 2)
        let r = max(0, min(corner, (w - 2 * fw) / 2, h - fh))
        let k: CGFloat = 0.55, soft: CGFloat = 0.62
        var p = Path()
        p.move(to: CGPoint(x: 0, y: h))
        p.addCurve(to: CGPoint(x: fw, y: h - fh), control1: CGPoint(x: fw * soft, y: h), control2: CGPoint(x: fw, y: h - fh * (1 - soft)))
        p.addLine(to: CGPoint(x: fw, y: r))
        p.addCurve(to: CGPoint(x: fw + r, y: 0), control1: CGPoint(x: fw, y: r * (1 - k)), control2: CGPoint(x: fw + r * (1 - k), y: 0))
        p.addLine(to: CGPoint(x: w - fw - r, y: 0))
        p.addCurve(to: CGPoint(x: w - fw, y: r), control1: CGPoint(x: w - fw - r * (1 - k), y: 0), control2: CGPoint(x: w - fw, y: r * (1 - k)))
        p.addLine(to: CGPoint(x: w - fw, y: h - fh))
        p.addCurve(to: CGPoint(x: w, y: h), control1: CGPoint(x: w - fw, y: h - fh * (1 - soft)), control2: CGPoint(x: w - fw * soft, y: h))
        p.closeSubpath()
        return p
    }
}
```

The same path for the web:

```js
function notchPath(w, h, corner = 18, fw = 22, fh = 16) {
  fw = Math.min(fw, w / 4); fh = Math.min(fh, h / 2);
  const r = Math.max(0, Math.min(corner, (w - 2 * fw) / 2, h - fh)), k = .55, s = .62;
  return `M0 ${h}C${fw*s} ${h} ${fw} ${h-fh*(1-s)} ${fw} ${h-fh}L${fw} ${r}C${fw} ${r*(1-k)} ${fw+r*(1-k)} 0 ${fw+r} 0`
       + `L${w-fw-r} 0C${w-fw-r*(1-k)} 0 ${w-fw} ${r*(1-k)} ${w-fw} ${r}L${w-fw} ${h-fh}`
       + `C${w-fw} ${h-fh*(1-s)} ${w-fw*s} ${h} ${w} ${h}Z`;
}
```

## Rules

- Pure `#000`, on light and dark pages alike. It's a hole in the screen, not a surface.
- Text: host `600` white, title `--secondary`, ellipsis-truncated. The tab count sits in a 2 pt liquid-metal ring (see `liquid-metal`).
- Option buttons are 48 pt `#1c1c1c` capsules, and a disabled one dims its icon instead of hiding.
- The reading pill shows the host only, at `13 pt / 500`. No icons.

<sub>Distilled from Peek Mobile's `Notch.swift`. Captured in the iOS Simulator.</sub>

<!-- md/components/island.md -->

# Island

## Reference captures

- [At rest, held up by Tenaga](../previews/img/onbun-island-rest.jpg) · onbun.app · live
- [Hovered: the player](../previews/img/onbun-island-open.jpg) · onbun.app · live

A black pill that lives at the edge of the screen. At rest it shows one thing: the song that's playing, a pairing code, or just the wordmark. On hover or tap it **morphs**. Its width, height and radius animate together while the content cross-fades. Collapsing is the same morph in reverse.

## Anatomy

```
rest (232 × 48, r 25)          expanded (348 × ~190, r 26)
╭───────────────────────────╮   ╭──────────────────────────────────╮
│ ● Title           ▮▮▮     │   │ wordmark        status        –  │
╰───────────────────────────╯   │ ▢  Night Drive               ▶   │
 cover  label     activity      │    Ghost Signal                  │
                                │ 🔈 ───────────●──────    40%      │
                                ╰──────────────────────────────────╯
```

- **Rest**: a 28px round cover or glyph, a label in medium weight with tight tracking, and an activity indicator (three 2px bars) on the right.
- **Expanded**: a header row (wordmark, muted status, collapse button "–"), the content, and a footer row of small text actions.
- **Modes** live on one element as `data-mode="rest|player|menu|pairing"`. Each mode has its own size.

## Behaviour

- Rests docked at one of **eight anchors**: four corners and the midpoint of each edge. Dragging snaps it to the nearest one, it remembers the dock across launches, and it falls back to the primary display if that monitor is gone.
- Expands on hover (desktop) or tap (touch). Collapses on pointer leave, `Esc`, or the "–" button. Panels that need input (settings, connection) stay open until closed.
- Rest shows the **most important thing**. While music plays it shows the album cover, the title, and a waveform in the cover's dominant colour, or white if that colour is close to black. With nothing to show, it's an empty pill.
- Transient states (a pairing request) take over the pill as a card with one clear action and a small Decline.
- `transform-origin: 50% 0`, so it grows away from the edge it's docked to.

## Tokens

```css
.island{
  --text:#f1f1f3; --secondary:#a6a6af; --row:#161619; --control:#242429;
  background:#09090b; color:var(--text);
  border:1px solid #ffffff34; box-shadow:0 8px 30px #0006;
  overflow:hidden; contain:layout paint; font-size:12px; line-height:1.3;
}
```

## Code

```html
<nav class="island" data-mode="rest" aria-label="Island">
  <button class="rest" aria-expanded="false" aria-label="Open island">
    <span class="cover"></span><strong>Night Drive</strong>
    <span class="bars playing" aria-hidden="true"><i></i><i></i><i></i></span>
  </button>
  <div class="details">
    <header><span class="mark">dot</span><span class="status">Now playing</span><button data-close aria-label="Collapse">–</button></header>
    <div class="song"><span class="art"></span><div><strong>Night Drive</strong><small>Ghost Signal</small></div><button class="play" aria-label="Pause">❚❚</button></div>
    <div class="links"><a href="#">Library<small>Find your next app</small></a><a href="#">Guide<small>How it works</small></a></div>
  </div>
</nav>
```

```css
.island{position:fixed;left:50%;top:16px;translate:-50% 0;transform-origin:50% 0;width:232px;height:48px;border-radius:25px;
  transition:width .42s var(--morph),height .42s var(--morph),border-radius .42s var(--morph)}
.island[data-mode=open]{width:348px;height:190px;border-radius:26px}
.island .rest,.island .details{position:absolute}
.island .rest{inset:7px 9px;display:flex;align-items:center;gap:11px;text-align:left;transition:opacity .12s ease .12s}
.island .details{left:17px;right:17px;top:14px;opacity:0;visibility:hidden;transform:translateY(5px) scale(.97);transform-origin:top center;pointer-events:none;transition:opacity .1s,transform .2s}
.island[data-mode=open] .rest{opacity:0;visibility:hidden;transition-delay:0s}
.island[data-mode=open] .details{opacity:1;visibility:visible;transform:none;pointer-events:auto;transition:opacity .2s ease .09s,transform .32s var(--morph) .06s}
.cover{width:28px;height:28px;border-radius:50%;background:#ededf0;flex:none}
.rest strong{flex:1;font-weight:600;font-size:15px;letter-spacing:-.4px}
.bars{display:flex;gap:2px;align-items:center;margin-right:9px}
.bars i{width:2px;height:3px;border-radius:2px;background:#aaa}
.bars.playing i{height:10px;background:var(--wave,#dedee4);animation:lv 1s ease-in-out infinite alternate}
.bars.playing i:nth-child(2){height:5px;animation-delay:-.5s}.bars.playing i:nth-child(3){height:8px;animation-delay:-.2s}
@keyframes lv{to{height:3px}}
.details header{display:flex;align-items:center;gap:8px;height:23px}
.details .mark{flex:1;font-weight:600;font-size:15px;letter-spacing:-.4px}.details .status{font-size:9px;color:var(--secondary)}
.details header button{min-width:24px;min-height:24px;border-radius:6px;color:var(--secondary)}.details header button:hover{background:var(--control)}
.links{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:12px}
.links a{display:flex;flex-direction:column;gap:3px;padding:9px 11px;border-radius:11px;background:var(--row);text-decoration:none;font-size:11.5px}
.links a:hover{background:var(--control)}.links small{font-size:10px;color:var(--secondary)}
```

```js
const island = document.querySelector('.island');
const set = m => { island.dataset.mode = m; island.querySelector('.rest').setAttribute('aria-expanded', m !== 'rest'); };
island.addEventListener('pointerenter', e => e.pointerType === 'mouse' && set('open'));
island.addEventListener('pointerleave', e => e.pointerType === 'mouse' && set('rest'));
island.querySelector('.rest').addEventListener('click', () => set('open'));
island.querySelector('[data-close]').addEventListener('click', e => { e.stopPropagation(); set('rest'); });
addEventListener('keydown', e => e.key === 'Escape' && set('rest'));
```

### Dominant colour for the waveform

```js
// Most common colour after coarse quantisation, so a header band beats thin margins and text.
function dominant(img) {
  const c = new OffscreenCanvas(48, 16), g = c.getContext('2d'); g.drawImage(img, 0, 0, 48, 16);
  const d = g.getImageData(0, 0, 48, 16).data, b = new Map();
  for (let i = 0; i < d.length; i += 4) { const k = (d[i] >> 4) << 8 | (d[i+1] >> 4) << 4 | d[i+2] >> 4; const e = b.get(k) || [0,0,0,0]; e[0]++; e[1]+=d[i]; e[2]+=d[i+1]; e[3]+=d[i+2]; b.set(k, e); }
  const [n, r, gg, bb] = [...b.values()].sort((x, y) => y[0] - x[0])[0];
  const rgb = [r/n, gg/n, bb/n], lum = (.2126*rgb[0] + .7152*rgb[1] + .0722*rgb[2]) / 255;
  return lum < .12 ? '#ffffff' : `rgb(${rgb.map(Math.round)})`;   // near-black covers fall back to white
}
```

## Native

- **SwiftUI**: one `RoundedRectangle(cornerRadius:style: .continuous)` whose frame animates with `.spring(response: 0.42, dampingFraction: 0.86)`. Content goes in a `ZStack` with `.transition(.opacity.combined(with: .scale(0.97, anchor: .top)))`. On iOS, the Dynamic Island / Live Activity version follows the same rest → expanded split.
- **Windows (WPF/WinUI)**: a borderless, topmost, layered window with `CornerRadius` matching the pill. A visibility guard re-docks it if the OS moves it, and pauses while the user drags.

<sub>Distilled from the Onbun PC island and the onbun.app navigation island.</sub>

<!-- md/components/destination-bar.md -->

# Destination bar

## Reference captures

- [Soma: Body, Questions, Plan, on the page](../previews/img/soma-body.jpg) · Soma · web, sample data
- [Loocal: History, Chat, Settings](../previews/img/loocal-chat-dark.jpg) · Loocal · iOS Simulator
- [Loocal: the Errands set, light](../previews/img/loocal-errand-light.jpg) · Loocal · iOS Simulator

A focused app has very few places to go. The bar is **three icons on the page itself**: it has no background, border, blur or shadow, and it isn't a floating capsule. Only the selected icon gets a soft pill behind it, so the bar reads as part of the page.

## Anatomy

- Row **300 pt wide** (`min(300px, 100% − 48px)`), **54 pt tall**, centred, `justify-content: space-between`.
- Each item is **72 × 42**, radius 21, with the icon at 20 pt and stroke 1.7.
- Unselected icon: `#9a9a9a`. Selected: ink (`#161616` light / `#f4f4f4` dark) on a pill of `#efefef` light / `#1c1c1c` dark.
- Bottom: `max(4px, safe-area-bottom − 14px)`. It sits low, in the home-indicator zone, because it has no container to lift.
- The content above fades out softly before the bar (a gradient mask), rather than ending on a hard edge.

## Rules

- **Three destinations.** Need more? In Loocal's case, a second set of three: swipe the bar sideways to flip between *Chats* (History · Chat · Settings) and *Errands* (Results · Bot · Routines). Two small marks under the bar show which set you're on. The active mark stretches while you swipe, and the marks hide when you're not swiping.
- **No labels.** Each item has an accessibility label, and arrow keys, Home and End move between items (`role="tablist"`).
- **The pill moves, the icons don't.** `matchedGeometryEffect` in one namespace per set, `spring(response: .38, damping: .78)`.
- **Swipe physics.** Past 45% of the width, or a flick faster than 380 pt/s, commits the flip and carries the finger's speed. Pulling past the end rubber-bands (`60 × (1 − 1/(d/60 × .55 + 1))`). The page underneath leans along with the bar and lands on the same spring (`interpolatingSpring(duration: .48, bounce: .04)`).
- **Glyphs that react.** The drawn icons fill in when picked: the bot's eyes cut through, the clock hands tick a full turn, the chat bubble rises like a sent message, and the gear turns an eighth. Each pops once (scale .82 → 1, bouncy). See the icons page for the SVGs.
- **The double tap on the centre item** is a second action: start a fresh chat, or focus the prompt.
- Haptics: `.selection` on a change, and a light impact on a set flip.

## Web

```html
<div class="destination-bar" role="tablist" aria-label="Navigation">
  <button role="tab" aria-selected="true" aria-label="Body">…</button>
  <button role="tab" aria-selected="false" aria-label="Questions">…</button>
  <button role="tab" aria-selected="false" aria-label="Plan">…</button>
</div>
```

```css
.destination-bar{position:absolute;z-index:8;left:50%;bottom:max(4px,calc(env(safe-area-inset-bottom) - 14px));transform:translateX(-50%);
  width:min(300px,calc(100% - 48px));height:54px;display:flex;align-items:center;justify-content:space-between}
.destination-bar button{width:72px;height:42px;display:flex;align-items:center;justify-content:center;border-radius:21px;color:#9a9a9a;
  transition:background .2s ease,color .2s ease}
.destination-bar button[aria-selected="true"]{background:#efefef;color:#161616}
@media (prefers-color-scheme:dark){.destination-bar button[aria-selected="true"]{background:#1c1c1c;color:#f4f4f4}}
```

## SwiftUI

```swift
HStack {
    ForEach(tabs, id: \.self) { item in
        Button { choose(item) } label: {
            TabGlyph(tab: item, selected: item == selection)
                .frame(width: 72, height: 42)
                .background { if item == selection { Capsule().fill(Ink.fill).matchedGeometryEffect(id: "pill", in: pill) } }
                .contentShape(.capsule)
        }
        .buttonStyle(PressStyle(scale: 0.9))
        .accessibilityLabel(item.label)
        if item != tabs.last { Spacer(minLength: 0) }
    }
}
.padding(.horizontal, 24)
.frame(maxWidth: 348, minHeight: 54)
.animation(.spring(response: 0.38, dampingFraction: 0.78), value: selection)
```

## Variant: the drop

Soma's secondary nav (focus between body regions) is a row of 38 pt icons with a black **drop** under the selected one. The drop springs between items (`cubic-bezier(.3,1.45,.45,1)` over .55s). Hold the drop to lift it (scale 1.12), then slide: it follows the finger every frame, stretches with speed (`scaleX 1 + s`, `scaleY 1 − .45 s`, s ≤ .3), and releases onto the nearest item.

<sub>Distilled from Soma's `destination-bar` and `ViewNav`, and Loocal's `DestinationBar`. Captured from Soma (web) and Loocal (iOS Simulator).</sub>

<!-- md/components/model-selector.md -->

# Model selector

## Reference captures

- [The model selector expands and returns to a chat model](../previews/img/loocal-selector.gif) · Loocal · iOS Simulator
- [Crossing the brush floods the screen and reveals the painter’s page](../previews/img/loocal-paint-pour.gif) · Loocal · iOS Simulator
- [Wet paint on a picture model](../previews/img/loocal-paint-selector.jpg) · Loocal · iOS Simulator
- [The painter's page](../previews/img/loocal-paint-page.jpg) · Loocal · iOS Simulator
- [At rest on a chat model](../previews/img/loocal-chat-dark.jpg) · Loocal · iOS Simulator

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

<!-- md/components/errand-bots.md -->

# Errand bots

## Reference captures

- [The bot and its crew](../previews/img/loocal-errand-crew.jpg) · Loocal · iOS Simulator
- [Fifteen moods](../previews/img/loocal-moods.png) · Loocal · rendered in the Simulator
- [Light: ink on paper](../previews/img/loocal-errand-light.jpg) · Loocal · iOS Simulator
- [The Results destination keeps completed errands together](../previews/img/loocal-results.jpg) · Loocal · iOS Simulator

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

<!-- md/components/tool-capsules.md -->

# Tool islands

## Reference captures

- [Maps and Calendar islands in a prompt](../previews/img/loocal-chat-dark.jpg) · Loocal · iOS Simulator
- [What a Maps island brings back](../previews/img/loocal-map-widget.jpg) · Loocal · iOS Simulator

The page is monochrome, and the islands are where the colour lives. A tool, connector or attachment becomes a small capsule *inside* the prompt, between words, so you can say where it matters: "find a quiet café ⟦Maps⟧ that doesn't clash with ⟦Calendar⟧". The model reads them by name.

They are **not flat tints**. Each island is a little rounded object, lit like an app icon (a gloss across the top, shade gathering underneath, a lit upper rim and a darker lower one), with a miniature scene of its app painted edge to edge under the name.

## Scenes and colours

Gradient stops run top to bottom, with no outline.

| Island | Stops | Scene |
| --- | --- | --- |
| Maps | `#7BDD72 → #34B556` | a scrap of street map: land, a park, the sea on the right, streets, a highway, a red pin |
| Calendar | `#FF6F61 → #E5302A` | a ruled page with a red top edge and today's date fading off the end |
| Reminders | `#FFB24A → #FF7A1C` | faint rules and the three coloured list dots |
| Web | `#5BBDFF → #1A73F0` | Safari blue with a globe's meridians showing through |
| Clipboard | `#BE96FF → #7D4AEA` | lavender with two copied sheets stacked at the end |
| Files | `#FFE07A → #F6C12E` | a notepad: yellow top, ruled paper below |
| Photos | `#FFB86B → #FF5E8E → #A86DFF` | a tilted instant print of the actual photo |
| Wikipedia | `#F7F7F7 → #DCDCDC` | an encyclopedia page with faint lines of text |
| MCP | `#5ADBCB → #14968F` | a deep teal circuit board |
| Translate | `#938CFF → #4F46E5` | letters from other scripts floating behind |
| Integrations | the app's own colours (Claude `#E69476 → #C8613C`, GitHub `#3A424B → #161B22` …) | the app's mark along the end |

## Rules

- **Inline and atomic.** In storage it's a marker, `⟦id⟧`. On screen it's an image attachment, so the same capsule renders in the text field, in sent messages and in chips. Backspace removes it whole, and long-press drags it elsewhere in the text.
- **Readable over busy art.** A soft glow sits behind the name, and there's room at the end for part of the scene to show (the date, the dots).
- **Scope = this message.** Deleting an island turns the tool off. Nothing persists silently.
- **Typed words can become islands.** A recognised tool name in the draft is tappable and turns into its island.
- **Attachments float above the prompt.** Their island in the text *points* to them.
- **Results come back as widgets** right after the reply's first paragraph: a map with numbered places and distances, a calculation, a translation.
- **Fold the plumbing.** Tool calls collapse to one grey line, "Used 2 tools", or a live "Reading your calendar ›" while running, which opens to show each step and its sources.

<sub>Distilled from Loocal's `Islands.swift` and `IslandArt.swift`. Captured in the iOS Simulator (demo mode).</sub>

<!-- md/components/command-bar.md -->

# Command bar

## Reference captures

- [⌘K over GitHub](../previews/img/command-bar.gif) · Peek · README media
- [Quick Peek from any app](../previews/img/quick-peek.gif) · Peek · README media

A floating charcoal rectangle holds one search pill, one continuous list, and a quiet line of keyboard hints. The captures on this page show the actual Peek command bar and Quick Peek. Press **⌘K** on the [dot.md component page](../#/command-bar) to try the site implementation.

## Anatomy

| Element | Implementation |
| --- | --- |
| Panel | A floating rectangle around 640 px wide on desktop, with continuous 20 px corners, a charcoal surface, a hairline edge, and a soft shadow. Leave room around it on narrow screens. |
| Search pill | Inset 8 px across the top. Use a quieter raised fill, a 48 px height, and fully rounded ends. Place a globe on the left, the single-line field in the middle, and a 32 px Run button with an upward arrow and a chrome ring on the right. |
| Results | One list, with no visible section headings or badges. Use a small leading glyph and a single line of text, truncated if needed. The selected row has a lighter charcoal fill and rounded corners. Keep the row height around 36 px. |
| Footer | Put `↑↓ Select`, `↵ Run`, and `esc Close` at the bottom. Use small type with slightly stronger key symbols. In dot.md, the Escape hint reads **Clear** while the field contains a query. |

The dark Peek capture gives approximate fills of `#1c1c1e` for the panel, `#252527` for the input capsule, and `#2b2b2e` for the selected row. Keep the metallic treatment on Run so the search field and results can stay matte.

## Behaviour

| Key | Action |
| --- | --- |
| <kbd>⌘</kbd><kbd>K</kbd> or <kbd>Ctrl</kbd><kbd>K</kbd> | Open the palette and focus the search field. |
| <kbd>↑</kbd> <kbd>↓</kbd> | Move the selection, wrapping at either end. |
| <kbd>Enter</kbd> | Run the selected result. The arrow button does the same thing. |
| <kbd>⌘</kbd><kbd>Enter</kbd> | Open a matching destination in a new tab. |
| <kbd>Esc</kbd> | Clear the field, then close when it is empty. |
| <kbd>/</kbd> | Focus the page search when no field is focused. |

- A typed query produces a web-search result, followed by relevant local matches. In dot.md, those matches come from guides, icons, and recently opened pages.
- A supported calculation or conversion appears inline above the search result.
- Selecting the current page closes the palette and leaves the page in place.
- Update local results as the user types. Keep focus in the field and use the active result to communicate selection to assistive technology.

<sub>Based on Peek’s `CommandBar.swift` and the real Peek and Quick Peek captures.</sub>

<!-- md/components/agents-popover.md -->

# Agents popover

## References

- [Peek’s Agents toolbar glyph](../icons/peek/agents.svg)
- Native sources: `AgentsView.swift` and `AgentMonitor.swift`.

Coding agents run in terminals you can't see. The browser shows them in one small place: a **pill in the toolbar**, present only while agents are running, which opens a **360 pt popover**, one row per session.

## Anatomy

- **Header**: "Agents" (13 semibold) and "Running on this Mac" (11, secondary), with 10 pt of space before the list.
- **Row** (radius 8, continuous), padding 7 / 8:
  - a **7 pt status dot**: green = working (pulses, opacity 1 ↔ .35 over 0.9 s, autoreverse), orange = waiting for you, tertiary grey = idle
  - **title**: the session's own title, 12.5 semibold, truncated
  - **meta**: `Claude Code · project-folder · Working · 2 min ago`, 11 secondary
  - **last 3 steps**, newest first, 11.5. The first is in label colour and the others are tertiary: "Edit Tab.swift", "Run swift build", "Search for LittlePeek"
- **Footer** (11, tertiary): the state of the browser's MCP server. "Peek MCP is off · turn it on in Settings › AI to share tabs", "Peek MCP is on · no agent connected yet", or "Using your tabs: Claude Code".
- Hover: `label colour @ 6%` behind the row. Click: reveal the project folder in Finder.

## Behaviour

- Watches only while AI is on and the pill is wanted. It checks every few seconds and re-reads a transcript only when the file has changed.
- It reads the **end** of each transcript (Claude Code JSONL, Codex rollouts) to get the title, folder, latest tool calls and whether the task is complete. Tool calls are turned into short verb phrases.
- A transcript that has been untouched for a while means the session is open but idle.
- The "2 min ago" keeps counting while the popover is open (20 s timer).
- Accessibility: each row is a button labelled "title, kind, state. activity".

## Rules

- Show nothing when nothing is running. No empty pill.
- Never more than three steps per row, and plain verbs, not raw JSON.
- Colour is status only (green, orange, grey). Everything else is system label colours.

<sub>Distilled from Peek's `AgentsView.swift` and `AgentMonitor.swift`.</sub>

<!-- md/components/liquid-metal.md -->

# Liquid metal

## Reference captures

- [Metal rims on the tabs screen](../previews/img/peek-mobile-tabs.jpg) · Peek Mobile · iOS Simulator
- [Quick Peek's metal send button](../previews/img/quick-peek.gif) · Peek · README media

Liquid metal with a few brutalist edges. A control is a **black face** (`#202020 → #000000`, top to bottom) inside a **2px rim of flowing chrome**. Bright and dark bands drift at an angle, with faint red and blue fringes like light splitting on polished steel. The rim is the only shiny thing on the screen.

## Rules

- **One per view.** Use it for the send button, the primary action, the profile pass or the active pane. Everything else stays matte.
- **Speed tells state.** The rim flows at `0.6` at rest, `1` on hover, and surges to `2.4` for ~600ms after a click before easing back.
- **Face dips when pressed.** Scale the face (not the rim) to `.94`, and send a soft white ripple out from the click point.
- **Icon is white**, 1.7px stroke, centred.
- **Inactive panes dim the rim** (`intensity .35`) instead of removing it, so layout never shifts.
- Only the edge strip is drawn. A large pane costs no more than its outline.
- Pause it when the window is hidden or occluded, and freeze it on a still frame under reduced motion.

## CSS version

A conic chrome gradient rotating behind a masked ring, plus two offset hue fringes. It's close to the Metal shader and runs anywhere.

```css
@property --a { syntax: '<angle>'; inherits: false; initial-value: 0deg; }

.metal{position:relative;display:grid;place-items:center;width:52px;height:52px;border-radius:50%;
  background:linear-gradient(#202020,#000);color:#fff;border:0;cursor:pointer;isolation:isolate;
  --speed:6s; transition:transform .2s cubic-bezier(.22,1,.36,1)}
.metal::before,.metal::after{content:'';position:absolute;inset:-2px;border-radius:inherit;padding:2px;z-index:-1;
  -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;
  animation:flow var(--speed) linear infinite}
.metal::before{background:conic-gradient(from var(--a),#fff,#9a9da3 12%,#f4f5f7 22%,#2a2b2e 34%,#d6d8dc 46%,#55585e 58%,#fff 70%,#3a3b3f 84%,#fff)}
.metal::after{background:conic-gradient(from calc(var(--a) + 8deg),#ff3b3000 0 30%,#ff3b3055 34%,#0000 38% 62%,#0a84ff55 66%,#0000 70%);mix-blend-mode:screen}
.metal:hover{--speed:3.6s}
.metal.surge{--speed:1.5s}
.metal:active{transform:scale(.94)}
@keyframes flow{to{--a:360deg}}
@media (prefers-reduced-motion:reduce){.metal::before,.metal::after{animation:none}}
```

```js
// Surge for a moment after a click, then settle back to the hover/rest speed.
document.querySelectorAll('.metal').forEach(b => b.addEventListener('click', () => {
  b.classList.add('surge'); clearTimeout(b._t); b._t = setTimeout(() => b.classList.remove('surge'), 600);
}));
```

## Native

On macOS and iOS this is a Metal fragment shader (a port of Paper Shaders' *liquid metal*, the version used by Hyperiux's Metallic Button, MIT). Simplex-noise bands are mapped through a chrome ramp, with the R and B channels sampled at slightly offset positions to get the fringes. It's drawn into a `CAMetalLayer` covering only four strips along the rounded edge, driven by a `CADisplayLink`, and the link is invalidated when the view leaves its window. Parameters: `cornerRadius`, `rimWidth = 2`, `patternSize` (fixed for big panes so band density stays constant), `speed`, `intensity`, `time`.

On iOS 26 / macOS 26, combine it with the system **Liquid Glass** button on surfaces that already use glass, and fall back to a system material on older versions.

<sub>Distilled from Peek's `MetallicRim`, `MetallicButton` and Profile ticket.</sub>

<!-- md/components/dither.md -->

# Dither

## Reference captures

- [Peek's new tab globe](../previews/img/new-tab.gif) · Peek · README media
- [The same globe on the phone](../previews/img/peek-mobile-newtab.jpg) · Peek Mobile · iOS Simulator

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

<!-- md/components/ascii-field.md -->

# ASCII field

## Reference captures

- [Soma's sign-in, an ASCII shark in the water](../previews/img/soma-login.jpg) · Soma · web
- [The quiet ocean behind Questions](../previews/img/soma-questions.jpg) · Soma · web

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

<!-- md/components/pass-card.md -->

# Pass card

## Reference captures

- [Settings › Profile](../previews/img/profile.png) · Peek · README media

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

<!-- md/components/body-3d.md -->

# 3D body

## Reference captures

- [Rotate the body, zoom into Blood oxygen and swipe to the next measurement](../previews/img/soma-body.gif) · Soma · iOS Simulator Safari, sample data
- [The 3D body and the daily summary](../previews/img/soma-body.jpg) · Soma · web, sample data
- [The Blood oxygen measurement panel](../previews/img/soma-metric.jpg) · Soma · iOS Simulator Safari, sample data

One body, one summary, one conversation. The home screen of a health app is **you**: a faceted, low-poly human in graphite on black (white on white in light mode), wearing a single dark wristband where the watch is. Data lives on the body, not in cards.

## Anatomy

- **Status line**: wearable battery (`▭ 82%`) on the left, the settings gear on the right.
- **Date**, small and underlined, then the **summary**: one paragraph in large text ("You slept 7h 42m. Your resting heart rate is 58 bpm, a little lower than last week."). Nothing else on the page.
- **The body** fills the right side, cropped by the screen edge, with small grey **points** on regions that hold measurements.
- **ASCII ocean** behind everything at low opacity (see `ascii-field`).
- **Destination bar** at the bottom (see `destination-bar`). With *Focus shortcuts* on, a second row of icons sits above it on a black capsule with a white drop: Home, Sleep, Heart, Health, Effort and Device.

## Interaction

| Gesture | Does |
| --- | --- |
| Drag | turns the body around its vertical axis, with inertia |
| Pinch / scroll | zooms. Zooming into any region hides the overview summary |
| Tap a region or point | flies the camera to a close-up, and the summary becomes a **measurement panel** |
| Swipe the panel | next measurement for that region (page dots show how many) |
| Double-tap / "× All of you" | back to the whole body |

## Measurement panel

`× All of you` (back), the measurement name ("Blood oxygen"), a **big number** with a small unit (`98 %`, `14.2 br/min`), a thin **teal sparkline** of recent nights, a one-line plain explanation ("Average SpO₂ during your main sleep."), and page dots.

## Rules

- **Missing stays `—`, zero stays 0**, and source timestamps stay visible.
- The body is an illustration, not a diagnosis. You choose the male or female body at onboarding (see `onboarding`), and only the illustration changes.
- The camera always eases in (expo-out, ~0.8 s) and never cuts.
- One accent only, the teal of the sparkline, used for data and nothing else.

## Build notes

Three.js scene with a baked, static, normalised low-poly mesh (a CC-BY planar human rig, relaxed arm pose, white materials) lit from the top left so the facets read. Rotation is clamped to the Y axis. Region hit-testing uses named mesh groups. The wristband is a separate dark mesh. Credit the model in Settings.

<sub>Distilled from Soma (`Body.tsx`, `App.tsx`, `styles.css`). Captured live (web, sample data) and in iOS Simulator Safari.</sub>

<!-- md/components/composer-trays.md -->

# Composer trays

## Reference captures

- [Open Attach, pick the Maps connector, then hold Send to reveal the persona choices](../previews/img/loocal-trays.gif) · Loocal · iOS Simulator
- [Photos, Camera, Files and Connectors](../previews/img/loocal-attach-tray.jpg) · Loocal · iOS Simulator
- [The connector picker](../previews/img/loocal-connectors-tray.jpg) · Loocal · iOS Simulator
- [The persona capsule unrolls from Send](../previews/img/loocal-persona-capsule.jpg) · Loocal · iOS Simulator
- [The composer at rest before opening a tray](../previews/img/loocal-new-chat.jpg) · Loocal · iOS Simulator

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

<!-- md/components/live-activity.md -->

# Live Activity

## Reference captures

- [The sleeping pebble in the compact island](../previews/img/loocal-island-sleep.png) · Loocal · rendered in the Simulator

When Loocal works in the background (a reply, an errand, a model download), it lives in the **Dynamic Island**. The compact island is a black capsule with two marks and nothing else:

- **Leading**: the **loop mark** (Loocal's writing loop), stroked 1.6 pt in white.
- **Trailing**: the **errand bot** in white. It works with pill eyes while busy and **sleeps** when it's done and waiting for you: closed eyes (‿ ‿) and a small bold rounded "z" at its shoulder that drifts up and fades on each beat of the activity (three steps, the third at 55% opacity).

## Rules

- One colour on black. The island is part of the hardware, so it gets no tint.
- The state is the face. The sleeping bot replaces a "Done" label, so there's no extra text in the compact view.
- The expanded view repeats the same two marks with one line of text (the errand's title) and one action (Open).
- Use the same pebble geometry as in the app (see `errand-bots`). The sleeping pebble is drawn in a square, at 80% scale, in the bottom-left corner, leaving room for the "z".

## Geometry

```swift
// The compact island while paused, as rendered at 3×.
HStack {
    LoopMarkShape().stroke(.white, style: StrokeStyle(lineWidth: 1.6, lineCap: .round, lineJoin: .round)).frame(width: 22, height: 11)
    Spacer()
    SleepingPebble(drift: beat).frame(width: 18.4, height: 18.4)
}
.padding(.horizontal, 10)
.frame(width: 230, height: 37)
.background(Color.black, in: .capsule)
```

The sleeping pebble is also in the icons library as `loocal/pebble-asleep`.

<sub>Distilled from Loocal's `IslandActivity` extension and `IconRender.sleep()` (rendered in the Simulator with `-renderSleep`).</sub>

<!-- md/components/metal-nav.md -->

# Metal pill nav

## Reference captures

- [The native Settings navigation with Profile selected](../previews/img/profile.png) · Peek · README media
- [Peek Mobile’s tab, private, history and downloads switcher](../previews/img/peek-mobile-tabs.jpg) · Peek Mobile · iOS Simulator

Section navigation for menus and settings. It's a **capsule of tabs**, each with an icon and a short label. The chosen tab sits on the send button's material: a **dark face inside a ring of liquid metal** (see `liquid-metal`). Changing tab is the show: the metal pill **glides** across, the metal **runs fast** while it moves, and it **surges** as it lands before settling back to its slow flow.

## Anatomy (Mac settings)

- Capsule **40 pt** tall, 4 pt inset, continuous corners, a 0.5 pt hairline border, centred at the top of the page.
- Tabs: icon (Peek's own set) and label. White on the metal pill, quiet grey otherwise. Profile (ticket), General (hex gear), Browsing (tab), Privacy (shield), AI (sparkles), Sync (phone).
- Selection: radius = (40 − 8) / 2, a `#202020 → #000` face, a 1.75 pt rim, rim speed 0.5 at rest.
- Below it, **mono uppercase section labels** (a small brutalist touch) head each group of settings.

## Anatomy (mobile tabs screen)

- A black capsule at the top left: **Tabs** (folder icon and label) on the metal pill, then icon-only Private (glasses), History (clock) and Downloads.
- A separate round metal button on the right for Settings.
- Below: the open tabs as cards with metal rims and mono uppercase hosts, a "+ New tab" capsule and a round metal ⌄ to close.

## Behaviour

- Click or tap to move. The pill animates its frame on the default spring, and the rim's `speed` goes to ~2.4 during the move and eases back to 0.5 after landing.
- Arrow keys move between tabs (`role="tablist"`).
- Reduced motion: the pill jumps and the metal stays still.

<sub>Distilled from Peek's `SettingsNav.swift` and Peek Mobile's `TabsScreen.swift`. Captured in the iOS Simulator.</sub>

<!-- md/components/midna-desktop.md -->

# Midna desktop

## Reference captures

- [Clock · wide](../previews/img/midna/clock.png) · Midna · app widget preview
- [Clock · compact](../previews/img/midna/clock-compact.png) · Midna · app widget preview
- [Calendar · wide](../previews/img/midna/calendar.png) · Midna · app widget preview
- [Calendar · compact](../previews/img/midna/calendar-compact.png) · Midna · app widget preview
- [System · wide](../previews/img/midna/system.png) · Midna · app widget preview
- [System · compact](../previews/img/midna/system-compact.png) · Midna · app widget preview
- [Network · wide](../previews/img/midna/network.png) · Midna · app widget preview
- [Network · compact](../previews/img/midna/network-compact.png) · Midna · app widget preview
- [Focus · wide](../previews/img/midna/focus.png) · Midna · app widget preview
- [Focus · compact](../previews/img/midna/focus-compact.png) · Midna · app widget preview
- [Storage · wide](../previews/img/midna/storage.png) · Midna · app widget preview
- [Storage · compact](../previews/img/midna/storage-compact.png) · Midna · app widget preview
- [Battery · wide](../previews/img/midna/battery.png) · Midna · app widget preview
- [Battery · compact](../previews/img/midna/battery-compact.png) · Midna · app widget preview

Midna is a macOS-flavoured desktop layer on Windows 11, built in WPF and WinUI 3, with Fluent glyphs and Acrylic. It has three surfaces: the **menu bar**, the **dock** and **widgets**.

## Menu bar

- **Transparent**, on every display, with white text and a soft text shadow so it reads over any wallpaper (a contrast check flips it dark on bright walls). A compact height is an option.
- **Left**: the menu mark (choose Windows, **Midna**, **Rupee**, Power or Apple), then the **bold application name** (the counterpart of the app menu on macOS), then the foreground app's own menus where Windows exposes them.
- **Right**: hidden-tray viewport, a › overflow chevron (Ctrl-drag to rearrange, and the tray collapses again when idle), the tray icons, battery (percentage and glyph), Search (⌘-style magnifier), the **Rupee gem**, and the clock / Control Center.
- **Rupee gem**: the hexagonal Rupee glyph in white with a **sheen gradient** that travels across it, and a small pulse while the agent works. Dots under it show running errands.
- **Pills**: hovering an item shows a pill behind it. The pill stays hit-testable even when visually transparent, and its alpha fades in and out without losing its hue.
- Hides on a fullscreen display and returns on exit. It uses GlazeWM gaps when present and AppBars otherwise.

## Dock

- A floating **Acrylic** plate 66 dip tall, tinted toward the system accent (`GlassTint`), at the bottom centre of the primary display, with optional auto-hide.
- Pins and **groups** (a frosted squircle showing up to four member icons), running indicators, **window previews** on hover (← → Enter), the **Downloads** stack (24 most recent), and the **Recycle Bin**. The bin artwork is drawn as vectors, frosted glass with ribs and a rim, with a "full" state that shows paper.
- Apps without artwork get a **tile**: a coloured squircle (radius 22.5% of size) with a light-to-dark gradient and a white Fluent glyph.

## Widgets

Glass cards in two sizes, **wide** (~260 × 108) and **compact** (~80 × 80): Clock (analog), Calendar, System (CPU % with a live chart on a grid), Network, Focus timer, Storage and Battery. Each has a big tabular number, a small label in the widget's accent and a chart drawn on a faint grid. Frames are optional (baroque, beaded gallery). They can live on the dock or on the desktop, and up to two can show on Midna's lock screen.

## Rules

- Follow the system: dark or light, the accent colour, high contrast (every brush falls back to system colours).
- Use real materials (Acrylic, Mica) and never fake them with blur.
- Keyboard first: Win + Space for search, Win for the Midna menu, Space for Quick Look.

<sub>Distilled from Midna's `MenuBar.cs`, `Dock.cs`, `Icons.cs`, `BrandGlyphs.cs`, `Theme.cs` and the widget catalog. Widget images are Midna's own `Assets/WidgetPreviews`.</sub>

<!-- md/components/new-tab.md -->

# New tab

## Reference captures

- [The search capsule and Ask / New tab menu](../previews/img/peek-mobile-newtab.jpg) · Peek Mobile · iOS Simulator
- [The desktop globe and central search field](../previews/img/new-tab.gif) · Peek · README media

Almost nothing. There's **a globe, a caret and your bookmarks**, and it's still the most powerful field in the app: typing goes to search, to a URL, or to Chat.

## Mac

- **Background**: a vignette. Dark mode is a soft charcoal middle sinking to true OLED black at the edges. Light mode is a near-white middle warming to soft orange. The top fades fully into the edge colour so the tab and toolbar above flow into the page (see `page-color`). Private windows are flat black with no glow, plus one line saying nothing here is kept.
- **The globe**: the dithered chrome sphere (see `dither`), turning once every 26 s.
- **The caret**: a bare blinking caret in the middle. There's no box, no placeholder and no "Search Google". Clicking anywhere on the empty page keeps focus in the field.
- **Typing** opens the command bar's suggestions in place: a web search, open tabs, history and an "Ask Chat" line (see `command-bar`).
- **Bookmarks** along the top: favicon tiles with truncated titles.

## Mobile

- The same globe, smaller, above a **search capsule** ("Search or enter address", magnifier in a dark disc on the left, metal-ringed ↑ on the right).
- A floating **menu card** above the field with two rows: ✦ **Ask** and + **New tab**, on a `#232325` card with a 1 px hairline divider.
- The keyboard comes up at once. Dismissing it leaves the globe centred.

## Rules

- No logo, no tiles grid, no news. The page waits for you.
- One field, three destinations: search, address and Ask. Never three boxes.
- The globe is decoration. It's `aria-hidden` and pauses with reduced motion.

<sub>Distilled from Peek's `NewTabView.swift` (Mac) and `NewTabView.swift` (Peek Mobile). Captured from Peek's README media and the iOS Simulator.</sub>

<!-- md/components/onboarding.md -->

# Onboarding

## Reference captures

- [The body picker with the male illustration](../previews/img/soma-onboard-male.jpg) · Soma · web, sample data
- [The same step with the female illustration](../previews/img/soma-onboard-female.jpg) · Soma · web, sample data
- [Welcome and progress](../previews/img/soma-onboard-1.jpg) · Soma · web, sample data
- [Notification and data consent choices](../previews/img/soma-onboard-consent.jpg) · Soma · web, sample data

Four steps lead into home with a dissolve. Soma saves the body and data choices when you tap **Begin**.

| Step | Headline | Content |
| --- | --- | --- |
| 1 | **Welcome.** | One line: "Soma turns your wearable into one summary, one body and one conversation. Nothing to set up." |
| 2 | **Which body feels like you?** | The 3D body, large. **Male** / **Female** pills swap the model live. "Only the illustration changes. Your measurements stay the same, and you can switch in Settings." |
| 3 | **Before we start.** | Notifications toggle, a required consent checkbox (what is sent, to whom, why) and an optional one for third-party AI. Continue stays disabled until the required box is ticked. |
| 4 | **That’s all there is.** | Three gesture tips (Tap, Drag and pinch, Ask) and the **Begin** button. |

## Anatomy

- **Progress**: four short segments centred at the top. Done steps are white, the current one is longer, and future ones are grey. There's a back arrow on the left from step 2.
- **Headline**: Instrument Serif-style serif, ~44 px, sentence with a full stop.
- **Body copy**: one paragraph in secondary grey.
- **Continue**: a full-width capsule, 56 px tall, black with a hairline and a soft glow, the label left-aligned and → on the right.
- **Background**: the ASCII ocean (see `ascii-field`) in a different hue per step, faint.

## Rules

- One decision per screen, and every choice can be changed later (say where).
- Consent is explicit, named and specific. It's never pre-ticked or bundled.
- Save body and data choices at the last step. Turning on notifications can open the system permission prompt immediately.
- Exit with a dissolve into the home screen, not a slide.

<sub>Distilled from Soma's `Onboarding.tsx`. Captured live (web, "Replay onboarding" in Settings).</sub>

<!-- md/components/onbun-kit.md -->

# Onbun app kit

## Reference captures

- [A landscape app with a side rail, split panes and a volume slider](../previews/img/onbun-layout.jpg) · onbun.app · live, cropped from the layout viewer
- [Phone layout, component tree and inspector in the layout viewer](../previews/img/onbun-viewer.jpg) · onbun.app · live
- [App store categories and bundles](../previews/img/onbun-store.jpg) · onbun.app · live
- [App covers and discovery filters](../previews/img/onbun-store-apps.jpg) · onbun.app · live

An Onbun app runs on the PC. The phones **only draw** its `ui/screen.json` with native components, so an app is written once for every phone. When something looks wrong on one phone, fix that phone's renderer. When the format can't express something, add a component to the kit and implement it in **both** renderers.

## A screen

```json
{
  "type": "screen", "title": "Hello", "chrome": "fullscreen", "accent": "teal",
  "state": { "query": "" },
  "bar": {
    "leading":  [{ "type": "label", "text": "$pc", "symbol": "desktopcomputer", "glass": true, "shape": "capsule", "padding": [0, 14], "height": 42 }],
    "trailing": [{ "type": "button", "variant": "glass", "symbol": "plus", "action": { "command": "add", "value": 1 } }]
  },
  "body": { "type": "scroll", "children": [
    { "type": "each", "items": "$items", "as": "item",
      "template": { "type": "row", "title": "$item.title", "subtitle": "{{item.created|age}}", "accessory": "chevron",
                    "action": { "cover": "detail", "params": "$item" } } } ] },
  "covers": { "detail": { "body": { "type": "text", "text": "$params.title", "style": "title2" } } }
}
```

- **Bindings**: `"$items"`, `"$item.title"`, `"{{count}} hellos"`, and operators such as `{"if": [{"gt": ["$count", 0]}, "Some", "None"]}`.
- **Screen state** (`$ui.name`) holds what only the phone cares about, changed with `set` / `toggle`.
- **Actions**: `command` (to the backend), `sheet`, `cover`, `dismiss`, `open`, `set`, `haptic`. A list runs in order, and a failing command runs its `onError`.
- **Optimistic updates**: set a variable, send the command, clear it, and show `{"coalesce": ["$ui.pending", "$saved"]}`.

## Components

| Kind | Components |
| --- | --- |
| Layout | `stack`, `layers`, `split` (two panes in landscape, stacked or hidden in portrait; `ratio` 0.2–0.8), `scroll`, `grid`, `list`, `section`, `card`, `each`, `if`, `pager`, `spacer`, `divider` |
| Content | `text`, `label`, `symbol`, `image`, `gallery`, `video`, `media`, `badge`, `stat`, `progress`, `gauge`, `chart`, `avatar`, `row`, `comment`, `empty`, `lyrics`, `clock`, `web` |
| Controls | `button`, `pill`, `menu`, `toggle`, `slider`, `scrubber`, `stepper`, `picker`, `field`, `link` |

## Design rules

- **Glass only floats.** `"glass": true` / `"variant": "glass"` (Liquid Glass on iPhone, a tonal surface on Android) is used only for floating controls in the bar and over media. Content sits on flat `card` and `section` surfaces.
- **Landscape first.** The phone is a control surface on its side. Use `split` for two panes, with a side rail of icon buttons for sections.
- `chrome: "fullscreen"` gives the app the whole content area down to the edge. Scrolls run under it, and backgrounds reach it while controls stay inside the margin.
- `height: "screen"` with `snap` makes paging cards.
- Components keep each platform's own look. Layout rules (stacks, frames, `fill`, edges) behave the same on both.

## The PC island part

An app can add a part to the PC island (see `island`): the resting pill shows the most important part (while music plays, the cover, title and a waveform in the cover's colour), and the expanded island lists one card per app.

## App store

- Header "Apps for *your island.*" in serif, then a mono subline and a "Publish an app ↗" link.
- **Categories**: square dark cards with a hairline, a mono count ("03 APPS"), a rubber-hose illustration in white line art with gloved hands, the name, and ↗.
- **Bundles**: a wide carousel card ("Audio essentials": three apps with glyph tiles, "View bundle"), with pause / ← / → and a `01 / 03` counter.
- **Explore**: a big search capsule with `/`, filter pills (All apps, Default apps, More developer apps, Made by users), and coloured app covers with an illustration and a mono `DESKTOP / 02` label.

## Try a layout

The layout viewer (onbun.app/viewer) renders any `screen.json` in the browser at phone sizes with outlines, an inspector, the component tree, mock data and the activity log. Native fonts, symbols and controls differ on phones.

<sub>Distilled from Onbun's `docs/apps/README.md` and `components.md`. Captured live on onbun.app (viewer and app store).</sub>

<!-- md/components/page-color.md -->

# Page colour

## Reference captures

- [The active tab and browser chrome follow the page’s colour](../previews/img/page-color.gif) · Peek · README media

The chrome **is** the page's header. As you switch tabs or scroll, the **active tab**, the **address row** and the **container** around the page change together to the colour the site paints at its top edge. The tab then looks like it grew out of the page.

## How the colour is found

1. **Ask the page.** A small script in an isolated world samples the elements painted along the top 36 px. It composites their background colours and opacities, counts each resulting colour, and returns the most common one if at least five samples agree.
2. **Fall back to `theme-color`.** It uses the first `<meta name="theme-color">` whose `media` matches and that's at least 94% opaque.
3. **Fall back to pixels.** When gradients or images make the answer uncertain (six or more uncertain samples), it snapshots a 96 × 36 strip of the rendered page and takes its **dominant** colour (the most common after coarse 4-bit quantisation, so a header band beats thin margins, text and logos).
4. **Stay current.** A `MutationObserver` watches class, style, theme and colour-scheme attributes. Clicks, scrolls, `pageshow`, resizes and the system appearance re-sample. Updates are debounced to 55 ms, with a second pass 280 ms later for transitions.

## Rules

- **No colour, no guess.** Without a confident answer the chrome stays the neutral container grey (like an empty tab), never a random tint.
- **Text follows contrast.** Black or white, whichever wins by WCAG contrast. One-colour favicons take the tab's text colour so they never disappear, and square logos become small tiles.
- **Animate from what's shown.** The change cross-fades in 0.2 s from the *presented* colour, so quick tab switches never snap.
- **Peek's own pages** (the new tab, answers) use the page's edge colour, true black in dark mode and white in light, so the chrome flows into them.
- **Chat open** turns the chrome back to grey: the panel isn't the page.

## Core

```js
// Most common painted colour along the top edge; '' when unsure.
function headerColor() {
  const counts = new Map(); let uncertain = 0;
  for (let x = 8; x < innerWidth; x += innerWidth / 24) {
    const stack = document.elementsFromPoint(x, 18); let rgb = [0, 0, 0], remaining = 1;
    for (const el of stack) {
      const s = getComputedStyle(el); if (+s.opacity === 0) continue;
      if (s.backgroundImage !== 'none' && remaining > .1) { uncertain++; break; }
      const [r, g, b, a = 1] = s.backgroundColor.match(/[\d.]+/g).map(Number), alpha = remaining * +s.opacity * a;
      rgb = rgb.map((c, i) => c + [r, g, b][i] * alpha); remaining -= alpha; if (remaining < .02) break;
    }
    if (remaining > .07) continue;
    const hex = '#' + rgb.map(c => Math.round(c / (1 - remaining)).toString(16).padStart(2, '0')).join('');
    counts.set(hex, (counts.get(hex) || 0) + 1);
  }
  if (uncertain >= 6) return '';
  const best = [...counts].sort((a, b) => b[1] - a[1])[0];
  return best && best[1] >= 5 ? best[0] : document.querySelector('meta[name="theme-color"]')?.content || '';
}
const textOn = hex => { const [r, g, b] = hex.match(/\w\w/g).map(h => parseInt(h, 16) / 255).map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); const L = .2126 * r + .7152 * g + .0722 * b; return (L + .05) / .05 >= 1.05 / (L + .05) ? '#000' : '#fff'; };
```

<sub>Distilled from Peek's `PageScripts.swift` (header colour observer), `Tab.swift` and `Colors.swift`.</sub>

<!-- md/components/personas.md -->

# Personas

## Reference captures

- [Hold the errand bot to bring up the persona arc](../previews/img/loocal-persona-arc.jpg) · Loocal · iOS Simulator
- [Choose the bot’s shape and tint in the Errands editor](../previews/img/loocal-persona-errands.jpg) · Loocal · iOS Simulator
- [The persona bots fan out above the errand bot](../previews/img/loocal-persona-arc.gif) · Loocal · iOS Simulator
- [Switch to Errands and try different shapes and tints](../previews/img/loocal-persona-custom.gif) · Loocal · iOS Simulator
- [Settings › Personas](../previews/img/loocal-personas.jpg) · Loocal · iOS Simulator
- [The Chat tab edits the persona’s icon and instructions](../previews/img/loocal-persona-editor.jpg) · Loocal · iOS Simulator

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

<!-- md/components/settings-sheet.md -->

# Settings sheet

## Reference captures

- [Settings above the ASCII backdrop](../previews/img/soma-settings.jpg) · Soma · web, sample data
- [The Appearance sheet](../previews/img/soma-appearance.jpg) · Soma · web, sample data
- [Focus shortcuts above the main navigation](../previews/img/soma-focus-nav.jpg) · Soma · web, sample data

Settings in this style are a **page**, not a grouped iOS list. There's a serif title, plain rows separated by hairlines, and choices as pills.

## Anatomy

- **Title**: serif, ~38 px ("Settings", "Appearance"). Close × on the right, and a back ‹ on the left in sub-pages.
- **Row**: title (17 px), the current value under it in grey ("Dark · Male body"), and a chevron on the right. Rows are divided by `1px` hairlines with no card or background.
- **Group label**: mono uppercase, tracked, tertiary ("SOMA AGENT", "THIRD-PARTY PROVIDERS", "CREDITS").
- **Choice chips**: pills with a hairline border. The picked chip is filled white with black text and a ✓. They wrap across lines (languages: English, Français, Deutsch, Español, Português (Brasil), 日本語, 简体中文, Italiano).
- **Toggle row**: title, a grey description in two lines max, and a switch on the right.
- **Disabled controls** say why, in a grey line under them ("Available once you connect your health data.").
- **Credits** last: model and library credits with links and licences. Then a quiet underlined text action ("Replay onboarding").
- **Background**: the ASCII ocean in colour at very low opacity. Content stays readable on pure black.

## Loocal variant

Loocal groups rows into **rounded cards** (radius ~26, hairline) with a 44 pt round icon well on the left (Models, Personas, Voice, Memory, Integrations / Appearance, Shortcuts & Siri), each row having a value line under its title. It closes with a footer line, "Loocal runs entirely on this iPhone." Its title is Instrument Serif.

## Rules

- Each row shows its current value. You should never have to open it to know.
- Two-level depth at most: the page, then one sub-page.
- Pills for 2–8 choices, rows for anything with more.
- Explain disabled things in place, and never hide them.

<sub>Distilled from Soma's `SettingsPanel.tsx` and Loocal's `SettingsView.swift`. Captured live (Soma, web) and in the iOS Simulator (Loocal).</sub>

<!-- md/components/voice-mode.md -->

# Voice mode

## Reference captures

- [The white voice surface rises from the composer](../previews/img/loocal-voice.gif) · Loocal · iOS Simulator
- [Voice mode with the transcript and face](../previews/img/loocal-voice.jpg) · Loocal · iOS Simulator

Tap the waveform beside Send and the page becomes a conversation. It's black, with one **white hill** rising from the bottom edge. The hill is the voice. It swells and drifts while someone speaks and settles while Loocal thinks. Everything else is type.

## Anatomy

- **Status** at the top centre, in small grey text: Listening, Thinking or Speaking, with a soft shimmer while active.
- **Your words** in *Instrument Serif italic*, grey, right-aligned.
- **The reply** in large Instrument Serif roman. It streams in word by word, and older lines fade to grey as new ones come.
- **The hill**: a white organic shape glued to the bottom edge, with a soft glow above it. While thinking, a small face (a closed-eye arc ‿) sits on its crest.
- **Controls** on the hill: a grey mic button (mute) and a black × (end), each 60 pt.

## Behaviour

- **Full duplex**: it never stops listening. The mic is echo-cancelled, transcribed and voice-detected on device. Loocal ducks the moment you make a sound and stops as soon as your words are clear, keeping only what you heard.
- **Answers early**: it starts writing its reply during your pauses and commits when your turn ends (a 1.1 s pause), then speaks the opening clause while the rest is still being written.
- Turns are saved into the current chat. The voice is a system voice, or the on-device Kokoro "Natural" voices.

## Rules

- No waveform bars or orb. The hill is the only visual for sound.
- Type does the talking: serif for the conversation, sans only for the status.
- Two buttons, no menus. Settings live in Settings › Voice.

<sub>Distilled from Loocal's `VoiceConversation.swift`. Captured in the iOS Simulator (scripted demo voice).</sub>

<!-- md/platform/swiftui-ink.md -->

# SwiftUI · Ink

## Reference captures

- [Ink palette, dark](../previews/img/loocal-settings-dark.jpg) · Loocal · iOS Simulator
- [Ink palette, light](../previews/img/loocal-errand-light.jpg) · Loocal · iOS Simulator

Native first. Use system components and materials, then restyle them with a tiny monochrome palette. Add zero third-party packages unless a capability truly needs one (MLX, a codec), and vendor those pinned.

## Palette

```swift
import SwiftUI
import UIKit

/// Monochrome palette. Every colour adapts between light (ink on paper) and dark (paper on ink).
enum Ink {
    static let paper     = adaptive(light: 0xFFFFFF, dark: 0x0A0A0A)  // use 0x000000 for true-OLED screens
    static let primary   = adaptive(light: 0x111111, dark: 0xF4F4F4)
    static let secondary = adaptive(light: 0x6B6B6B, dark: 0x9A9A9A)
    static let tertiary  = adaptive(light: 0x9A9A9A, dark: 0x6B6B6B)
    static let fill      = adaptive(light: 0xF2F2F2, dark: 0x1C1C1C)  // bubbles, selected pill, cards
    static let hairline  = adaptive(light: 0xE8E8E8, dark: 0x262626)

    private static func adaptive(light: UInt32, dark: UInt32) -> Color {
        Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(hex: dark) : UIColor(hex: light) })
    }
}

private extension UIColor {
    convenience init(hex: UInt32) {
        self.init(red: CGFloat((hex >> 16) & 0xFF) / 255, green: CGFloat((hex >> 8) & 0xFF) / 255, blue: CGFloat(hex & 0xFF) / 255, alpha: 1)
    }
}
```

## Type

```swift
extension Font {
    /// Geist, the interface face (bundled variable font, SIL OFL).
    static func geist(_ size: CGFloat, _ weight: Font.Weight = .regular, relativeTo style: Font.TextStyle = .body) -> Font {
        let name = switch weight {
        case .light, .thin, .ultraLight: "Geist-Light"
        case .medium: "Geist-Medium"
        case .semibold: "Geist-SemiBold"
        case .bold, .heavy, .black: "Geist-Bold"
        default: "Geist-Regular"
        }
        return .custom(name, size: size, relativeTo: style)   // keeps Dynamic Type
    }
    /// Instrument Serif, for display moments only.
    static func serif(_ size: CGFloat, italic: Bool = false, relativeTo style: Font.TextStyle = .largeTitle) -> Font {
        .custom(italic ? "InstrumentSerif-Italic" : "InstrumentSerif-Regular", size: size, relativeTo: style)
    }
    /// Uppercase mono label: pair with `.tracking(size * 0.08)` and `.textCase(.uppercase)`.
    static func label(_ size: CGFloat = 10.5) -> Font { .system(size: size, weight: .medium, design: .monospaced) }
}
```

## Buttons

```swift
/// Primary button: ink capsule with paper text.
struct InkButtonStyle: ButtonStyle {
    func makeBody(configuration: Configuration) -> some View {
        configuration.label
            .font(.geist(15, .medium)).foregroundStyle(Ink.paper)
            .padding(.horizontal, 20).frame(minHeight: 50).frame(maxWidth: .infinity)
            .background(Ink.primary, in: .capsule)
            .scaleEffect(configuration.isPressed ? 0.97 : 1).opacity(configuration.isPressed ? 0.85 : 1)
            .animation(.snappy(duration: 0.2), value: configuration.isPressed)
    }
}

/// Gentle press for everything else: a small squeeze and dim, released with a spring.
struct PressStyle: ButtonStyle {
    var scale: CGFloat = 0.96
    func makeBody(configuration: Configuration) -> some View {
        configuration.label
            .scaleEffect(configuration.isPressed ? scale : 1).opacity(configuration.isPressed ? 0.8 : 1)
            .animation(.spring(response: 0.3, dampingFraction: 0.7), value: configuration.isPressed)
    }
}
```

## Liquid Glass with a fallback

```swift
extension View {
    /// Real Liquid Glass on iOS/macOS 26, a system material before that. Never fake glass with blur + white.
    @ViewBuilder func glassCapsule() -> some View {
        if #available(iOS 26, macOS 26, *) { self.glassEffect(.regular.interactive(), in: .capsule) }
        else { self.background(.ultraThinMaterial, in: .capsule).overlay(Capsule().strokeBorder(Ink.hairline)) }
    }
}
```

## Rules

- **Appearance setting**: System / Light / Dark, applied with `.preferredColorScheme`.
- **Section labels**: Geist 13 medium in `Ink.secondary`, sentence case, leading aligned.
- **Corners are continuous** (`RoundedRectangle(cornerRadius:, style: .continuous)`).
- **Shadows only in light mode** and only for floating things: `.shadow(color: .black.opacity(0.05–0.14), radius: 10–14, y: 4–5)`. In dark mode use a hairline instead.
- **Tap to dismiss the keyboard** with a *simultaneous* gesture, so buttons, links, scrolling and text selection keep working. Never put it over a text field.
- **Reduced motion**: check `@Environment(\.accessibilityReduceMotion)` and swap springs for no animation.
- **Widgets and extensions read shared state** through an App Group. They never call the network on their own.
- **Haptics are light** (`.sensoryFeedback(.selection, …)`) and only for real state changes.
- **Demo data**: a `-uiDemo` launch argument loads sample content (never saved), for screenshots and review.
- **AppKit apps**: build with `swift build` + a `scripts/build.sh --install` that signs with the first Apple Development identity, so permissions survive rebuilds.

<sub>Distilled from Loocal's `Theme.swift`, Soma, Peek and Unified.</sub>

<!-- md/writing/voice.md -->

# Voice

## References

- [dot.md README](../README.md) · Product, installation, and usage copy in this style.
- [Soma’s first-run copy](../previews/img/soma-onboard-1.jpg) · Captured in the web app with sample data.

Write like someone who built the thing and uses it every day. Say what it does, how, and where it stops. Never say how amazing it is.

## Principles

1. **Lead with what it is, concretely.** "A native macOS browser for keeping your place on the web." Not "The future of browsing."
2. **Verbs over adjectives.** "Drag a tab onto the page to pair it with the current tab." Describe the action, not the feeling.
3. **Measure, then say how you measured.** "Measured on the same Mac, using the same measure for every app (resident memory)." Give numbers with units and conditions.
4. **Be honest about limits.** "This is a working foundation rather than a finished App Store product." "Whether it fits must be confirmed on the device." State a trade-off the moment it matters.
5. **Never invent data.** A missing measurement shows `—`, and zero stays zero. Sample data is labelled as sample ("Take a look first" uses explicitly labelled sample data and does not call AI).
6. **Privacy in one plain sentence.** "Every number is counted on this Mac; nothing here leaves Peek." No lawyer voice, no vague "we care about your privacy".
7. **Credit what you borrowed.** Name the source and its licence inline: "a native SwiftUI port of the MIT-licensed Spiral Loader".
8. **Short sentences. One idea each.** If a sentence has two "and"s, split it.

## Banned

`seamless`, `blazing fast`, `revolutionary`, `next-gen`, `cutting-edge`, `effortless`, `powerful` (as a vague claim), `robust`, `leverage`, `unlock`, `elevate`, `supercharge`, `game-changer`, `delightful` (show it instead), exclamation marks in UI, emoji as bullet points.

## UI copy

- **Sentence case** everywhere: "Save image…", "Open in new tab", "Continue with Google".
- **Buttons say what happens**: "Download model", not "OK". Use "Not now" for the soft decline.
- **An ellipsis `…` means more input follows** ("Save image…" opens a dialog).
- **Paths** use `›` in prose ("Settings › Profile") and `→` in guides ("Settings → General → Pairing link").
- **Keys** use `<kbd>`: <kbd>⌘</kbd><kbd>K</kbd>, <kbd>⌥</kbd><kbd>⇧</kbd><kbd>Space</kbd>, <kbd>Esc</kbd>.
- **Empty states** say what to do next in one line. Errors say what happened and what the user can do. Never blame them.
- **Placeholders** are examples of real input: "Ask about this page…", "Search tabs, history and commands".
- **Numbers**: thin space or comma for thousands, units spaced (`5.8 GB`, `270 KB`, `1.1 s`), `×` for dimensions (`1024 × 1024`).
- **Typography**: `’` apostrophes, `“ ”` quotes, `—` em dash without spaces, `–` for ranges.

## Bilingual

When writing for both English and French audiences, give each paragraph in English, then the French in *italics* right under it. Translate the meaning, not word for word, and keep the same tone.

## Before → after

| Before | After |
| --- | --- |
| "Experience blazing-fast, AI-powered browsing!" | "Press ⌘K to search open tabs, history and commands. The same query can go to the web or to Chat." |
| "Error: something went wrong." | "Couldn’t reach your PC. Check that both devices are on the same network, then try again." |
| "Super lightweight!" | "270 KB on disk. No CPU while idle: it only reacts to window, key and power events." |
| "Your data is safe with us." | "Text, photos and voice are processed on the phone. No account, no server, no API key." |

<sub>Distilled from the READMEs of Peek, Soma, Loocal, Onbun, Unified, Midna and the GitHub profile.</sub>

<!-- md/writing/readme.md -->

# README

## References

- [Peek’s original README media](../previews/img/command-bar.gif) · Example of a recorded feature preview.
- [dot.md README](../README.md) · A published project README in this style.

A README is the product page. It should show the thing within one scroll, explain it in plain words (see `voice`), and get someone building it in under a minute.

## Structure

1. **Header**, centred: icon (128px, with alt text describing it), `<h1>` name, a **bold one-line pitch**.
2. **Shields** on one row. Black label, flat: platform/version, language, framework, `dependencies-0` when true, licence.
3. **Hero media**: a GIF or PNG of the real app, 880px wide, with alt text that describes what happens in it.
4. **Anchor row**: `Build and run · Features · Shortcuts · Compatibility`, bold links separated by ` · `.
5. `---`
6. **A closer look**: 3–6 sections. Each is an `###` title, then media and 2–4 sentences, often in a two-column `<table>` (55% media / 45% copy).
7. **At a glance**: a table of features (`| Feature | What you can do |`), or `| Module | Replaces | What it does |` for suites.
8. **Build and run**: requirements with versions, then one command block per step. Say what the script does ("builds a size-optimised release binary, signs it, copies it to /Applications and launches it").
9. **Keyboard shortcuts**: a table with `<kbd>` keys.
10. **Compatibility notes**: the honest limits, by platform.
11. **Footprint / benchmarks**, if relevant, with the method.
12. **Credits and licence**: borrowed code, fonts, models, each with its licence.

## Template

````markdown
<p align="center">
  <img src="docs/media/icon.png" alt="NAME’s app icon: DESCRIBE IT" width="128" height="128">
</p>

<h1 align="center">NAME</h1>

<p align="center"><strong>ONE LINE: what it is, for whom, concretely.</strong></p>

<p align="center">
  <img alt="macOS 26+" src="https://img.shields.io/badge/macOS-26%2B-000000?logo=apple&logoColor=white">
  <img alt="Swift 6.2" src="https://img.shields.io/badge/Swift-6.2-F05138?logo=swift&logoColor=white">
  <img alt="Zero dependencies" src="https://img.shields.io/badge/dependencies-0-30D158">
  <a href="LICENSE"><img alt="MIT License" src="https://img.shields.io/badge/license-MIT-8E8E93"></a>
</p>

<p align="center">
  <img src="docs/media/hero.gif" alt="WHAT HAPPENS IN THE GIF" width="880">
</p>

TWO OR THREE SENTENCES: what it brings together, what it looks like, what it’s built on.

<p align="center">
  <a href="#build-and-run"><b>Build and run</b></a> ·
  <a href="#what-you-can-do"><b>Features</b></a> ·
  <a href="#keyboard-shortcuts"><b>Shortcuts</b></a> ·
  <a href="#compatibility-notes"><b>Compatibility</b></a>
</p>

---

## A closer look

### FEATURE

<table>
  <tr>
    <td width="55%" valign="top"><img src="docs/media/feature.gif" alt="…" width="100%"></td>
    <td width="45%" valign="top">WHAT IT DOES, HOW TO TRIGGER IT (<kbd>⌘</kbd><kbd>K</kbd>), WHAT HAPPENS NEXT.</td>
  </tr>
</table>

## Build and run

Requires REQUIREMENTS.

```bash
git clone https://github.com/OWNER/NAME.git
cd NAME
scripts/build.sh --install
```

## Keyboard shortcuts

| Action | Keys |
| --- | --- |
| Command bar | <kbd>⌘</kbd><kbd>K</kbd> |

## Compatibility notes

- HONEST LIMIT AND WORKAROUND.

## Credits

- BORROWED THING by AUTHOR (LICENCE).
````

## Variants

- **Playful tools**: an ASCII banner instead of the icon, decorative rules (`/\-_=+|<  ─/=  ~:*-/  ── NAME ──`), section numbers as `` `[ 01 ]` ``, and badges in the project's two colours (`?style=flat-square&labelColor=…`).
- **Releases-only repos**: say plainly that the source is private and what the repo holds, then give a `| Path | Contents |` table and the download table per platform.
- **Profile README**: an animated SVG banner, a one-line identity, then a two-column table of selected work. Each cell gets a title link, one sentence (with a French translation in italics), and stack tags as `<code>`.

## Rules

- Every image has alt text that describes what it shows, not "screenshot".
- Media lives in `docs/media/`. GIFs are short loops under ~5 MB.
- No badges that track vanity metrics (stars, downloads) at the top.
- Old names are kept and explained once when a project is renamed ("Formerly WinMore. Files named WinMore-… are identical copies for installs from before the rename.").

<sub>Distilled from the Peek, Unified, Midna, PENNA, Nboard, Onbun-releases and profile READMEs.</sub>
