# Muse Charm app spec

Measured on real hardware by community builders. Get these right and an app looks native.

## The five numbers

| Thing | Number | What it means |
| --- | --- | --- |
| Viewport | 480 × 480 CSS px | Design on a 480 square and scale to fit. |
| Corner radius | 144px squircle | Do not round your stage — the hardware clips it. Preview with a 144px clip-path. |
| Safe box | Inset 48px every side | All readable and tappable content lives at x 48–432, y 48–432. |
| Camera zone | x 176–304, y 0–64 | Keep-clear box around the teardrop camera cutout. Never draw a fake lens. |
| Taps & type | Taps ≥ 48px | Type minimums: labels 13px, body 17px, values 28px, hero 48px. |

Full-width elements only between y 144–336. Text needs flat backgrounds at ≥ 4.5:1 contrast; true black (`#000`) is free on AMOLED.

## Hardware available

- **Screen:** 2-inch round-cornered AMOLED, touch-only, camera cutout at top.
- **Motion:** accelerometer, gyroscope, and orientation via the Generic Sensor API at 60Hz — levels, shake detection, tilt controls, spin, gesture triggers.
- **Touch:** multi-touch via Pointer Events; single tap, double tap, and long-press work reliably.
- **Sound:** Web Audio for tones, effects, and instruments.
- **Battery:** readable via `navigator.getBattery()`.

## Two traps

**Locked dark mode.** The Charm is locked to dark mode system-wide, and its WebView auto-darkens any page that does not declare a color scheme. A light app will look fine on a phone and render inverted on the device. One line fixes it, and it is not optional:

```html
<meta name="color-scheme" content="light only"> <!-- or "dark only", matching your design -->
```

**Sensors need a first tap.** The WebView delivers zero sensor readings until the user touches the screen once. No error — readings just sit at “waiting.” Show a big “Start Sensors — tap to wake” button while readings are not flowing, hide it once readings are fresh (arrived within two seconds), and judge liveness by freshness, never by the first reading.

Smaller gotchas: orientation streams yaw only (derive pitch/roll from the accelerometer); gyroscope values are rad/s (× 180/π for °/s).

## Reference

Community design guide and working examples: <https://github.com/jdtimothy/muse-charm-apps-demo>
