---
name: island
description: The island. A small OLED-black pill that rests in a corner or at the top edge, shows the single most important thing, and morphs into a card on hover or tap. Use for now-playing, status, quick actions, site navigation or any floating compact surface.
---

# Island

## Reference captures

- [At rest, held up by Tenaga](../../previews/img/onbun-island-rest.jpg) · onbun.app · live
- [Hovered: the player](../../previews/img/onbun-island-open.jpg) · onbun.app · live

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
