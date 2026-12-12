import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

/* Extract the pure logic from the shipped file so tests run what ships. */
const html = readFileSync(new URL("./index.html", import.meta.url), "utf8");
const logic = html.split("/* == logic:start == */")[1].split("/* == logic:end == */")[0];
const { generateMaze, wallSegments, createGame, stepGame } =
  new Function(logic + "; return { generateMaze, wallSegments, createGame, stepGame };")();

const CELL = 312 / 7, ORIGIN = 84;

test("maze generation is deterministic per seed", () => {
  const a = generateMaze(20261212, 7, 7);
  const b = generateMaze(20261212, 7, 7);
  assert.deepEqual(a.cells.map(c => c.walls), b.cells.map(c => c.walls));
  const c = generateMaze(20261213, 7, 7);
  assert.notDeepEqual(a.cells.map(x => x.walls), c.cells.map(x => x.walls));
});

test("every cell is reachable from the start", () => {
  for (const seed of [1, 42, 20261212, 987654321]) {
    const maze = generateMaze(seed, 7, 7);
    const seen = new Set(["0,0"]);
    const queue = [maze.cells[0]];
    const DIRS = [[0, -1, 0], [1, 0, 1], [0, 1, 2], [-1, 0, 3]];
    while (queue.length) {
      const cur = queue.pop();
      for (const [dx, dy, wall] of DIRS) {
        if (cur.walls[wall]) continue;
        const nx = cur.x + dx, ny = cur.y + dy;
        const key = nx + "," + ny;
        if (nx < 0 || ny < 0 || nx >= 7 || ny >= 7 || seen.has(key)) continue;
        seen.add(key);
        queue.push(maze.cells[ny * 7 + nx]);
      }
    }
    assert.equal(seen.size, 49, `seed ${seed}`);
  }
});

test("walls are symmetric between neighbors and the border is closed", () => {
  const maze = generateMaze(7, 7, 7);
  for (const c of maze.cells) {
    if (c.x < 6) assert.equal(c.walls[1], maze.cells[c.y * 7 + c.x + 1].walls[3]);
    if (c.y < 6) assert.equal(c.walls[2], maze.cells[(c.y + 1) * 7 + c.x].walls[0]);
    if (c.x === 0) assert.equal(c.walls[3], true);
    if (c.y === 0) assert.equal(c.walls[0], true);
    if (c.x === 6) assert.equal(c.walls[1], true);
    if (c.y === 6) assert.equal(c.walls[2], true);
  }
});

test("tilt accelerates the marble and damping settles it", () => {
  const game = createGame(42, 7, 7, CELL, ORIGIN);
  const startX = game.marble.x;
  for (let i = 0; i < 30; i++) stepGame(game, { x: 1, y: 0 }, 1 / 60);
  assert.ok(game.marble.x > startX, "marble moved right");
  for (let i = 0; i < 600; i++) stepGame(game, { x: 0, y: 0 }, 1 / 60);
  assert.ok(Math.hypot(game.marble.vx, game.marble.vy) < 1, "marble settled");
});

test("marble never tunnels through walls at max tilt", () => {
  const game = createGame(20261212, 7, 7, CELL, ORIGIN);
  for (let i = 0; i < 3600; i++) {
    const tilt = { x: Math.sin(i / 90), y: Math.cos(i / 70) };
    stepGame(game, tilt, 1 / 60);
    const m = game.marble;
    assert.ok(m.x > ORIGIN && m.x < ORIGIN + 312, "inside board x");
    assert.ok(m.y > ORIGIN && m.y < ORIGIN + 312, "inside board y");
    for (const seg of game.segments) {
      const dx = seg.x2 - seg.x1, dy = seg.y2 - seg.y1;
      const len2 = dx * dx + dy * dy;
      let t = ((m.x - seg.x1) * dx + (m.y - seg.y1) * dy) / len2;
      t = Math.max(0, Math.min(1, t));
      const dist = Math.hypot(m.x - (seg.x1 + t * dx), m.y - (seg.y1 + t * dy));
      assert.ok(dist >= m.r + 3.4, `no wall penetration at step ${i}`);
    }
    if (game.won) break;
  }
});

test("reaching the goal wins", () => {
  const game = createGame(42, 7, 7, CELL, ORIGIN);
  game.marble.x = game.goal.x;
  game.marble.y = game.goal.y;
  stepGame(game, { x: 0, y: 0 }, 1 / 60);
  assert.equal(game.won, true);
});

test("wall segments cover the border", () => {
  const maze = generateMaze(3, 7, 7);
  const segs = wallSegments(maze, CELL, ORIGIN);
  assert.ok(segs.length > 40);
  assert.ok(segs.some(s => s.y1 === ORIGIN && s.y2 === ORIGIN), "top border present");
});
