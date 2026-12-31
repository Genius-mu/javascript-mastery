"use client";

import { Icon } from "@/components/ui/Icon";
import { FREEZE_PRICE, MAX_FREEZES } from "@/lib/game/rules";
import { game, useGame } from "@/lib/game/store";

export function FreezeShop() {
  const { gems, freezes } = useGame();
  const full = freezes >= MAX_FREEZES;
  const short = FREEZE_PRICE - gems;
  return (
    <section aria-labelledby="freeze" className="flex flex-wrap items-center gap-5 rounded-2xl bg-panel p-5">
      <span className="keycap shrink-0 [--k:var(--color-sky)] [--size:3.75rem]">
        <Icon name="snow" className="size-7" />
      </span>
      <div className="min-w-0 flex-1 basis-52">
        <h2 id="freeze" className="text-lg font-bold">
          Streak freeze
        </h2>
        <p className="leading-relaxed text-soft">
          Saves your streak when you miss a day. You have {freezes} of {MAX_FREEZES}.
        </p>
      </div>
      <button
        type="button"
        className="key"
        style={{ "--k": "var(--color-sky)" } as React.CSSProperties}
        disabled={full || short > 0}
        onClick={() => game.buyFreeze()}
      >
        {full ? "Fully stocked" : short > 0 ? `${short} more gems needed` : `Buy for ${FREEZE_PRICE} gems`}
      </button>
    </section>
  );
}
