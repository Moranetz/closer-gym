import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const dir = mkdtempSync(join(tmpdir(), 'result-'));
for (const name of ['game-result', 'elo', 'tokens']) {
  const src = readFileSync(new URL(`../src/lib/${name}.ts`, import.meta.url), 'utf8');
  writeFileSync(join(dir, `${name}.mts`), src.replace(/from "\.\/([\w-]+)"/g, 'from "./$1.mts"'));
}
const { settle, takeBackUnanswered, unfinished, finished } = await import(pathToFileURL(join(dir, 'game-result.mts')).href);

const me = { rating: 1200, rd: 350, volatility: 0.06 };
const game = (extra = {}) => ({ id: 'g', personaId: 'p', intendedTechniques: [], turns: [], startedAt: 1, ...extra });

test('finished games are listed newest first, without the open ones', () => {
  const all = [game({ id: 'a', startedAt: 1, resigned: true }), game({ id: 'b', startedAt: 2 }), game({ id: 'c', startedAt: 3, scorecard: { composite: 5 } })];
  assert.deepEqual(finished(all).map((g) => g.id), ['c', 'a']);
});

test('resigning is a loss even when the conversation was graded a win', () => {
  assert.ok(settle(game({ resigned: true, scorecard: { composite: 9 } }), me, 1300).session.ratingDelta < 0);
  assert.ok(settle(game({ scorecard: { composite: 9 } }), me, 1300).session.ratingDelta > 0);
});
test('a game that was never graded leaves the rating alone', () => assert.equal(settle(game(), me, 1300), null));
test('a result is applied once', () => {
  const { session, state } = settle(game({ resigned: true }), me, 1300);
  assert.equal(settle(session, state, 1300), null);
});
test('an unanswered line is handed back', () => {
  const turns = [{ role: 'operator', text: 'a' }, { role: 'persona', text: 'b' }, { role: 'operator', text: 'c' }];
  const { session, line } = takeBackUnanswered(game({ turns }));
  assert.equal(line, 'c');
  assert.equal(session.turns.length, 2);
  assert.equal(takeBackUnanswered(session).line, '');
});
test('only started, undecided games are listed, newest first', () => {
  const turns = [{ role: 'operator', text: 'a' }];
  const list = unfinished([game({ id: 'old', turns }), game({ id: 'new', turns, startedAt: 2 }), game({ id: 'empty' }), game({ id: 'gone', turns, resigned: true })]);
  assert.deepEqual(list.map((g) => g.id), ['new', 'old']);
});
test('a rating between two bands still has a title', async () => {
  const { titleForRating } = await import(pathToFileURL(join(dir, 'tokens.mts')).href);
  for (let r = 1200; r < 2400; r += 0.25) assert.equal(titleForRating(r).label, titleForRating(Math.round(r)).label);
});
