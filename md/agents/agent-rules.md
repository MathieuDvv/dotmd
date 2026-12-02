---
name: agent-rules
description: House rules for coding agents working on these projects. Native-first platforms, zero or pinned dependencies, renderers per platform, verify and install on real devices after each pass, visual comparison before claiming pixel accuracy, secrets never committed, compatibility kept across renames. Drop into CLAUDE.md or AGENTS.md.
---

# Agent rules

## References

- [Example verification and compatibility notes](../../md/writing/readme.md)
- [Native renderer reference](../../md/platform/swiftui-ink.md)

How to work on these projects. These rules apply on top of whatever the repository's own `CLAUDE.md` / `AGENTS.md` says. When they disagree, the repository wins.

## Build

- **Native first.** SwiftUI/AppKit on Apple platforms, Jetpack Compose (Material 3 Expressive) on Android, WPF/WinUI 3 on Windows. Use each platform's real materials (Liquid Glass on iOS/macOS 26 with a system-material fallback, Acrylic/Mica on Windows 11). Never fake them with blur and white.
- **Zero dependencies by default.** Reach for the standard library and the platform SDK first. When a capability truly needs a package (MLX, a codec, a TTS engine), pin it by version and checksum, vendor it if it ships badly, and record its licence.
- **Websites are static.** Vanilla HTML, CSS and JS with no build step unless one is unavoidable. They should be hostable as-is on GitHub Pages or Vercel.
- **Write once, render natively.** When one description drives several platforms (a screen JSON, a component kit), fix rendering bugs in the platform's renderer, never in the shared description. A new capability goes into the shared kit and **every** renderer in the same change.
- **Design follows the house system.** Read `oled`, `type`, `motion` and `voice` before touching UI. Monochrome, hairlines, colour only for meaning, reduced motion respected.

## Verify

- **Run it before you say it works.** Build, lint and test. Then launch the real app and look at the changed screen.
- **Install where the user uses it.** After each completed pass, install the updated build locally (for example `scripts/build.sh --install` for the Mac app, and build, sign and `xcrun devicectl device install app` for the paired iPhone). Keep bundle identifiers stable so it updates in place.
- **Report per device.** If one device is unavailable or its install is blocked, finish the others and name the exact blocker.
- **Pixel claims need pixels.** Don't call a page "1:1" with a design unless you rendered it at the reference viewport and compared it against the reference export. Iterate until no unexplained difference remains.
- **Test the failure paths**: missing data, sync failure, offline, empty state, reduced motion, large Dynamic Type.

## Safety

- **Secrets stay local.** Keys go in an ignored `.env` / Keychain / Secret Service. Never commit them, never bundle a server key into a shipping client, and call out any dev-only exception in the README.
- **Real user data never goes to AI in tests.** Mock live endpoints, and use labelled sample data.
- **No cloud or deploy changes** unless explicitly asked.
- **Keep old names working.** On a rename, keep bundle IDs, service names, profile folders, file formats and release repos, so existing installs, pairings and data keep working. Explain the old name once.

## Communicate

- Be concise. Say what changed, how it was verified, and what wasn't.
- When something is a trade-off or unverified on hardware, say so plainly (see `voice`).
- Prefer doing the work over proposing a plan, unless the decision is genuinely the user's.

<sub>Distilled from Peek's `AGENTS.md`, Onbun's `CLAUDE.md`, tempofolio's `createProjectPage.md` and the Soma README.</sub>
