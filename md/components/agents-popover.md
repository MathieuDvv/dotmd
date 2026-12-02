---
name: agents-popover
description: Agents popover. A compact list of the coding agents (Claude Code, Codex) running on this machine, showing what each is doing now, its last few steps, and a pulsing status dot (working, waiting for you, idle), opened from a small pill in the toolbar. Use to surface background agents, builds or jobs inside another app without a dashboard.
---

# Agents popover

## References

- [Peek’s Agents toolbar glyph](../../icons/peek/agents.svg)
- Native sources: `AgentsView.swift` and `AgentMonitor.swift`.

Coding agents run in terminals you can't see. The browser shows them in one small place: a **pill in the toolbar**, present only while agents are running, which opens a **360 pt popover**, one row per session.

## Anatomy

- **Header**: "Agents" (13 semibold) and "Running on this Mac" (11, secondary), with 10 pt of space before the list.
- **Row** (radius 8, continuous), padding 7 / 8:
  - a **7 pt status dot**: green = working (pulses, opacity 1 ↔ .35 over 0.9 s, autoreverse), orange = waiting for you, tertiary grey = idle
  - **title**: the session's own title, 12.5 semibold, truncated
  - **meta**: `Claude Code · project-folder · Working · 2 min ago`, 11 secondary
  - **last 3 steps**, newest first, 11.5. The first is in label colour and the others are tertiary: "Edit Tab.swift", "Run swift build", "Search for LittlePeek"
- **Footer** (11, tertiary): the state of the browser's MCP server. "Peek MCP is off · turn it on in Settings › AI to share tabs", "Peek MCP is on · no agent connected yet", or "Using your tabs: Claude Code".
- Hover: `label colour @ 6%` behind the row. Click: reveal the project folder in Finder.

## Behaviour

- Watches only while AI is on and the pill is wanted. It checks every few seconds and re-reads a transcript only when the file has changed.
- It reads the **end** of each transcript (Claude Code JSONL, Codex rollouts) to get the title, folder, latest tool calls and whether the task is complete. Tool calls are turned into short verb phrases.
- A transcript that has been untouched for a while means the session is open but idle.
- The "2 min ago" keeps counting while the popover is open (20 s timer).
- Accessibility: each row is a button labelled "title, kind, state. activity".

## Rules

- Show nothing when nothing is running. No empty pill.
- Never more than three steps per row, and plain verbs, not raw JSON.
- Colour is status only (green, orange, grey). Everything else is system label colours.

<sub>Distilled from Peek's `AgentsView.swift` and `AgentMonitor.swift`.</sub>
