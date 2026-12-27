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
const { getPuzzleState, todayKey } = await import(pathToFileURL(join(dir, 'puzzle-storage.mts')).href);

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
