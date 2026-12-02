---
name: house-style
description: Direction for designing a complete interface in the dot.md house style. Covers hierarchy, layout, materials, type, icons, motion, writing, accessible states, and how to extend the design system with new components. Use as the design brief for new screens and apps or to unify an existing interface.
---

# House style

## Reference captures

- [Soma](../../previews/img/soma-body.jpg) · Soma · web
- [Loocal](../../previews/img/loocal-paint-page.jpg) · Loocal · iOS Simulator
- [Peek](../../previews/img/peek-mobile-newtab.jpg) · Peek Mobile · iOS Simulator
- [Loocal errands](../../previews/img/loocal-errand-crew.jpg) · Loocal · iOS Simulator
- [Onbun](../../previews/img/onbun-island-open.jpg) · onbun.app · live
- [Midna’s System widget](../../previews/img/midna/system.png) · Midna · app widget preview

Design an interface that makes the user's work easy to see and act on. The default mood is quiet, tactile, and precise. A few well-placed elements should carry the whole screen. Let the product's content provide the character, then choose one authored detail that rewards a closer look. A screen should still read clearly when the imagery and motion are gone.

## Set the hierarchy before styling

Identify what the user came to accomplish, what they need to understand before acting, and what they should see after the action. Give the main object or action the strongest position, scale, and contrast. Quiet supporting information through spacing and type. Put implementation detail, long-form explanation, and occasional settings one intentional action away. Keep consequential state and recovery in view when they matter.

Group by purpose. Align related text and controls to a shared edge. Use space for the first level of separation, a hairline for the next, and a distinct surface when it marks a real change in context. A short stack can sit directly on the page. A boundary is useful when it defines a new interaction area, keeps scrolling content legible, or signals that a surface floats above the page. Let dense screens stay dense where the work benefits from comparison. Give an isolated action room when it needs attention.

Design narrow widths, landscape, and text enlargement from the same hierarchy. Let layouts reflow, wrap, or split at meaningful points. Keep the primary action reachable, and let secondary tools move to a predictable place. Use safe areas on edge-to-edge surfaces and check that software keyboards, scroll containers, and long labels leave the controls usable.

## Give each visual treatment a job

In an OLED appearance, use pure black for the canvas and raise supporting surfaces in slight steps. Keep the top edges and dividers restrained so related content can read as one surface. Reserve pronounced borders for controls, focus, and areas that need a clear edge. Use shadow to show actual elevation. In a light appearance, think paper and ink. Keep the same hierarchy and roles, adjust their contrast, and let edges carry the weight. Use the host platform's material when it contributes depth or communicates a familiar interaction.

Keep structural UI neutral. Colour earns its place by expressing content, identity, selection, or a semantic state such as an error. When content supplies an accent, choose a readable foreground and keep that accent close to the source. Keep a strong accent local so it doesn't compete with the main content or imply a status it doesn't represent. Pair status colour with a label, shape, or icon.

Match shape to purpose. A panel groups information, a chip carries a value or state, and a pill feels like something to press or hold. Share a small set of radii and use tighter inner corners when shapes nest. Make the geometry of a new control feel related to the rest of the interface. Use one expressive material or illustration where it has a reason to exist. Dots, halftone, and ASCII can provide soft texture. Keep them out of the reading area. Give decorative artwork enough room to work on its own.

## Typography and language

Use Geist or the platform's existing neutral sans for the interface. Use Instrument Serif for a headline or a moment that deserves a slower read. Italic can put emphasis on a few words when the sentence benefits from it. Keep the type system small. Distinguish headings, body text, and controls through size, weight, and spacing. Reserve monospace for code, identifiers, technical metadata, and figures where alignment matters. Use tabular numerals for changing or comparable measurements.

Write labels that name the action or destination. Use a short sentence when the state, consequence, or next step needs explanation. Keep helper copy near the control it explains. Indicate what changed after an action and what to do if it failed. Empty states should tell the user what belongs there or how to start. For missing data, use a clear unavailable state and preserve the difference between zero, loading, and unknown. Check the hierarchy with realistic copy, long names, and the languages the product supports.

## Icons and references

Start with the [dot.md icon library](../../#/icons) for authored glyphs and artwork. Preserve the existing geometry of brand marks and custom assets. For common controls, use the project's established family. If the project needs a family, consider [Lucide](https://lucide.dev/icons) or [Hugeicons Stroke Rounded](https://hugeicons.com/docs/features/icon-library). Choose a consistent outline or fill style across the surface. Match apparent weight, corner treatment, and optical centering at the rendered size. Use `currentColor` for monochrome UI glyphs and give icon-only controls an accessible name. Use an actual label for unfamiliar or ambiguous actions.

Consult the [component library](../../#/library/components) when an existing pattern fits the user's task. Read its linked technical guide for behavior, states, and reference material. Adapt the pattern to the actual content, platform, and layout. Let the task determine which parts of the library are relevant.

## Motion and interaction

Give movement a reason. It can show that a press registered, indicate where a surface came from, or connect two states of the same object. Respond to input immediately. Use a short settling curve for feedback, and give larger changes enough time for their relationship to be understood. Preserve continuity of position, focus, and selection when an interface moves. Keep ambient motion secondary to the work and make it pausable when it loops.

Use conventional interactions for the platform. A novel gesture can make an experience distinctive, and the action should still have a path through visible controls, keyboard input, or assistive technology where appropriate. Make focus and selection clear. Keep tap targets comfortable even if their visible glyphs are small. Under reduced motion, keep the same information and outcome through a static state or a brief change in opacity.

## Design a new component

1. **Define its job.** Write down who uses it, what input it accepts, what it shows, and how the user knows it worked. Decide which states belong inside the component and which belong to the surrounding screen.
2. **Choose the closest existing foundation.** Reuse the app's type, colour roles, spacing, icon family, controls, and motion. Start with the simplest layout that holds real content. Add a new visual treatment when it clarifies a behavior or makes an important action easier to find.
3. **Design the complete interaction.** Cover the default state, hover or focus where applicable, press, selection, and disabled behavior. Add empty, loading, success, and error states when the operation calls for them. Keep feedback near its cause. State how to recover and what input is preserved when a request fails.
4. **Give it a stable contract.** Define the slots, inputs, and events callers can rely on. Keep page-level navigation and data decisions with the page. Let the component handle its own accessibility semantics and local interaction. Introduce a variant only when it represents a recurring need.
5. **Verify it in context.** Use representative data and a real screen. Check compact and expanded sizes, keyboard and touch, focus order, contrast, long content, and reduced motion. Look for an element you can remove or combine while keeping the task understandable. Document the behavior and any deliberate deviation where the next builder can find it.
