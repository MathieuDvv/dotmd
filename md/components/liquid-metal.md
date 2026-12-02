---
name: liquid-metal
description: Liquid metal rim. A thin, slowly flowing chrome outline with faint red/blue fringes around a black face and a white icon. It speeds up on hover and surges on click. Use for the one hero control per screen (send, primary action, profile card) on an OLED surface.
---

# Liquid metal

## Reference captures

- [Metal rims on the tabs screen](../../previews/img/peek-mobile-tabs.jpg) · Peek Mobile · iOS Simulator
- [Quick Peek's metal send button](../../previews/img/quick-peek.gif) · Peek · README media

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
