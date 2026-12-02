---
name: page-color
description: Connected page colour. The active tab, address bar and container take on the colour of the site's header as you browse and change with it (GitHub dark grey, Hacker News orange), so the chrome feels like part of the page. Text and favicons flip to whatever contrasts. Use for browsers, webview shells and any chrome that frames third-party content.
---

# Page colour

## Reference captures

- [The active tab and browser chrome follow the page’s colour](../../previews/img/page-color.gif) · Peek · README media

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
