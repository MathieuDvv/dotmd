---
name: notch
description: The notch. All of a mobile browser's chrome in one black shape glued to the bottom edge, like the camera notch turned upside down, with rounded top corners and feet that flare into the screen edge. Three states (reading pill, address, options) driven by gestures. Use for the bottom chrome of a mobile app that should disappear while you read.
---

# Notch

## Reference captures

- [1 · Reading: just the host](../../previews/img/notch-1-reading.jpg) · Peek Mobile · iOS Simulator
- [2 · Address and tab count](../../previews/img/notch-2-address.jpg) · Peek Mobile · iOS Simulator
- [3 · Swiped up: options](../../previews/img/notch-3-options.jpg) · Peek Mobile · iOS Simulator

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
