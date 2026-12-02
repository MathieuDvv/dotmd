#!/usr/bin/env python3
"""Converts Peek's icon set (Sources/Peek/Core/PeekIcons.swift) into standalone SVG files.
The Swift helpers are mirrored here, and each `case .name: <expr>` is evaluated as Python.
Usage: python3 scripts/extract-peek-icons.py <PeekIcons.swift> <out dir>"""
import re, sys, pathlib

src, out = pathlib.Path(sys.argv[1]).read_text(), pathlib.Path(sys.argv[2])
out.mkdir(parents=True, exist_ok=True)
A = 'stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" fill="none"'
fmt = lambda v: ('%g' % v)
def p(*ds): return ''.join(f'<path d="{d}" {A}/>' for d in ds)
def rect(x, y, w, h, r=2): return f'<rect x="{fmt(x)}" y="{fmt(y)}" width="{fmt(w)}" height="{fmt(h)}" rx="{fmt(r)}" {A}/>'
def circle(cx, cy, r): return f'<circle cx="{fmt(cx)}" cy="{fmt(cy)}" r="{fmt(r)}" {A}/>'
def dot(cx, cy, r=0.9): return f'<circle cx="{fmt(cx)}" cy="{fmt(cy)}" r="{fmt(r)}" fill="currentColor"/>'
def glint(cx, cy, r):
    k = r * 0.18; f = fmt
    d = (f"M{f(cx)} {f(cy-r)}Q{f(cx+k)} {f(cy-k)} {f(cx+r)} {f(cy)}Q{f(cx+k)} {f(cy+k)} {f(cx)} {f(cy+r)}"
         f"Q{f(cx-k)} {f(cy+k)} {f(cx-r)} {f(cy)}Q{f(cx-k)} {f(cy-k)} {f(cx)} {f(cy-r)}Z")
    return f'<path d="{d}" fill="currentColor"/>'
env = dict(p=p, rect=rect, circle=circle, dot=dot, glint=glint)
for name, val in re.findall(r'private static let (\w+) = "([^"]+)"', src): env[name] = val
names = []
for name, expr in re.findall(r'case \.(\w+): (.+)', src):
    body = eval(expr.replace('fill=\\"#000\\"', 'fill=\\"currentColor\\"'), env).replace('#000', 'currentColor')
    (out / f'{name}.svg').write_text(f'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">{body}</svg>\n')
    names.append(name)
print(len(names), 'icons:', ' '.join(names))
