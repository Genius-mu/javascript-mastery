"use client";

import Link from "next/link";
import { DailyGoal } from "@/components/path/DailyGoal";
import { Meter } from "@/components/ui/Meter";
import { TOTAL_LESSONS } from "@/lib/content";
import { levelFor } from "@/lib/game/rules";
import { useGame } from "@/lib/game/store";
import { BadgeGrid } from "./BadgeGrid";
import { FreezeShop } from "./FreezeShop";
import { Settings } from "./Settings";

export function ProfileHome() {
  const state = useGame();
  const { level, into, needed } = levelFor(state.xp);
  const lessons = Object.values(state.lessons);
  const stars = lessons.reduce((sum, lesson) => sum + lesson.stars, 0);

  const facts = [
    ["Lessons finished", `${lessons.length} of ${TOTAL_LESSONS}`],
    ["Stars collected", `${stars} of ${TOTAL_LESSONS * 3}`],
    ["Total XP", String(state.xp)],
    ["Best streak", `${state.bestStreak} ${state.bestStreak === 1 ? "day" : "days"}`]
  ];

  return (
    <div className="grid items-start gap-10 lg:grid-cols-[20rem_1fr] lg:gap-14">
      <aside className="grid gap-5 lg:sticky lg:top-28">
        <section className="grid gap-5 rounded-2xl bg-panel p-5">
          <h1 className="text-2xl font-bold [overflow-wrap:anywhere]">{state.name || "Your profile"}</h1>
          <div>
            <div className="mb-2 flex justify-between text-sm">
              <span className="font-semibold">Level {level}</span>
              <span className="text-soft tabular-nums">
                {into} / {needed} XP
              </span>
            </div>
            <Meter value={into} max={needed} label={`Progress to level ${level + 1}`} color="var(--color-yellow)" />
          </div>
          <dl className="grid gap-3">
            {facts.map(([label, value]) => (
              <div key={label} className="flex justify-between gap-4">
                <dt className="text-soft">{label}</dt>
                <dd className="font-semibold tabular-nums">{value}</dd>
              </div>
            ))}
          </dl>
          <Link href="/certificate" className="key" data-tone="quiet">
            Certificate
          </Link>
        </section>
        <DailyGoal />
      </aside>
      <div className="grid gap-12">
        <BadgeGrid />
        <FreezeShop />
        <Settings />
      </div>
    </div>
  );
}
