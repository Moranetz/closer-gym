import test from "node:test";
import assert from "node:assert/strict";
import { PUZZLES } from "../src/lib/puzzle-library.ts";

test("every puzzle has four spoken choices and the best one scores highest", () => {
  assert.equal(PUZZLES.length, 20);
  for (const p of PUZZLES) {
    assert.equal(p.candidates.length, 4, p.id);
    const top = Math.max(...p.candidates.map((c) => c.eval));
    assert.equal(p.candidates[p.bestIndex].eval, top, p.id);
    for (const c of p.candidates) assert.doesNotMatch(c.text, /\b(recipient|operator|artifact)\b/i, p.id);
  }
});

test("length does not give the answer away", () => {
  const wins = (pick) =>
    PUZZLES.filter((p) => {
      const n = p.candidates.map((c) => c.text.length);
      return n[p.bestIndex] === pick(...n);
    }).length;
  // Guessing gets 5 of 20.
  assert.ok(wins(Math.max) <= 9, `longest wins ${wins(Math.max)}`);
  assert.ok(wins(Math.min) <= 9, `shortest wins ${wins(Math.min)}`);
});
