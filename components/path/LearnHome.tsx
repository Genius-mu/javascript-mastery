"use client";

import Link from "next/link";
import { useState } from "react";
import { Confetti } from "@/components/rewards/Confetti";
import { Dialog } from "@/components/ui/Dialog";
import { Icon } from "@/components/ui/Icon";
import { UNITS, type Unit, getLesson } from "@/lib/content";
import { GEMS } from "@/lib/game/rules";
import { nextLessonId } from "@/lib/game/state";
import { game, useGame } from "@/lib/game/store";
import { playSound } from "@/lib/sound";
import { DailyGoal } from "./DailyGoal";
import { UnitPath } from "./UnitPath";

export function LearnHome() {
  const state = useGame();
  const [opened, setOpened] = useState<Unit | null>(null);
  const next = getLesson(nextLessonId(state) ?? 0);

  const openChest = (unit: Unit) => {
    game.openChest(unit.id);
    playSound("win", state.sound);
    setOpened(unit);
  };

  return (
    <div className="grid items-start gap-10 lg:grid-cols-[1fr_20rem] lg:gap-14">
      <aside className="grid gap-5 lg:sticky lg:top-28 lg:order-2">
        <section aria-label="Next up" className="grid gap-4 rounded-2xl bg-panel p-5">
          {next ? (
            <>
              <div>
                <p className="text-sm text-soft">Next up, day {next.day}</p>
                <h1 className="mt-1 text-xl font-bold">{next.title}</h1>
              </div>
              <Link href={`/learn/day/${next.id}`} className="key">
                {Object.keys(state.lessons).length ? "Continue" : "Start your first lesson"}
              </Link>
            </>
          ) : (
            <>
              <h1 className="text-xl font-bold">You finished the whole course</h1>
              <Link href="/certificate" className="key">
                Get your certificate
              </Link>
            </>
          )}
        </section>
        <DailyGoal />
      </aside>

      <div className="grid min-w-0 gap-16">
        {UNITS.map((unit) => (
          <UnitPath key={unit.id} unit={unit} onOpenChest={openChest} />
        ))}
      </div>

      {opened && <Confetti />}
      <Dialog open={Boolean(opened)} onClose={() => setOpened(null)} title={`Unit ${opened?.number ?? ""} chest`}>
        <p className="flex items-center gap-3 text-3xl font-bold">
          <Icon name="gem" className="size-9 text-link" /> +{GEMS.unitChest} gems
        </p>
        <p className="leading-relaxed text-soft">
          You finished every lesson in {opened?.title}. Spend gems on a streak freeze in your profile.
        </p>
        <button type="button" className="key justify-self-start" onClick={() => setOpened(null)}>
          Continue
        </button>
      </Dialog>
    </div>
  );
}
