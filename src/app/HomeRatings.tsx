"use client";

import { useEffect, useState } from "react";
import { getRatings } from "@/lib/storage";
import { getPuzzleState } from "@/lib/puzzle-storage";
import { titleForRating } from "@/lib/tokens";

/** Both ratings live in this browser, so they show a dash until it has been read. */
export default function HomeRatings() {
  const [mine, setMine] = useState<{ game: number; puzzle: number } | null>(null);
  useEffect(() => setMine({ game: getRatings().game.rating, puzzle: getPuzzleState().rating.rating }), []);
  const title = mine && titleForRating(mine.game);

  return (
    <>
      <div className="flex items-baseline gap-2 mb-1">
        <div style={{ fontSize: 36, fontWeight: 800, letterSpacing: "-0.02em" }} className="tabular">{mine ? mine.game.toFixed(0) : "—"}</div>
        {title && <span className={`title-badge ${title.tier}`}>{title.label.replace(" Closer", "")}</span>}
      </div>
      <p style={{ fontSize: 11, color: "var(--text-faint)" }}>
        Everyone starts at 1200. It moves after each rated game.
      </p>
      <div className="flex justify-between" style={{ marginTop: 16, paddingTop: 12, borderTop: "1px solid var(--border)", fontSize: 12 }}>
        <span style={{ color: "var(--text-muted)" }}>Puzzle rating</span>
        <span className="tabular" style={{ fontWeight: 600 }}>{mine ? mine.puzzle.toFixed(0) : "—"}</span>
      </div>
    </>
  );
}
