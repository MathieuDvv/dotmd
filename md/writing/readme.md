---
name: readme
description: README template and rules. Centred icon and one-line pitch, black-label shields, a hero GIF, an anchor row, "A closer look" sections pairing media with short copy, at-a-glance tables, build/run steps, shortcuts, honest compatibility notes and credits. Use when creating or rewriting a project README.
---

# README

## References

- [Peek’s original README media](../../previews/img/command-bar.gif) · Example of a recorded feature preview.
- [dot.md README](../../README.md) · A published project README in this style.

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
