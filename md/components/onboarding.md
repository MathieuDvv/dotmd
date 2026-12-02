---
name: onboarding
description: Onboarding. Four full-screen steps with a live 3D body picker, notification and data choices, a gesture guide, segmented progress and an ASCII ocean backdrop. Body and data choices are saved when the page dissolves into home. Use for first-run flows that need an illustration choice and explicit consent.
---

# Onboarding

## Reference captures

- [The body picker with the male illustration](../../previews/img/soma-onboard-male.jpg) · Soma · web, sample data
- [The same step with the female illustration](../../previews/img/soma-onboard-female.jpg) · Soma · web, sample data
- [Welcome and progress](../../previews/img/soma-onboard-1.jpg) · Soma · web, sample data
- [Notification and data consent choices](../../previews/img/soma-onboard-consent.jpg) · Soma · web, sample data

Four steps lead into home with a dissolve. Soma saves the body and data choices when you tap **Begin**.

| Step | Headline | Content |
| --- | --- | --- |
| 1 | **Welcome.** | One line: "Soma turns your wearable into one summary, one body and one conversation. Nothing to set up." |
| 2 | **Which body feels like you?** | The 3D body, large. **Male** / **Female** pills swap the model live. "Only the illustration changes. Your measurements stay the same, and you can switch in Settings." |
| 3 | **Before we start.** | Notifications toggle, a required consent checkbox (what is sent, to whom, why) and an optional one for third-party AI. Continue stays disabled until the required box is ticked. |
| 4 | **That’s all there is.** | Three gesture tips (Tap, Drag and pinch, Ask) and the **Begin** button. |

## Anatomy

- **Progress**: four short segments centred at the top. Done steps are white, the current one is longer, and future ones are grey. There's a back arrow on the left from step 2.
- **Headline**: Instrument Serif-style serif, ~44 px, sentence with a full stop.
- **Body copy**: one paragraph in secondary grey.
- **Continue**: a full-width capsule, 56 px tall, black with a hairline and a soft glow, the label left-aligned and → on the right.
- **Background**: the ASCII ocean (see `ascii-field`) in a different hue per step, faint.

## Rules

- One decision per screen, and every choice can be changed later (say where).
- Consent is explicit, named and specific. It's never pre-ticked or bundled.
- Save body and data choices at the last step. Turning on notifications can open the system permission prompt immediately.
- Exit with a dissolve into the home screen, not a slide.

<sub>Distilled from Soma's `Onboarding.tsx`. Captured live (web, "Replay onboarding" in Settings).</sub>
