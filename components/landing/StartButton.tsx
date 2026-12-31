"use client";

import Link from "next/link";
import { nextLessonId } from "@/lib/game/state";
import { useGame } from "@/lib/game/store";

/** New visitors set up first. Returning learners go straight to their next lesson. */
export function StartButton({ className = "" }: { className?: string }) {
  const state = useGame();
  const next = nextLessonId(state);
  const returning = state.started || Object.keys(state.lessons).length > 0;
  const href = !returning ? "/start" : next ? `/learn/day/${next}` : "/learn";
  const label = !returning ? "Start learning" : next ? `Continue day ${next}` : "Open your path";
  return (
    <Link href={href} className={`key ${className}`}>
      {label}
    </Link>
  );
}
