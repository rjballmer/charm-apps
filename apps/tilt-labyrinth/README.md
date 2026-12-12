# Tilt Labyrinth

Roll the amber marble to the glowing goal by tilting your Muse Charm.
A new maze every day, endless practice mazes after that, best times kept.

![Tilt Labyrinth](screenshot.png) <!-- screenshot pending device capture -->

## Play
Tap once to wake the sensors — your hold angle at that moment becomes
"level". Tilt gently; the marble has momentum. No sensors handy?
Drag to tilt instead, or use arrow keys.

## Design
Stillwater direction (see `../../docs/design-direction.md`): deep-water
background, sand walls, one hero object, HUD whispers. Haptics carry
wall contact; sound is a single soft chime at the goal — a lesson from
Pocket 2048 playtesting, where merge tones at every move annoyed.

## Config
Edit `CONFIG` at the top of `index.html`: maze size, tilt sensitivity,
sound, haptics.

## Tests
```bash
node --test labyrinth.test.mjs
```
Logic (maze generation, physics, collision) is pure and extracted from
the shipped file by the tests, so what is tested is what runs.

## License
MIT, same as the repo. Original implementation.
