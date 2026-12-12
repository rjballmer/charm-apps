/* Story state: inspectable, validated. The narrator reads state before
   every beat and writes it after; impossible transitions are rejected
   here, never narrated around. */

export const BEATS = [
  "departure", "stowaway", "throwing", "island",
  "maras-secret", "rival", "lighthouse", "choice",
];

export function createState(campaign = "stillwater-voyage") {
  return {
    campaign,
    chapter: 1,
    beat: "departure",
    beatTurns: 0,
    location: "the Meridian, departing",
    inventory: ["the lamp"],
    flags: {},
    characters: {
      mara: { alive: true, trust: 0 },
      tam: { alive: true, trust: 0 },
      stowaway: { alive: true, trust: 0 },
      rival: { alive: true, trust: 0 },
    },
    canon: [],
    finished: false,
  };
}

export function validateTransition(state, action) {
  const errors = [];
  if (state.finished) errors.push("campaign already finished");
  if (action.beat !== undefined && !BEATS.includes(action.beat))
    errors.push(`unknown beat: ${action.beat}`);
  if (action.beat !== undefined &&
      BEATS.indexOf(action.beat) < BEATS.indexOf(state.beat))
    errors.push(`beat cannot move backward: ${state.beat} -> ${action.beat}`);
  for (const item of action.spend ?? [])
    if (!state.inventory.includes(item))
      errors.push(`cannot spend unheld item: ${item}`);
  for (const name of action.speaks ?? []) {
    const c = state.characters[name];
    if (!c) errors.push(`unknown character: ${name}`);
    else if (!c.alive) errors.push(`dead character cannot speak: ${name}`);
  }
  if ((action.spend ?? []).includes("the lamp"))
    errors.push("canon: the lamp must never be spent or extinguished");
  return { ok: errors.length === 0, errors };
}

export function applyTransition(state, action) {
  const { ok, errors } = validateTransition(state, action);
  if (!ok) throw new Error(errors.join("; "));
  const next = structuredClone(state);
  if (action.beat && action.beat !== state.beat) {
    next.beat = action.beat;
    next.beatTurns = 0;
  } else {
    next.beatTurns += 1;
  }
  if (action.chapter) next.chapter = action.chapter;
  if (action.location) next.location = action.location;
  for (const item of action.gain ?? [])
    if (!next.inventory.includes(item)) next.inventory.push(item);
  for (const item of action.spend ?? [])
    next.inventory = next.inventory.filter(i => i !== item);
  Object.assign(next.flags, action.flags ?? {});
  for (const [name, delta] of Object.entries(action.trust ?? {}))
    if (next.characters[name]) next.characters[name].trust += delta;
  for (const fact of action.canon ?? []) next.canon.push(fact);
  if (action.finished) next.finished = true;
  return next;
}
