<p align="center"><img src="assets/favicon.svg" alt="dotmd’s icon: a chrome dot on a black tile" width="96" height="96"></p>

<h1 align="center">dotmd</h1>

<p align="center"><strong>My design system, components and agent rules, as Markdown files you can hand to any agent.</strong></p>

<p align="center">
  <img alt="Static site" src="https://img.shields.io/badge/site-static-000000">
  <img alt="Zero dependencies" src="https://img.shields.io/badge/dependencies-0-30D158">
  <img alt="Build step: optional" src="https://img.shields.io/badge/build-node%20scripts%2Fbuild.mjs-8E8E93">
</p>

Open the [live library](https://mathieudvv.github.io/dotmd/) or start with the actual [Peek command bar](previews/img/command-bar.gif) and [Loocal composer](previews/img/loocal-trays.gif) captures.

Each file in `md/` covers one thing, from the OLED palette and the island to the writing voice and the house rules for agents. The library shows previews and gives each component a **Copy prompt** action. The component title opens the same technical guide the prompt links to. **Copy system prompt** on the homepage copies the complete house-style brief with links to the icon and component libraries.

Technical guides open with reference captures where available, followed by implementation details and source examples. Download the whole library as [one Markdown file](dist/all.md) or as [skill folders](dist/dotmd-skills.zip). To install a single skill, save its Markdown file as `.claude/skills/<name>/SKILL.md`.

Every file starts with `name` and `description` frontmatter, so it works as a Claude skill unchanged.

## The library

| Category | Files |
| --- | --- |
| Agents | `house-style` (start here), `agent-rules` |
| Design | `oled`, `paper`, `type`, `motion` |
| Components | `notch`, `island`, `destination-bar`, `model-selector`, `errand-bots`, `tool-capsules`, `command-bar`, `agents-popover`, `liquid-metal`, `dither`, `ascii-field`, `pass-card`, `personas`, `composer-trays`, `voice-mode`, `live-activity`, `new-tab`, `page-color`, `metal-nav`, `body-3d`, `onboarding`, `settings-sheet`, `midna-desktop`, `onbun-kit` |
| Platform | `swiftui-ink` |
| Writing | `voice`, `readme` |

## Previews and icons

- **Previews are real captures.** Web apps (Soma, onbun.app) were captured in a browser, and the Swift apps (Peek Mobile, Loocal) were built and run in the iOS Simulator. Peek's Mac shots come from its README media. They live in `previews/img/`, and `previews/previews.json` maps each file to its captures.
- **Motion captures** include Loocal’s model selector, paint transition, composer trays, persona editor, agent persona picker and voice mode, plus Soma’s 3D body and measurement zoom. Midna’s widget gallery uses the app’s own wide and compact renders.
- **Icons** are the homemade sets from Peek, Loocal, Onbun and Midna, as SVG in `icons/<set>/`. `scripts/extract-peek-icons.py` converts Peek's set straight from `PeekIcons.swift`, and `scripts/make-icons.py` ports the others from their SwiftUI, JS and WPF sources. The site's Icons page copies or downloads each one, or all of them as `dist/dotmd-icons.zip`.
- **Loocal artwork** is also available as transparent PNGs. Agent faces, shapes and tints come from the app’s SwiftUI bot renderer. Tool islands come from `IslandArt.swift` with example names and symbols. Both sets are included in the icon archive.

## Add or change a file

1. Write `md/<category>/<name>.md` with frontmatter:
   ```markdown
   ---
   name: my-thing
   description: What it is, then “Use when …”. This line decides when an agent loads it.
   ---

   # My thing
   ```
2. Put a `## Reference captures` section immediately after the title. Link to actual screenshots, recordings, or original app renders in `previews/img/`, in the same order as `previews/previews.json`. Use a `## References` section with relevant assets or sources when footage is unavailable.
3. Run `node scripts/build.mjs` to regenerate `dist/` (catalog, static guides, Markdown and ZIP downloads). The Pages workflow does this on every push too.

## Run locally

```bash
node scripts/serve.mjs
```

Then open http://localhost:4173. Copied prompts use the preview site’s current origin, so the component title and prompt resolve to the same guide in local and published builds.

## Publish

Push to `main` on GitHub and set **Settings → Pages → Source** to **GitHub Actions**. `.github/workflows/pages.yml` builds and deploys.

<sub>Distilled from Peek, Soma, Loocal, Onbun, Midna, Unified, Nboard, PENNA and the tempofolio portfolio.</sub>
