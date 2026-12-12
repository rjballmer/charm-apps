# The Game Master — Spec

## Problem
Choose Your Own Adventure had fixed branches; Zork had a parser and a
fixed map. An AI narrator can improvise inside a designed arc — a game
master across the table — but unconstrained improvisation drifts into
mush. This app is the harness that keeps an AI narrator on-plot:
canon, character cards, inspectable state, a narrator playbook, and
chapter gates.

## Identity
**The Game Master** is the game; campaigns are chapters of it. The
Game Master is a character — warm, wry, remembers everything across
campaigns — who deals the player a world and narrates consequences.
First campaign: **The Stillwater Voyage**
(`campaigns/stillwater-voyage/`).

## Player experience
- Voice-first on the Charm: the Game Master speaks the beat, the
  screen shows scene + 2–3 named choices; player taps or answers
  freeform by voice.
- Chapters ~10 minutes, save/resume, cliffhanger endings.
- Solo mode and a co-op mode for two players sharing decisions.

## Acceptance criteria
- [x] Story bible per campaign: arc, required beats, world rules, tone.
- [x] Character cards: want / fear / secret / voice / knowledge limits.
- [x] State schema + validator with tests: impossible transitions
      (spending unheld items, dead characters speaking, unknown
      beats) are rejected, never narrated.
- [x] Narrator skill: turn protocol, pacing budget, choice rules,
      puzzle fairness, drift correction at chapter gates.
- [ ] Charm Space: scene + choices UI, voice in/out, state sync.
- [ ] Chapter 1 playtested end-to-end on device.

## Design
Stillwater direction. One scene, whisper HUD (chapter · beat),
choices as large tap targets. No pretentious hint lines.
