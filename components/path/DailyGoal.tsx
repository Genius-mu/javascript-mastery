"use client";

import { Icon } from "@/components/ui/Icon";
import { Meter } from "@/components/ui/Meter";
import { shiftDay } from "@/lib/game/dates";
import { GEMS } from "@/lib/game/rules";
import { today, useGame, useHydrated } from "@/lib/game/store";

/** Today's XP and the last seven days. */
export function DailyGoal() {
  const state = useGame();
  const hydrated = useHydrated();
  const now = today();
  const earned = state.history[now] ?? 0;
  const reached = earned >= state.goal;
  const week = hydrated ? Array.from({ length: 7 }, (_, i) => shiftDay(now, i - 6)) : [];

  return (
    <section aria-label="Daily goal" className="grid gap-4 rounded-2xl bg-panel p-5">
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="text-lg font-bold">Today</h2>
        <span className="tabular-nums">
          {earned} / {state.goal} XP
        </span>
      </div>
      <Meter value={earned} max={state.goal} label="Daily goal" color="var(--color-orange)" />
      <p className="text-sm text-soft">
        {reached ? "Goal reached. Come back tomorrow to grow your streak." : `Reach your goal to earn ${GEMS.dailyGoal} gems.`}
      </p>
      <ol className="flex min-h-14 justify-between" aria-label="Last seven days">
        {week.map((day) => {
          const active = day in state.history;
          const frozen = state.frozenDays.includes(day);
          const [year, month, date] = day.split("-").map(Number);
          const weekday = new Date(year, month - 1, date).toLocaleDateString("en", { weekday: "short" });
          return (
            <li key={day} className="grid justify-items-center gap-1.5 text-xs">
              <span
                className={`grid size-8 place-items-center rounded-lg ${
                  active ? "bg-orange text-on-key" : frozen ? "bg-sky text-on-key" : "bg-raised"
                } ${day === now ? "outline-2 outline-offset-2 outline-ink" : ""}`}
              >
                {active && <Icon name="flame" className="size-4" />}
                {!active && frozen && <Icon name="snow" className="size-4" />}
              </span>
              <span className={day === now ? "font-bold" : "text-soft"}>{weekday}</span>
              <span className="sr-only">{active ? "practised" : frozen ? "saved by a freeze" : "no practice"}</span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
