// Unit tests for Pocket 2048 pure logic.
// Run: node --test apps/pocket-2048/game.test.mjs
// Logic is extracted from index.html so the shipped single file is what gets tested.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const html = readFileSync(new URL("./index.html", import.meta.url), "utf8");
const afterStart = html.split("/* LOGIC START")[1];
const logic = afterStart.slice(afterStart.indexOf("*/") + 2).split("/* LOGIC END */")[0];
const CONFIG = { target: 2048 };
const { createGame, move, spawn, hasMoves } = new Function(
  "CONFIG",
  logic + "\nreturn { createGame, move, spawn, hasMoves };"
)(CONFIG);

// Deterministic RNG: cycles through given values.
const rngOf = (...values) => {
  let i = 0;
  return () => values[i++ % values.length];
};
// RNG that always spawns a 2 in the first empty cell.
const rngFirst2 = rngOf(0, 0);

const stateOf = (rows, extra = {}) => {
  let id = 1;
  const tiles = [];
  rows.forEach((row, r) => row.forEach((value, c) => {
    if (value) tiles.push({ id: id++, value, r, c });
  }));
  return { tiles, score: 0, nextId: id, over: false, won: false, keepPlaying: false, ...extra };
};
const boardOf = state => {
  const rows = Array.from({ length: 4 }, () => [0, 0, 0, 0]);
  for (const t of state.tiles) rows[t.r][t.c] = t.value;
  return rows;
};

test("createGame spawns exactly two tiles", () => {
  const game = createGame(rngFirst2);
  assert.equal(game.tiles.length, 2);
  assert.equal(game.score, 0);
});

test("equal tiles merge and score the merged value", () => {
  const s = stateOf([[2, 2, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]);
  const result = move(s, "left", rngFirst2);
  assert.equal(result.moved, true);
  assert.equal(result.gained, 4);
  assert.equal(result.score, 4);
  assert.equal(boardOf(result)[0][0], 4);
});

test("a merged tile cannot merge again in the same move", () => {
  const s = stateOf([[2, 2, 4, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]);
  const result = move(s, "left", rngFirst2);
  // 2+2=4 in slot 0, original 4 slides to slot 1 — not 8.
  assert.deepEqual(boardOf(result)[0].slice(0, 2), [4, 4]);
  assert.equal(result.gained, 4);
});

test("four equal tiles merge into two pairs", () => {
  const s = stateOf([[2, 2, 2, 2], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]);
  const result = move(s, "left", rngFirst2);
  assert.deepEqual(boardOf(result)[0].slice(0, 2), [4, 4]);
  assert.equal(result.gained, 8);
});

test("tiles slide across gaps before merging", () => {
  const s = stateOf([[2, 0, 0, 2], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]);
  const result = move(s, "right", rngFirst2);
  assert.equal(boardOf(result)[0][3], 4);
});

test("vertical moves merge along columns", () => {
  const s = stateOf([[2, 0, 0, 0], [0, 0, 0, 0], [2, 0, 0, 0], [4, 0, 0, 0]]);
  const result = move(s, "down", rngFirst2);
  const col = boardOf(result).map(row => row[0]);
  assert.deepEqual(col.slice(2), [4, 4]); // merged 4 above the original 4
});

test("a move that changes nothing spawns nothing", () => {
  const s = stateOf([[2, 4, 8, 16], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]);
  const result = move(s, "left", rngFirst2);
  assert.equal(result.moved, false);
  assert.equal(result.tiles.length, 4);
  assert.equal(result.spawnedId, null);
});

test("spawn adds a 2 at 90% and a 4 at 10%", () => {
  const s = stateOf([[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]);
  assert.equal(spawn(s, rngOf(0, 0.89)).tiles[0].value, 2);
  assert.equal(spawn(s, rngOf(0, 0.91)).tiles[0].value, 4);
});

test("game over when the board is full with no adjacent equals", () => {
  const s = stateOf([
    [2, 4, 2, 4],
    [4, 2, 4, 2],
    [2, 4, 2, 4],
    [4, 2, 4, 2],
  ]);
  assert.equal(hasMoves(s.tiles), false);
  const result = move(s, "left", rngFirst2);
  assert.equal(result.moved, false);
});

test("reaching the target wins", () => {
  const s = stateOf([[1024, 1024, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]);
  const result = move(s, "left", rngFirst2);
  assert.equal(result.won, true);
  assert.equal(boardOf(result)[0][0], 2048);
});
