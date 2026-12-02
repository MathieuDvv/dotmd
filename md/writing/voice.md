---
name: voice
description: Writing voice for UI copy, READMEs, docs and release notes. Plain, concrete and honest about limits, with measured numbers, real typography and no hype. Use whenever writing any user-facing text in this style, or reviewing copy.
---

# Voice

## References

- [dot.md README](../../README.md) · Product, installation, and usage copy in this style.
- [Soma’s first-run copy](../../previews/img/soma-onboard-1.jpg) · Captured in the web app with sample data.

Write like someone who built the thing and uses it every day. Say what it does, how, and where it stops. Never say how amazing it is.

## Principles

1. **Lead with what it is, concretely.** "A native macOS browser for keeping your place on the web." Not "The future of browsing."
2. **Verbs over adjectives.** "Drag a tab onto the page to pair it with the current tab." Describe the action, not the feeling.
3. **Measure, then say how you measured.** "Measured on the same Mac, using the same measure for every app (resident memory)." Give numbers with units and conditions.
4. **Be honest about limits.** "This is a working foundation rather than a finished App Store product." "Whether it fits must be confirmed on the device." State a trade-off the moment it matters.
5. **Never invent data.** A missing measurement shows `—`, and zero stays zero. Sample data is labelled as sample ("Take a look first" uses explicitly labelled sample data and does not call AI).
6. **Privacy in one plain sentence.** "Every number is counted on this Mac; nothing here leaves Peek." No lawyer voice, no vague "we care about your privacy".
7. **Credit what you borrowed.** Name the source and its licence inline: "a native SwiftUI port of the MIT-licensed Spiral Loader".
8. **Short sentences. One idea each.** If a sentence has two "and"s, split it.

## Banned

`seamless`, `blazing fast`, `revolutionary`, `next-gen`, `cutting-edge`, `effortless`, `powerful` (as a vague claim), `robust`, `leverage`, `unlock`, `elevate`, `supercharge`, `game-changer`, `delightful` (show it instead), exclamation marks in UI, emoji as bullet points.

## UI copy

- **Sentence case** everywhere: "Save image…", "Open in new tab", "Continue with Google".
- **Buttons say what happens**: "Download model", not "OK". Use "Not now" for the soft decline.
- **An ellipsis `…` means more input follows** ("Save image…" opens a dialog).
- **Paths** use `›` in prose ("Settings › Profile") and `→` in guides ("Settings → General → Pairing link").
- **Keys** use `<kbd>`: <kbd>⌘</kbd><kbd>K</kbd>, <kbd>⌥</kbd><kbd>⇧</kbd><kbd>Space</kbd>, <kbd>Esc</kbd>.
- **Empty states** say what to do next in one line. Errors say what happened and what the user can do. Never blame them.
- **Placeholders** are examples of real input: "Ask about this page…", "Search tabs, history and commands".
- **Numbers**: thin space or comma for thousands, units spaced (`5.8 GB`, `270 KB`, `1.1 s`), `×` for dimensions (`1024 × 1024`).
- **Typography**: `’` apostrophes, `“ ”` quotes, `—` em dash without spaces, `–` for ranges.

## Bilingual

When writing for both English and French audiences, give each paragraph in English, then the French in *italics* right under it. Translate the meaning, not word for word, and keep the same tone.

## Before → after

| Before | After |
| --- | --- |
| "Experience blazing-fast, AI-powered browsing!" | "Press ⌘K to search open tabs, history and commands. The same query can go to the web or to Chat." |
| "Error: something went wrong." | "Couldn’t reach your PC. Check that both devices are on the same network, then try again." |
| "Super lightweight!" | "270 KB on disk. No CPU while idle: it only reacts to window, key and power events." |
| "Your data is safe with us." | "Text, photos and voice are processed on the phone. No account, no server, no API key." |

<sub>Distilled from the READMEs of Peek, Soma, Loocal, Onbun, Unified, Midna and the GitHub profile.</sub>
