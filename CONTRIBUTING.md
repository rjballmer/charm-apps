# Contributing

Thanks for building for the Charm. The bar is simple: an app should do one job, in one glance or one tap, safely.

## Adding an app

1. Create `apps/<app-name>/index.html` — a single self-contained HTML file. No build step, no external dependencies.
2. Add `apps/<app-name>/README.md` using [`docs/app-template.md`](docs/app-template.md): what it does, hardware used, config options, and a screenshot.
3. Follow [`shared/charm-spec.md`](shared/charm-spec.md): 480×480 viewport, 48px safe box, camera keep-clear zone, dark-mode color-scheme declaration, first-tap sensor pattern.
4. Put personalization in a clearly marked config block at the top of the file, with generic defaults. No real names, photos, locations, tokens, or personal data in code, examples, or screenshots.
5. Add your app to the table in the top-level `README.md`.

## Safety rules

- No analytics or tracking.
- No external network calls by default. If an app truly needs one, say so loudly in its README and explain what leaves the device.
- Disclose every sensor, camera, or microphone use in the app README.
- Never commit secrets. If you think one slipped in, say so in the pull request immediately — rotating it matters more than hiding it.

## Pull requests

Fork the repo, branch, and open a PR. Every PR is reviewed before merging, with extra scrutiny for sensor, camera, microphone, and network code. Keep PRs to one app or one fix so review stays fast.
