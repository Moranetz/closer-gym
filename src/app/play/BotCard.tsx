"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { getRatings } from "@/lib/storage";
import { INITIAL_RATING } from "@/lib/tokens";

/** Opens a buyer once the player's own rating, which lives in this browser, is within 200 of theirs. */
export default function BotCard({ href, rating, children }: { href: string; rating: number; children: ReactNode }) {
  const [mine, setMine] = useState<number>(INITIAL_RATING);
  useEffect(() => setMine(getRatings().game.rating), []);

  if (rating <= mine + 200) return <Link href={href} className="bot-card">{children}</Link>;
  return (
    <div className="bot-card locked">
      {children}
      <p style={{ fontSize: 11, color: "var(--text-faint)", textAlign: "center", marginTop: 4 }}>
        🔒 Reach {rating - 200} to unlock
      </p>
    </div>
  );
}
