---
name: midna-desktop
description: Midna desktop layer for Windows 11. A transparent menu bar on every display (Midna or Rupee mark, bold app name, the app's own menus, tray, search, a Rupee gem with a travelling sheen), a floating Acrylic dock with groups, window previews and a downloads stack, and glass widgets (clock, calendar, system, network, focus, storage, battery) in wide and compact sizes. Use for desktop shells, launchers and widget systems.
---

# Midna desktop

## Reference captures

- [Clock · wide](../../previews/img/midna/clock.png) · Midna · app widget preview
- [Clock · compact](../../previews/img/midna/clock-compact.png) · Midna · app widget preview
- [Calendar · wide](../../previews/img/midna/calendar.png) · Midna · app widget preview
- [Calendar · compact](../../previews/img/midna/calendar-compact.png) · Midna · app widget preview
- [System · wide](../../previews/img/midna/system.png) · Midna · app widget preview
- [System · compact](../../previews/img/midna/system-compact.png) · Midna · app widget preview
- [Network · wide](../../previews/img/midna/network.png) · Midna · app widget preview
- [Network · compact](../../previews/img/midna/network-compact.png) · Midna · app widget preview
- [Focus · wide](../../previews/img/midna/focus.png) · Midna · app widget preview
- [Focus · compact](../../previews/img/midna/focus-compact.png) · Midna · app widget preview
- [Storage · wide](../../previews/img/midna/storage.png) · Midna · app widget preview
- [Storage · compact](../../previews/img/midna/storage-compact.png) · Midna · app widget preview
- [Battery · wide](../../previews/img/midna/battery.png) · Midna · app widget preview
- [Battery · compact](../../previews/img/midna/battery-compact.png) · Midna · app widget preview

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
