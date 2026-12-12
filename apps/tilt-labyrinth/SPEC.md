# Tilt Labyrinth — Spec

## Problem
The wooden labyrinth is the classic tilt toy: roll a marble through a
maze by tilting the board. The Charm has an accelerometer, a round
screen, and no other input that matters — a natural fit, and a game
with a goal, mastery, and near-misses (the exact things the killed
Pocket Squish toy lacked, per Rex's playtest verdict, Dec 12 2026).

## Player experience
- One marble, one maze, one glowing goal. Tilt the Charm to roll.
- Daily maze (seeded by date) plus endless "next maze" for practice.
- Timer and best time per maze; finishing is celebrated quietly.
- Calm Stillwater look: deep water, sand walls, amber marble.

## Acceptance criteria
- [x] Maze generation is deterministic per seed; every cell reachable.
- [x] Marble physics: tilt acceleration, damping, wall collision with
      gentle bounce; marble can never tunnel through a wall at max speed.
- [x] Sensors wake on first tap; calibration captured at start so the
      player's natural hold angle is "level".
- [x] Fully playable without sensors: drag to tilt (and arrow keys).
- [x] Timer, best time per seed persisted, goal detection, new-maze flow.
- [x] Haptic tick on wall contact (throttled), soft goal chime.
- [x] Stillwater palette, safe box, camera zone clear.
- [x] Pure logic tested in `labyrinth.test.mjs`; no network, no analytics.

## Config (top of index.html)
| Key | Default | Meaning |
|---|---|---|
| `cols` / `rows` | 7 / 7 | Maze size in cells |
| `tiltGain` | 1 | Sensor sensitivity |
| `sound` | true | Goal chime on/off |
| `haptics` | true | Wall-contact ticks |
