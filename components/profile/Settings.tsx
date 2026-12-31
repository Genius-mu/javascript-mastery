"use client";

import { useState } from "react";
import { Dialog } from "@/components/ui/Dialog";
import { Icon } from "@/components/ui/Icon";
import { DAILY_GOALS } from "@/lib/game/rules";
import { game, useGame } from "@/lib/game/store";
import { playSound } from "@/lib/sound";

export function Settings() {
  const { goal, sound } = useGame();
  const [confirming, setConfirming] = useState(false);

  return (
    <section aria-labelledby="settings" className="grid gap-6">
      <h2 id="settings" className="text-xl font-bold">
        Settings
      </h2>
      <GoalPicker value={goal} onChange={(xp) => game.setGoal(xp)} />
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          className="key"
          data-tone="quiet"
          aria-pressed={sound}
          onClick={() => {
            game.toggleSound();
            playSound("right", !sound);
          }}
        >
          <Icon name={sound ? "sound" : "mute"} /> Sound {sound ? "on" : "off"}
        </button>
        <button type="button" className="key" data-tone="quiet" onClick={() => setConfirming(true)}>
          <Icon name="reset" /> Reset progress
        </button>
      </div>

      <Dialog open={confirming} onClose={() => setConfirming(false)} title="Reset all progress?">
        <p className="leading-relaxed">
          This deletes your XP, gems, streak, stars, badges, notes and saved code. You cannot undo it.
        </p>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            className="key"
            style={{ "--k": "var(--color-red)" } as React.CSSProperties}
            onClick={() => {
              game.reset();
              setConfirming(false);
            }}
          >
            Reset progress
          </button>
          <button type="button" className="key" data-tone="quiet" onClick={() => setConfirming(false)}>
            Keep it
          </button>
        </div>
      </Dialog>
    </section>
  );
}

export function GoalPicker({ value, onChange }: { value: number; onChange: (xp: number) => void }) {
  return (
    <fieldset>
      <legend className="mb-3 font-semibold">Daily goal</legend>
      <div className="grid gap-4 sm:grid-cols-3">
        {DAILY_GOALS.map((option) => (
          <button
            key={option.xp}
            type="button"
            aria-pressed={value === option.xp}
            data-down={value === option.xp}
            data-tone={value === option.xp ? undefined : "quiet"}
            className="key flex-col gap-1 py-4"
            style={value === option.xp ? ({ "--k": "var(--color-yellow)" } as React.CSSProperties) : undefined}
            onClick={() => onChange(option.xp)}
          >
            <span className="text-lg font-bold">{option.label}</span>
            <span className="text-sm font-normal">
              {option.xp} XP. {option.detail}
            </span>
          </button>
        ))}
      </div>
    </fieldset>
  );
}
