# Pocket 2048 — spec

Issue-style spec, written before code (Dec 12, 2026). First app in the
sequence: Pocket 2048 → Pocket Squish → Tilt Labyrinth → Mission.

## Problem

A familiar, calm, ten-minute game for the Charm that needs zero explanation,
works for a parent and for kids, and shows well publicly as quality work.
2048's rules are instantly understood; the Charm twist is design restraint
(Stillwater direction, see `docs/design-direction.md`), not new mechanics.

## Users

- Ryan: a calm game to get lost in for ten minutes.
- Roman (10) and Rex (7): pick up and play with no instructions.
- Public repo visitors: evidence of design + engineering quality.

## Acceptance criteria

- [x] 4×4 grid, swipe (touch) and arrow keys (browser preview) to slide.
- [x] Equal tiles merge once per move; score increases by merged value.
- [x] A new tile (2 at 90%, 4 at 10%) spawns only after a move that changed
      the board.
- [x] One swipe = one move: duplicate pointer events from the WebView must
      never chain moves (each chained move would spawn a tile and re-merge).
- [x] Undo restores the exact prior state (board and score).
- [x] Best score and in-progress game persist across reloads.
- [x] Reaching 2048 shows a quiet win state with "keep going"; no moves left
      shows game over with one-gesture restart. No scolding.
- [x] Stillwater palette; tiles deepen sand → sage → teal → clay by value;
      numbers carry meaning (colorblind-safe), text contrast ≥ 4.5:1.
- [x] All content inside the 48px safe box, clear of the camera zone;
      `color-scheme: dark only` declared.
- [x] Soft merge tone (pitch follows value), sound unlocks on first tap,
      can be disabled in config. No analytics, no network calls.
- [x] Haptic punctuation scaled by merge size; tone kept low/quiet/short
      (device feedback Dec 12: original tone annoyed at every merge).
- [x] Pure game logic is unit-tested (`game.test.mjs`, `node --test`):
      merging, no double-merge, spawn rules, game over, win.

## Out of scope for v1

- Tilt-to-slide mode (planned v2 experiment with deadzone + return-to-neutral).
- Themes (Dawn Garden / Indigo Dusk are future palette swaps via CSS tokens).
- Leaderboards, accounts, sharing.

## Lineage

Original implementation inspired by 2048 by Gabriele Cirulli (MIT).
No upstream code copied; credit in the app README.
