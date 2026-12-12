# App README template

Copy this into `apps/<app-name>/README.md` and fill it in.

```markdown
# <App Name>

One line: what it does, in one glance or one tap.

![Screenshot](screenshot.png)

## Use it

Send this repo to your Muse and say: “Build me the <app name> Charm app from this repo.”

## Hardware

- Touch / accelerometer / gyroscope / speaker / battery (list what applies)
- Sensors wake on first tap: yes/no

## Config

Edit the config block at the top of `index.html`:

| Option | Default | What it changes |
| --- | --- | --- |
| `name` | `"Player"` | Name shown on screen |

## Privacy

No analytics, no network calls, nothing leaves the device.
(Or state plainly what does, and why.)
```

## Pre-publish checklist

- [ ] Single self-contained `index.html`, no external dependencies
- [ ] Content inside the 48px safe box, clear of the camera zone
- [ ] Color-scheme meta declared; checked in locked dark mode
- [ ] Sensor apps tested for the first-tap wake pattern
- [ ] Generic defaults — no real names, photos, locations, or tokens
- [ ] Screenshot taken with the 144px corner clip applied
- [ ] Added to the apps table in the top-level README
