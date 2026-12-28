import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

// The page's own code, with its bundler-style imports pointed at real files.
const dir = mkdtempSync(join(tmpdir(), 'streak-'));
for (const name of ['puzzle-storage', 'elo', 'tokens']) {
  const src = readFileSync(new URL(`../src/lib/${name}.ts`, import.meta.url), 'utf8');
  writeFileSync(join(dir, `${name}.mts`), src.replace(/from "\.\/([\w-]+)"/g, 'from "./$1.mts"'));
}
let saved = null;
globalThis.window = { localStorage: { getItem: () => saved, setItem: (_, v) => { saved = v; } } };
const { getPuzzleState, recordSolve, todayKey } = await import(pathToFileURL(join(dir, 'puzzle-storage.mts')).href);

const daysAgo = n => todayKey(new Date(Date.now() - n * 86_400_000));
const streakAfter = n => {
  saved = JSON.stringify({ currentStreak: 5, longestStreak: 9, lastDailyDate: daysAgo(n) });
  return getPuzzleState();
};

test('a streak survives until the day after the last daily', () => {
  assert.equal(streakAfter(0).currentStreak, 5);
  assert.equal(streakAfter(1).currentStreak, 5);
});
test('after a missed day it reads as over, and the best run is kept', () => {
  assert.equal(streakAfter(2).currentStreak, 0);
  assert.equal(streakAfter(2).longestStreak, 9);
});
test('picking another answer after solving today keeps the streak', () => {
  saved = JSON.stringify({ currentStreak: 5, longestStreak: 9, lastDailyDate: daysAgo(1), solvedDailyDates: [], solves: [], rating: { rating: 1500, rd: 350, volatility: 0.06 } });
  const pick = i => recordSolve({ puzzleId: 'p', pickedIndex: i, bestIndex: 0, pickedEval: 0, puzzleDifficulty: 1500, timeRemainingSec: 1, isDaily: true, todayKey: daysAgo(0) });
  assert.equal(pick(0).newStreak, 6);
  assert.equal(pick(1).newStreak, 6);
});
test('a first wrong answer still ends it', () => {
  streakAfter(1);
  assert.equal(recordSolve({ puzzleId: 'p', pickedIndex: 1, bestIndex: 0, pickedEval: 0, puzzleDifficulty: 1500, timeRemainingSec: 1, isDaily: true, todayKey: daysAgo(0) }).newStreak, 0);
});
test('running out the clock never gains rating, and only the first try is rated', () => {
  const play = (puzzleId, pickedIndex) => recordSolve({ puzzleId, pickedIndex, bestIndex: 0, pickedEval: 0.8, puzzleDifficulty: 1500, timeRemainingSec: 0 });
  saved = null;
  assert.ok(play('slow', -1).ratingDelta < 0);
  assert.ok(play('new', 0).ratingDelta > 0);
  const before = getPuzzleState().rating.rating;
  assert.deepEqual([play('new', 0), play('slow', 0)].map((r) => [r.ratingDelta, r.rated]), [[0, false], [0, false]]);
  assert.equal(getPuzzleState().rating.rating, before);
});
