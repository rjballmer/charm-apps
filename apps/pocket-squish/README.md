# Pocket Squish

Press, stretch, breathe. One jelly squishy on a deep-water background: it
dents under your finger, stretches when you drag, wobbles back when you let
go, and breathes quietly when left alone. No score, no goal, no fail state.

## Use it

Send this repo to your Muse and say: "Build me the Pocket Squish Charm app
from this repo." Or open `index.html` in a browser and press with a mouse.

- Press to dent, drag to stretch, release for the wobble and a soft pop
  whose pitch bends with squish depth.
- Five flavors — peach, mint, berry, sky, cream. Tap a dot or double-tap
  the blob to cycle. Your flavor is remembered.
- Tilt the Charm and the squishy drifts gently; shake for a jiggle.

## Hardware

- Touch, speaker (soft pop, unlocks on first tap)
- Accelerometer/orientation for tilt and shake — sensors wake on first
  tap, and the toy is fully usable without them.

## Config

Edit the config block at the top of the script in `index.html`:

| Option | Default | What it changes |
| --- | --- | --- |
| `sound` | `true` | Soft pop tone on/off |
| `defaultFlavor` | `0` (peach) | Starting flavor index 0–4 |

Theme colors are CSS custom properties; flavor palettes live in the
`FLAVORS` table in the logic block. See
[`../../docs/design-direction.md`](../../docs/design-direction.md).

## Development

Spec and acceptance criteria: [`SPEC.md`](SPEC.md). Pure physics lives
between `LOGIC START` / `LOGIC END` markers in `index.html` and is unit
tested against the shipped file:

```sh
node --test apps/pocket-squish/squish.test.mjs
```

## Privacy

No analytics, no network calls, nothing leaves the device. Flavor choice is
stored in local storage only.
