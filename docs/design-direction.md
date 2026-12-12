# Design direction — Stillwater

Calm at a glance, easy to get lost in for ten minutes. One object per screen,
deep-water backgrounds, natural color, slow spring motion, soft sound.
No menus, no chrome, nothing shouting.

Mockups were reviewed Dec 12, 2026 (Pocket 2048, Pocket Squish, Tilt
Labyrinth at Charm proportions: 480×480 squircle, camera cutout, 48px safe
box). This doc is the durable record of that direction.

## Palette — natural, desaturated

| Name | Hex | Use |
| --- | --- | --- |
| Deep water | `#08131a` | Background base (true-black AMOLED with a teal breath) |
| Sand | `#e6ddc8` | Low values, light surfaces |
| Sage | `#a8c3ae` | Mid values, walls, calm accents |
| Teal | `#4f8577` | Deep values, primary accent |
| Amber | `#d9a05b` | The one warm focal point (marble, high tiles) |
| Clay | `#c97e4e` | Highest values, warmth, never alarm red |

Warm accents only where the eye should land. Progress reads as color
deepening (sand → sage → teal → clay), not as alarms.

## Type and layout

- Rounded geometric sans, tabular numerals.
- One hero object; HUD whispers at the edges (score/time small, letterspaced
  uppercase labels).
- 48px safe box, camera zone always clear.
- Hint line at the bottom in three calm verbs: "Swipe · merge · breathe",
  "Press · stretch · breathe", "Tilt · roll · arrive".

## Motion and sound

- Slow springs, ease-out, nothing snaps.
- Merge = gentle pop, not explosion.
- Soft sine tones; pitch follows the action (squish depth, merge value).
- Haptics as punctuation, never buzzing.

## Feel rules

- Pick up and play in under two seconds; no menus before play.
- No fail states that scold; restart is one gesture.
- Progress is quiet: color, trail, best time/score.
- Ten calm minutes beats thirty loud seconds.
- Numbers/position carry meaning; color carries calm (colorblind-safe by
  design, contrast ≥ 4.5:1 for text).

## Per app

- **Pocket 2048** — tiles graduate sand → sage → deep teal → clay as values
  grow. Score/best in the HUD, clear of the camera cutout.
- **Pocket Squish** — one jelly object, eyes closed, denting under the
  finger. Flavor dots are the only UI.
- **Tilt Labyrinth** — rounded sage walls, one warm amber marble, dotted
  trail of where you've been, goal as a quiet ring.

## Decision (Dec 12, 2026)

Stillwater is the starting direction. Two alternates were mocked in the same
layout system and are kept as future themes, not discarded:

- **Dawn Garden** — warm light: cream `#f7ead2`, butter, olive, terracotta.
  Friendliest at a glance; watch night glare, AMOLED power, contrast on cream.
- **Indigo Dusk** — twilight: indigo `#191636`, lavender, mint, rose. Calm
  but magical; watch saturation drifting "gaming".

Theme tokens should stay swappable (CSS custom properties) so a future
light/dark pairing — e.g. a Stillwater light mode with Indigo Dusk as dark —
is a palette swap, not a redesign. Build the first app first; themes later.
