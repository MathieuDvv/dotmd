---
name: motion
description: Motion language. One expo-out curve, short durations, pressed controls that squeeze, morphs between states, slow ambient loops capped at 24–30 fps that pause when hidden, and strict reduced-motion support. Use when animating anything in this style.
---

# Motion

## Reference captures

- [Chrome following the page's colour](../../previews/img/page-color.gif) · Peek · README media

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
