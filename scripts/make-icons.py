#!/usr/bin/env python3
"""Writes the hand-drawn icons from Loocal (SwiftUI shapes), Onbun (island.js) and Midna (WPF drawings)
as SVG files, ported coordinate by coordinate from their sources. Run from the repo root."""
import math, pathlib
root = pathlib.Path(__file__).resolve().parent.parent / 'icons'
f = lambda v: ('%.2f' % v).rstrip('0').rstrip('.')
def svg(body, vb=24): return f'<svg xmlns="http://www.w3.org/2000/svg" width="{vb}" height="{vb}" viewBox="0 0 {vb} {vb}" fill="none">{body}</svg>\n'
def write(group, name, body, vb=24):
    directory = root / group
    directory.mkdir(exist_ok=True)
    (directory / f'{name}.svg').write_text(svg(body, vb))

# ── Loocal: drawn tab glyphs (Pebble.swift, Shared/PebbleShape.swift) ──────────
def pebble(x, y, w, h):
    p = lambda a, b: f'{f(x + a * w)} {f(y + b * h)}'
    return (f'M{p(.03,.59)}C{p(.01,.33)} {p(.21,.15)} {p(.45,.14)}C{p(.71,.13)} {p(.97,.23)} {p(.97,.44)}'
            f'C{p(.97,.67)} {p(.79,.87)} {p(.55,.87)}C{p(.29,.87)} {p(.05,.82)} {p(.03,.59)}Z')
S = 'stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"'
FILL = 'fill="currentColor"'
CUT = 'fill="#000"'
def capsule(cx, cy, w, h, attr=FILL): return f'<rect x="{f(cx-w/2)}" y="{f(cy-h/2)}" width="{f(w)}" height="{f(h)}" rx="{f(w/2)}" {attr}/>'
# Bot: a 22×21 pebble centred in 24, two 2.4×5.4 pill eyes 3.2 apart, nudged (0.9, 0.6).
bx, by = 1, 1.5
eyes = lambda attr=FILL: ''.join(capsule(12 + .9 + dx, 12 + .6, 2.4, 5.4, attr=attr) for dx in (-2.8, 2.8))
write('loocal', 'bot', f'<path d="{pebble(bx, by, 22, 21)}" {S} stroke-width="1.6"/>' + eyes())
write('loocal', 'bot-filled', f'<mask id="m"><rect width="24" height="24" fill="#fff"/>{eyes(CUT)}</mask><path d="{pebble(bx, by, 22, 21)}" fill="currentColor" mask="url(#m)"/>')
# Results: a 19×20 card (r 6.5) with a tick.
tick = 'M7.75 12.5L10.81 15.5L16.25 9.5'
write('loocal', 'results', f'<rect x="2.5" y="2" width="19" height="20" rx="6.5" {S} stroke-width="1.6"/><path d="{tick}" {S} stroke-width="1.8"/>')
write('loocal', 'results-filled', f'<mask id="m"><rect width="24" height="24" fill="#fff"/><path d="{tick}" stroke="#000" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></mask><rect x="2.5" y="2" width="19" height="20" rx="6.5" fill="currentColor" mask="url(#m)"/>')
# History: a round clock, hour hand up, minute hand at 3.
hands = lambda cx, cy, hour, length: f'M{f(cx)} {f(cy-hour)}L{f(cx)} {f(cy)}L{f(cx+length)} {f(cy)}'
write('loocal', 'history', f'<circle cx="12" cy="12" r="9.2" {S} stroke-width="1.6"/><path d="{hands(12,12,5,4.2)}" {S} stroke-width="1.7"/>')
write('loocal', 'history-filled', f'<mask id="m"><rect width="24" height="24" fill="#fff"/><path d="{hands(12,12,5,4.2)}" stroke="#000" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></mask><circle cx="12" cy="12" r="10" fill="currentColor" mask="url(#m)"/>')
# Routines: a soft triangle (RoundedTriangle inset -0.04, radius 0.24) as a clock face.
def rounded_triangle(x, y, w, h, inset, radius):
    top = (x + w / 2, y + h * (inset + .04)); right = (x + w - w * inset, y + h - h * (inset + .06)); left = (x + w * inset, right[1])
    r = w * radius; pts = [right, top, left]; d = ''
    def corner(prev, c, nxt):
        v1 = (prev[0]-c[0], prev[1]-c[1]); v2 = (nxt[0]-c[0], nxt[1]-c[1])
        l1, l2 = math.hypot(*v1), math.hypot(*v2); u1 = (v1[0]/l1, v1[1]/l1); u2 = (v2[0]/l2, v2[1]/l2)
        ang = math.acos(max(-1, min(1, u1[0]*u2[0] + u1[1]*u2[1]))); t = r / math.tan(ang / 2)
        return (c[0]+u1[0]*t, c[1]+u1[1]*t), (c[0]+u2[0]*t, c[1]+u2[1]*t)
    start = ((left[0] + right[0]) / 2, left[1]); d = f'M{f(start[0])} {f(start[1])}'
    for i, c in enumerate(pts):
        a, b = corner(pts[i-1] if i else start, c, pts[(i+1) % 3])
        d += f'L{f(a[0])} {f(a[1])}A{f(r)} {f(r)} 0 0 0 {f(b[0])} {f(b[1])}'
    return d + 'Z'
tri = rounded_triangle(.3, -1.3, 23.4, 22.5, .0, .24)
write('loocal', 'routines', f'<path d="{tri}" {S} stroke-width="1.6"/><path d="{hands(12,13.6,4.4,4)}" {S} stroke-width="1.7"/>')
write('loocal', 'routines-filled', f'<mask id="m"><rect width="24" height="24" fill="#fff"/><path d="{hands(12,13.6,4.4,4)}" stroke="#000" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></mask><path d="{tri}" fill="currentColor" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" mask="url(#m)"/>')
# Sleeping pebble: the island's "waiting for you" mark.
lid = lambda x: f'M{f(x)} 13.6Q{f(x+1.9)} 16 {f(x+3.8)} 13.6'
write('loocal', 'pebble-asleep', f'<mask id="m"><rect width="24" height="24" fill="#fff"/><path d="{lid(5.4)}{lid(11.2)}" stroke="#000" stroke-width="1.4" stroke-linecap="round"/></mask><path d="{pebble(1, 4, 19, 19)}" fill="currentColor" mask="url(#m)"/><path d="M17.2 2.5H21.5L17.2 7.5H21.5" {S} stroke-width="1.6"/>')

# ── Onbun: the island's stroke icons (docs/assets/island.js) ───────────────────
I = dict(play='<path d="m8 5 11 7-11 7Z" fill="currentColor"/>', pause='<path d="M7 5h4v14H7zm6 0h4v14h-4z" fill="currentColor"/>',
  speaker='<path d="M11 5 6 9H3v6h3l5 4V5Zm4 4a5 5 0 0 1 0 6m3-9a9 9 0 0 1 0 12"/>', collapse='<path d="M7 12h10"/>',
  grid='<rect x="4" y="4" width="6.5" height="6.5" rx="1.8"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.8"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.8"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.8"/>',
  doc='<path d="M14 3H7a1.5 1.5 0 0 0-1.5 1.5v15A1.5 1.5 0 0 0 7 21h10a1.5 1.5 0 0 0 1.5-1.5V7.5Zm0 0v4.5h4.5M9 12.5h6M9 16h6"/>',
  sliders='<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
  download='<path d="M12 4v11m-4.5-4.5L12 15l4.5-4.5M5 19h14"/>', out='<path d="M7 17 17 7M8 7h9v9"/>', down='<path d="M12 5v14M6 13l6 6 6-6"/>', right='<path d="M5 12h14M13 6l6 6-6 6"/>')
for name, body in I.items(): write('onbun', name, f'<g {S} stroke-width="1.7">{body}</g>')
write('onbun', 'ghost', '<path d="M4 11.2a8 8 0 0 1 16 0v7c-1.34 0-1.34-1.25-2.67-1.25s-1.33 1.25-2.66 1.25-1.34-1.25-2.67-1.25-1.33 1.25-2.67 1.25-1.33-1.25-2.66-1.25S5.34 18.2 4 18.2z" fill="currentColor"/>')
write('onbun', 'island-face', '<circle cx="14" cy="14" r="13" fill="#ededf0"/><ellipse cx="10" cy="12" rx="3" ry="5" fill="#25251f"/><ellipse cx="18" cy="12" rx="3" ry="5" fill="#25251f"/><path d="m8 8 4 3-5 1m9-4 4 3-5 1" fill="#ededf0"/><path d="M9 20q5 5 10-1" stroke="#25251f" stroke-width="1.5" stroke-linecap="round"/>', 28)

# ── Midna: dock artwork (Icons.cs), WPF geometry is SVG path syntax ─────────────
write('midna-dock', 'downloads', '<defs><linearGradient id="a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D6E6FA"/><stop offset="1" stop-color="#90AACC"/></linearGradient><linearGradient id="b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FDFFFF"/><stop offset="1" stop-color="#C9DCF3"/></linearGradient><linearGradient id="c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5B7FAC"/><stop offset="1" stop-color="#36577D"/></linearGradient></defs>'
  '<path d="M10,7 Q10,4 13,4 H27 Q30,4 30,7 V29 H10 Z" fill="url(#a)"/><path d="M6,10 Q6,7 9,7 H23 L31,15 V30 H6 Z" fill="url(#b)"/><path d="M23,7 L31,15 H25 Q23,15 23,13 Z" fill="#A4B9D5"/>'
  '<path d="M18,13 V23 M14,19 L18,23 L22,19" stroke="#355D8B" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round"/><path d="M4,26 H12 Q14,26 15,28 L16,29 H24 L25,28 Q26,26 28,26 H34 V32 Q34,35 31,35 H7 Q4,35 4,32 Z" fill="url(#c)"/>', 38)
ribs = ''.join(f'<line x1="{t}" y1="13.6" x2="{b}" y2="33.6"/>' for t, b in zip([11.8, 15.2, 19, 22.8, 26.2], [13, 16, 19, 22, 25]))
write('midna-dock', 'trash', '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#D8E1EC" stop-opacity=".72"/><stop offset=".38" stop-color="#F6F9FC" stop-opacity=".91"/><stop offset="1" stop-color="#C4CFDC" stop-opacity=".69"/></linearGradient><linearGradient id="r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FDFEFF"/><stop offset="1" stop-color="#C3CDD8"/></linearGradient></defs>'
  '<g transform="translate(1 -2.7) translate(19 19.6) scale(1.16) translate(-19 -19.6)">'
  '<path d="M8.6,12 L29.4,12 L27.5,33.2 C27.4,34.4 26.5,35.2 25.3,35.2 L12.7,35.2 C11.5,35.2 10.6,34.4 10.5,33.2 Z" fill="url(#g)" stroke="#fff" stroke-opacity=".6" stroke-width=".7"/>'
  f'<g stroke="#62748A" stroke-opacity=".35" stroke-width=".75">{ribs}</g><path d="M9.6,17 L28.4,17 M10,24 L28,24 M10.4,30 L27.6,30" stroke="#fff" stroke-opacity=".44" stroke-width=".5"/>'
  '<rect x="7" y="9.6" width="24" height="3.6" rx="1.8" fill="url(#r)" stroke="#3C4A5C" stroke-opacity=".35" stroke-width=".55"/></g>', 38)
# ── Midna: menu bar marks (BrandGlyphs.cs, "F0" = even-odd) and media glyphs (MediaWidget.cs) ──
HOOD = "M2.5,8.2 C2.5,4.9 4.8,2.5 8.2,2.5 H9.5 V6 H8.2 C7,6 6.2,6.8 6.2,8 V9.1 C6.2,10.4 7.1,11.1 8.5,11.1 H15.5 C16.9,11.1 17.8,10.4 17.8,9.1 V8 C17.8,6.8 17,6 15.8,6 H14.5 V2.5 H15.8 C19.2,2.5 21.5,4.9 21.5,8.2 V17 H19.5 C18.3,17 17.5,17.9 17.5,19 V21 H15.2 L14.1,19.7 H9.9 L8.8,21 H6.5 V19 C6.5,17.9 5.7,17 4.5,17 H2.5 Z"
EO = lambda d: f'<path d="{d}" fill="currentColor" fill-rule="evenodd"/>'
write('midna', 'midna', EO(HOOD + " M4,8.2 V15.5 H4.5 C6.6,15.5 8,16.9 8,19 V19.5 H8.1 L9.2,18.2 H14.8 L15.9,19.5 H16 V19 C16,16.9 17.4,15.5 19.5,15.5 H20 V8.2 C20,5.9 18.5,4.1 16,4 V4.5 C18,4.6 19.3,5.9 19.3,8 V9.1 C19.3,11.3 17.9,12.6 15.5,12.6 H8.5 C6.1,12.6 4.7,11.3 4.7,9.1 V8 C4.7,5.9 6,4.6 8,4.5 V4 C5.5,4.1 4,5.9 4,8.2 Z M9.7,14 H14.3 L12,17.1 Z"))
write('midna', 'midna-filled', EO(HOOD + " M9.7,13.6 H14.3 L12,16.9 Z M5.1,13 L8.5,13.7 L8.3,15.1 L5.1,14.5 Z M18.9,13 L15.5,13.7 L15.7,15.1 L18.9,14.5 Z"))
RUPEE = "M14.43,1.48 L20.53,8.84 L18.28,18.58 L9.57,22.52 L3.47,15.16 L5.72,5.42 Z"
write('midna', 'rupee', EO(RUPEE + " M14.76,3.61 L17.12,9.61 L15.55,16.39 L10.8,20.75 L14.38,15.68 L15.76,9.74 Z M12.84,3.93 L8.37,6.85 L7.34,5.97 Z M9.21,19.62 L5.16,15.38 L6.48,15.04 Z"))
write('midna', 'rupee-outline', EO(RUPEE + " M14.09,2.95 L6.76,6.27 L4.77,14.85 L9.91,21.05 L13.56,16.13 L15.21,8.97 Z M15.67,4.85 L16.44,9 L14.67,16.65 L12.16,20.03 L17.24,17.73 L19.23,9.15 Z"))
for name, d, w in [('play', "M0,0 L0,16 L13,8 Z", 13), ('pause', "M0,0 H4.5 V16 H0 Z M8.5,0 H13 V16 H8.5 Z", 13),
                   ('previous', "M11,0 L11,14 L4,7 Z M18,0 L18,14 L11,7 Z", 18), ('next', "M0,0 L0,14 L7,7 Z M7,0 L7,14 L14,7 Z", 14),
                   ('note', "M6,2 L16,0 L16,11.5 A2.6,2.2 0 1 1 14,9.4 L14,3.4 L8,4.6 L8,13.5 A2.6,2.2 0 1 1 6,11.4 Z", 18)]:
    # Centred on the 24 grid at the size the widget draws them.
    write('midna', f'media-{name}', f'<g transform="translate({f((24 - w) / 2)} 4)"><path d="{d}" fill="currentColor"/></g>')
print('wrote Loocal, Onbun and Midna icon sets')
