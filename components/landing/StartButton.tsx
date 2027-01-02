"use client";

import Link from "next/link";
import { nextLessonId } from "@/lib/game/state";
import { useGame } from "@/lib/game/store";

/** New visitors set up first. Returning learners go straight to their next lesson. */
export function useStart(): { href: string; label: string } {
  const state = useGame();
  const next = nextLessonId(state);
  if (!state.started && Object.keys(state.lessons).length === 0) return { href: "/start", label: "Start learning" };
  return next
    ? { href: `/learn/day/${next}`, label: `Continue day ${next}` }
    : { href: "/learn", label: "Open your path" };
}

export function StartButton({ className = "" }: { className?: string }) {
  const { href, label } = useStart();
  return (
    <Link href={href} className={`key ${className}`}>
      {label}
    </Link>
  );
}
