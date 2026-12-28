"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { listSessions } from "@/lib/storage";
import { unfinished } from "@/lib/game-result";
import { getPersona } from "@/lib/personas";
import type { Session } from "@/lib/types";

export default function YourGames() {
  const [games, setGames] = useState<Session[]>([]);
  useEffect(() => setGames(unfinished(listSessions())), []);
  if (games.length === 0) return null;

  return (
    <section className="panel" style={{ padding: 16, marginBottom: 32 }}>
      <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 8 }}>Unfinished games</h2>
      {games.slice(0, 5).map((g) => (
        <Link
          key={g.id}
          href={`/play/${g.personaId}/session/${g.id}`}
          style={{ display: "flex", gap: 12, padding: "10px 0", fontSize: 14, borderTop: "1px solid var(--border)" }}
        >
          <span style={{ flex: 1 }}>{getPersona(g.personaId)?.role.split(" at ")[0] ?? "Buyer"}</span>
          <span style={{ color: "var(--text-muted)" }} className="tabular">
            {g.turns.length} {g.turns.length === 1 ? "turn" : "turns"} · {new Date(g.startedAt).toLocaleDateString()}
          </span>
        </Link>
      ))}
    </section>
  );
}
