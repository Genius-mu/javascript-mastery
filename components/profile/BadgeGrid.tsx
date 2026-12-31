"use client";

import { BADGES } from "@/lib/game/badges";
import { useGame } from "@/lib/game/store";

export function BadgeGrid() {
  const state = useGame();
  return (
    <section aria-labelledby="badges">
      <h2 id="badges" className="mb-5 text-xl font-bold">
        Badges, {Object.keys(state.badges).length} of {BADGES.length}
      </h2>
      <ul className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
        {BADGES.map((badge) => {
          const won = badge.id in state.badges;
          const progress = Math.min(badge.progress(state), badge.target);
          return (
            <li key={badge.id} className="flex items-center gap-4">
              <span
                className={`keycap shrink-0 [--size:3.75rem] ${
                  won ? "[--k:var(--color-yellow)]" : "[--k:var(--color-raised)] text-soft"
                }`}
              >
                {badge.keycap}
              </span>
              <span>
                <strong className="block">{badge.title}</strong>
                <span className="text-sm text-soft">
                  {badge.detail}
                  {!won && badge.target > 1 && ` (${progress}/${badge.target})`}
                </span>
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
