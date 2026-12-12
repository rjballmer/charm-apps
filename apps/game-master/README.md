# The Game Master

A story game narrated live by an AI game master who improvises inside
a designed arc — Choose Your Own Adventure's choices, Zork's freedom,
neither's fixed map.

The hard part is not narration, it's *not drifting*. The harness:

- `campaigns/<name>/STORY.md` — canon: arc, required beats, world rules
- `campaigns/<name>/CHARACTERS.md` — character cards with knowledge limits
- `SKILL.md` — the narrator playbook: turn protocol, pacing, fairness
- `state.mjs` + `state.test.mjs` — inspectable story state with a
  validator that rejects impossible transitions

## Campaigns
- **The Stillwater Voyage** — carry the last lit lamp across a drowned
  world to a lighthouse that appears on no chart.

## Tests
```bash
node --test state.test.mjs
```
