import type { Session } from "./types";
import type { GlickoState } from "./elo";
import { applyMatch } from "./elo";
import { INITIAL_RD, INITIAL_VOLATILITY } from "./tokens";

/** 1 win, 0.5 draw, 0 loss. Null while a game has neither been graded nor resigned. */
export function gameScore(s: Session): 0 | 0.5 | 1 | null {
  if (s.resigned) return 0;
  if (!s.scorecard) return null;
  const c = s.scorecard.composite;
  return c >= 6 ? 1 : c >= 4 ? 0.5 : 0;
}

/** Applies a finished game to the player's rating, once. Null when there's nothing to apply. */
export function settle(s: Session, me: GlickoState, botRating: number): { session: Session; state: GlickoState } | null {
  const score = gameScore(s);
  if (score === null || s.ratingApplied) return null;
  const opponent: GlickoState = { rating: botRating, rd: INITIAL_RD * 0.4, volatility: INITIAL_VOLATILITY };
  const { state, delta } = applyMatch(me, opponent, score);
  return { state, session: { ...s, ratingApplied: true, ratingDelta: delta, ratingAfter: state.rating } };
}

/** A line the buyer never answered, because the reply failed or the tab closed. Hands it back to be sent again. */
export function takeBackUnanswered(s: Session): { session: Session; line: string } {
  const last = s.turns[s.turns.length - 1];
  if (last?.role !== "operator") return { session: s, line: "" };
  return { session: { ...s, turns: s.turns.slice(0, -1) }, line: last.text };
}

/** Games with a result, newest first. Their reviews are saved, so there has to be a way back to them. */
export function finished(all: Session[]): Session[] {
  return all.filter((s) => gameScore(s) !== null).sort((a, b) => b.startedAt - a.startedAt);
}

/** Games that were started, played and never finished. Newest first. */
export function unfinished(all: Session[]): Session[] {
  return all.filter((s) => gameScore(s) === null && s.turns.length > 0).sort((a, b) => b.startedAt - a.startedAt);
}
