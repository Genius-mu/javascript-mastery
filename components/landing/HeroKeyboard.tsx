"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { LESSONS, TOTAL_LESSONS, unitOf } from "@/lib/content";
import { SHORT_TITLES, unitColor } from "@/lib/content/look";
import { PUZZLES, WARMUP_KEYS } from "@/lib/content/warmup";
import { useGame } from "@/lib/game/store";
import { tokenize } from "@/lib/highlight";
import { playSound } from "@/lib/sound";

const KEYS = LESSONS.filter((lesson) => WARMUP_KEYS.includes(lesson.id));

function Code({ text }: { text: string }) {
  return tokenize(text).map((token, index) => (
    <span key={index} className={`tok-${token.kind}`}>
      {token.text}
    </span>
  ));
}

/** A keyboard of lessons. Three small gaps to fill, right on the first screen. */
export function HeroKeyboard() {
  const { sound } = useGame();
  const [round, setRound] = useState(0);
  const [pressed, setPressed] = useState<number | null>(null);

  const puzzle = PUZZLES[round];
  const solved = pressed !== null && puzzle.answers.includes(pressed);
  const isLast = round === PUZZLES.length - 1;
  const key = KEYS.find((lesson) => lesson.id === pressed);

  const press = (id: number) => {
    if (solved) return;
    setPressed(id);
    playSound(puzzle.answers.includes(id) ? "right" : "press", sound);
  };

  let message = puzzle.goal;
  if (key && solved) message = isLast ? `${puzzle.solved} Every key here is a lesson.` : puzzle.solved;
  else if (key) message = `${key.keycap} is for ${SHORT_TITLES[key.id].toLowerCase()}, day ${key.day}. Try another key.`;

  return (
    <div className="keyboard-case rounded-[28px] p-3 pb-5 sm:p-5 sm:pb-7">
      <div className="mb-5 grid items-center gap-x-6 gap-y-3 rounded-2xl bg-[#120a1b] px-4 py-4 sm:px-6 md:grid-cols-[1fr_auto]">
        <div className="min-w-0">
          <p className="overflow-x-auto font-mono text-lg whitespace-pre [font-variant-ligatures:none] sm:text-2xl">
            <Code text={puzzle.before} />
            <span
              className="mx-0.5 inline-grid h-[1.5em] min-w-[2.6em] place-items-center rounded-lg align-middle px-2 font-bold text-night"
              style={{ background: key ? unitColor(unitOf(key.id).number) : "var(--color-line)" }}
            >
              {key?.keycap}
            </span>
            <Code text={puzzle.after} />
          </p>
          <p role="status" className={`mt-2 min-h-12 leading-snug sm:min-h-6 ${solved ? "font-semibold text-mint" : ""}`}>
            {message}
          </p>
        </div>
        <div className="flex items-center gap-4">
          <span className="flex gap-1.5" role="img" aria-label={`Line ${round + 1} of ${PUZZLES.length}`}>
            {PUZZLES.map((item, index) => (
              <span
                key={item.goal}
                className={`size-3 rounded-[4px] ${index < round || (index === round && solved) ? "bg-mint" : index === round ? "bg-ink" : "bg-raised"}`}
              />
            ))}
          </span>
          <button
            type="button"
            className="key min-h-11 py-2"
            style={solved ? ({ "--k": "var(--color-mint)" } as React.CSSProperties) : undefined}
            disabled={!solved}
            onClick={() => {
              setRound(isLast ? 0 : round + 1);
              setPressed(null);
            }}
          >
            {isLast ? "Play again" : "Next line"}
            <Icon name={isLast ? "reset" : "next"} className="size-4" />
          </button>
        </div>
      </div>

      <div className="hero-keys" role="group" aria-label={`${KEYS.length} of the ${TOTAL_LESSONS} lesson keys`}>
        {KEYS.map((lesson, index) => (
          <button
            key={lesson.id}
            type="button"
            aria-label={`${lesson.keycap}, ${SHORT_TITLES[lesson.id]}`}
            aria-pressed={pressed === lesson.id}
            data-choice={(!solved && puzzle.choices.includes(lesson.id)) || undefined}
            className="hero-key"
            style={{ "--k": unitColor(unitOf(lesson.id).number), "--i": index } as React.CSSProperties}
            onClick={() => press(lesson.id)}
          >
            {lesson.keycap}
          </button>
        ))}
      </div>
    </div>
  );
}
