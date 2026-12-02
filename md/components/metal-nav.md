---
name: metal-nav
description: Metal pill navigation. A centred capsule of icon-and-label tabs where the chosen tab sits on a dark face ringed in flowing liquid metal, which glides to the new tab and surges as it lands. Used for settings sections and the tabs, private, history and downloads switcher. Use for section navigation inside menus, sheets and settings.
---

# Metal pill nav

## Reference captures

- [The native Settings navigation with Profile selected](../../previews/img/profile.png) · Peek · README media
- [Peek Mobile’s tab, private, history and downloads switcher](../../previews/img/peek-mobile-tabs.jpg) · Peek Mobile · iOS Simulator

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
