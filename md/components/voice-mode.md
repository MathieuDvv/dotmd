---
name: voice-mode
description: Voice mode. A full-screen conversation where a soft white hill rises from the bottom, its shape swelling with your voice and the reply, with a small face that listens and thinks. What you said shows in italic serif and the reply streams in large serif above. Two buttons only, mic and close. Use for full-duplex voice assistants.
---

# Voice mode

## Reference captures

- [The white voice surface rises from the composer](../../previews/img/loocal-voice.gif) · Loocal · iOS Simulator
- [Voice mode with the transcript and face](../../previews/img/loocal-voice.jpg) · Loocal · iOS Simulator

Tap the waveform beside Send and the page becomes a conversation. It's black, with one **white hill** rising from the bottom edge. The hill is the voice. It swells and drifts while someone speaks and settles while Loocal thinks. Everything else is type.

## Anatomy

- **Status** at the top centre, in small grey text: Listening, Thinking or Speaking, with a soft shimmer while active.
- **Your words** in *Instrument Serif italic*, grey, right-aligned.
- **The reply** in large Instrument Serif roman. It streams in word by word, and older lines fade to grey as new ones come.
- **The hill**: a white organic shape glued to the bottom edge, with a soft glow above it. While thinking, a small face (a closed-eye arc ‿) sits on its crest.
- **Controls** on the hill: a grey mic button (mute) and a black × (end), each 60 pt.

## Behaviour

- **Full duplex**: it never stops listening. The mic is echo-cancelled, transcribed and voice-detected on device. Loocal ducks the moment you make a sound and stops as soon as your words are clear, keeping only what you heard.
- **Answers early**: it starts writing its reply during your pauses and commits when your turn ends (a 1.1 s pause), then speaks the opening clause while the rest is still being written.
- Turns are saved into the current chat. The voice is a system voice, or the on-device Kokoro "Natural" voices.

## Rules

- No waveform bars or orb. The hill is the only visual for sound.
- Type does the talking: serif for the conversation, sans only for the status.
- Two buttons, no menus. Settings live in Settings › Voice.

<sub>Distilled from Loocal's `VoiceConversation.swift`. Captured in the iOS Simulator (scripted demo voice).</sub>
