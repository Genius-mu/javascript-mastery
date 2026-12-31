"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { GoalPicker } from "@/components/profile/Settings";
import { nextLessonId } from "@/lib/game/state";
import { game, useGame } from "@/lib/game/store";

export function StartForm() {
  const router = useRouter();
  const state = useGame();
  const [typedName, setTypedName] = useState<string | null>(null);
  const [goal, setGoal] = useState<number | null>(null);
  const name = typedName ?? state.name;

  return (
    <form
      className="grid gap-9"
      onSubmit={(event) => {
        event.preventDefault();
        game.start(name, goal ?? state.goal);
        const next = nextLessonId(state);
        router.push(next === 1 ? "/learn/day/1" : "/learn");
      }}
    >
      <div>
        <h1 className="text-4xl font-extrabold tracking-tight">Two quick things</h1>
        <p className="mt-3 text-lg leading-relaxed text-soft">
          No email and no password. Your progress is saved in this browser.
        </p>
      </div>
      <label className="grid gap-3 font-semibold">
        What should we call you?
        <input
          value={name}
          onChange={(event) => setTypedName(event.target.value)}
          required
          pattern=".*\S.*"
          title="Type at least one letter"
          maxLength={40}
          autoComplete="given-name"
          className="min-h-14 rounded-xl border-2 border-line bg-panel px-4 text-lg font-normal"
        />
      </label>
      <GoalPicker value={goal ?? state.goal} onChange={setGoal} />
      <button type="submit" className="key justify-self-start px-8 text-lg">
        Start learning
      </button>
    </form>
  );
}
