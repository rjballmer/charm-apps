# Pocket Squish — spec

Issue-style spec, written before code (Dec 12, 2026). Second app in the
sequence: Pocket 2048 → Pocket Squish → Tilt Labyrinth → Mission.

## Problem

A toy, not a game: the Charm equivalent of the squishies Roman and Rex are
obsessed with. No score, no goal, no fail state — one jelly object that dents
under a finger, stretches when dragged, and wobbles back. Calm enough for
Ryan, instantly understood by the boys, beautiful enough to demo in one GIF.

## Users

- Roman (10) and Rex (7): press, stretch, shake, change flavors.
- Ryan: a ten-second calm reset between things.
- Public repo visitors: evidence of animation/physics craft and design taste.

## Acceptance criteria

- [x] One hero blob, Stillwater deep-water background, eyes-closed face,
      flavor dots are the only UI besides the whisper HUD.
- [x] Press dents the blob at the finger; drag stretches it toward the
      finger; release wobbles back with spring physics and settles calm.
- [x] Idle breathing: slow, subtle scale oscillation. Never frantic.
- [x] Five flavors (peach, mint, berry, sky, cream); tap a dot or
      double-tap the blob to cycle. Flavor persists across reloads.
- [x] Soft pop tone on release; pitch bends with squish depth. Audio unlocks
      on first tap; can be disabled in config.
- [x] Tilt shifts the blob's resting place gently (sensors wake on first
      tap; app is fully usable with no sensor data). Shake = jiggle impulse.
- [x] One touch at a time: extra fingers never fight over the blob.
- [x] All content inside the 48px safe box, clear of the camera zone;
      `color-scheme: dark only` declared. No analytics, no network calls.
- [x] Pure physics logic is unit-tested (`squish.test.mjs`, `node --test`):
      spring settles, press/drag/release behavior, wobble decay, flavor cycle.

## Out of scope for v1

- Multiple blobs, splitting/merging, games or scores of any kind.
- Saving photos/sharing. Themes beyond flavor colors.

## Naming

Generic "squish" only — no squishy brand names or likenesses.
