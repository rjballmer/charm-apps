# Pocket 2048

Swipe, merge, breathe. The familiar 2048, redesigned calm for the Charm:
Stillwater palette, tiles that deepen sand → sage → teal → clay as values
grow, soft merge tones with haptic punctuation, and no scolding fail states.

## Use it

Send this repo to your Muse and say: "Build me the Pocket 2048 Charm app
from this repo." Or open `index.html` in a browser and play with arrow keys.

- Swipe to slide tiles; equal tiles merge.
- Undo restores the exact prior board and score.
- Best score and the in-progress game persist on the device.
- Reaching 2048 offers "keep going"; running out of moves offers a fresh
  board or an undo.

## Hardware

- Touch (swipe), speaker (soft merge tones, unlock on first tap)
- No sensors. Sound can be disabled in config.

## Config

Edit the config block at the top of the script in `index.html`:

| Option | Default | What it changes |
| --- | --- | --- |
| `target` | `2048` | Tile value that triggers the win state |
| `sound` | `true` | Soft merge tones on/off |
| `haptics` | `true` | Vibration punctuation on slides/merges |

Theme colors are CSS custom properties at the top of the style block, so a
palette swap (Dawn Garden, Indigo Dusk) is a token change, not a redesign.
See [`../../docs/design-direction.md`](../../docs/design-direction.md).

## Development

Spec and acceptance criteria: [`SPEC.md`](SPEC.md). Pure game logic lives
between `LOGIC START` / `LOGIC END` markers in `index.html` and is unit
tested against the shipped file:

```sh
node --test apps/pocket-2048/game.test.mjs
```

## Privacy

No analytics, no network calls, nothing leaves the device. Score and game
state are stored in local storage only.

## Lineage

Original implementation inspired by
[2048 by Gabriele Cirulli](https://github.com/gabrielecirulli/2048) (MIT).
No upstream code copied.
