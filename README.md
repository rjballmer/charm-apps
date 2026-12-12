# Charm Apps

Single-purpose apps for the Muse Charm — personal instruments, not tiny phone apps.

Each app is one self-contained HTML file designed for the Charm's 480×480 round-cornered screen: one glance, one tap, done in seconds. No build step, no dependencies, no tracking.

## Use an app

1. Send this repo to your Muse.
2. Say: “Build me the `<app name>` Charm app from this repo.”
3. Personalize the config block at the top of the app's HTML file (name, level, teams, timers) before loading it as a Space on your Charm.

You can also open any app's `index.html` in a browser to preview it. Apply a 144px corner clip to see what the hardware will cut off.

## Apps

| App | What it does | Hardware |
| --- | --- | --- |
| [Pocket 2048](apps/pocket-2048/) | Swipe, merge, breathe — 2048 redesigned calm | Touch, speaker |
| [Tilt Labyrinth](apps/tilt-labyrinth/) | Roll the marble home — a daily maze, tilted | Accelerometer, touch |
| [The Game Master](apps/game-master/) | A story narrated live by an AI game master, inside a designed arc | Voice, touch |

## Design principles

- **One job.** If it needs a keyboard or a list longer than five items, it is not a Charm app yet.
- **Glanceable.** Huge type, flat backgrounds, at least 4.5:1 contrast. True black is free on AMOLED.
- **Safe box.** All readable and tappable content lives inset 48px from every edge, clear of the camera cutout at the top.
- **First tap wakes sensors.** Motion and sound apps show a deliberate “tap to start” moment; sensor readings do not flow until the screen is touched.
- **Dark-mode safe.** Every app declares its color scheme so the Charm's locked dark mode does not invert it.
- **Private by default.** No analytics, no external network calls, and no personal data unless an app's README explicitly says otherwise.

The full hardware spec and gotchas live in [`shared/charm-spec.md`](shared/charm-spec.md).

## Repo structure

```
apps/<app-name>/index.html   one self-contained app per folder
apps/<app-name>/README.md    what it does, hardware, config, screenshot
shared/charm-spec.md         screen, safe box, sensor and dark-mode rules
docs/app-template.md         checklist for adding a new app
```

## Contributing

See [`CONTRIBUTING.md`](CONTRIBUTING.md). Forks and pull requests are welcome; every change is reviewed before it lands, especially anything touching sensors, camera, microphone, or the network.

## License

MIT — see [`LICENSE`](LICENSE). Use these, remix them, ship your own.

_Independent project. Not affiliated with or endorsed by Meta or Muse._
