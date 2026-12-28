"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { listSessions } from "@/lib/storage";
import { finished, gameScore, unfinished } from "@/lib/game-result";
import { getPersona } from "@/lib/personas";
import type { Session } from "@/lib/types";

const RESULT = { 0: "Loss", 0.5: "Draw", 1: "Win" } as const;

export default function YourGames() {
  const [games, setGames] = useState<Session[]>([]);
  useEffect(() => setGames(listSessions()), []);
  const open = unfinished(games);
  const done = finished(games);

  return (
    <>
      <GameList title="Unfinished games" games={open.slice(0, 5)} path="" note={(g) => `${g.turns.length} ${g.turns.length === 1 ? "turn" : "turns"}`} />
      <GameList title="Finished games" games={done.slice(0, 10)} path="/review" note={(g) => RESULT[gameScore(g) ?? 0]} />
    </>
  );
}

function GameList({ title, games, path, note }: { title: string; games: Session[]; path: string; note: (g: Session) => string }) {
  if (games.length === 0) return null;
  return (
    <section className="panel" style={{ padding: 16, marginBottom: 32 }}>
      <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 8 }}>{title}</h2>
      {games.map((g) => (
        <Link
          key={g.id}
          href={`/play/${g.personaId}/session/${g.id}${path}`}
          style={{ display: "flex", gap: 12, padding: "10px 0", fontSize: 14, borderTop: "1px solid var(--border)" }}
        >
          <span style={{ flex: 1 }}>{getPersona(g.personaId)?.role.split(" at ")[0] ?? "Buyer"}</span>
          <span style={{ color: "var(--text-muted)" }} className="tabular">
            {note(g)} · {new Date(g.startedAt).toLocaleDateString()}
          </span>
        </Link>
      ))}
    </section>
  );
}
