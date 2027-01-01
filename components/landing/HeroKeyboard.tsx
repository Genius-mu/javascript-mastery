"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { LESSONS, TOTAL_LESSONS, unitOf } from "@/lib/content";
import { SHORT_TITLES, unitColor } from "@/lib/content/look";
import { PUZZLES, WARMUP_KEYS } from "@/lib/content/warmup";
import { useGame } from "@/lib/game/store";
import { tokenize } from "@/lib/highlight";
import { playSound } from "@/lib/sound";
import { StartButton } from "./StartButton";

const KEYS = LESSONS.filter((lesson) => WARMUP_KEYS.includes(lesson.id));
/** Keys per row, with the blank keys on each side that give a keyboard its stagger. */
const ROWS = [
  { from: 0, to: 9, left: 0.55, right: 1.05 },
  { from: 9, to: 18, left: 0.85, right: 0.75 },
  { from: 18, to: 26, left: 1.35, right: 1.25 }
];
/** Left out on phones so the grid of six stays even. */
const WIDE_ONLY = [24, 43];

function Code({ text }: { text: string }) {
  return tokenize(text).map((token, index) => (
    <span key={index} className={`tok-${token.kind}`}>
      {token.text}
    </span>
  ));
}

function Blank({ grow }: { grow: number }) {
  return <span aria-hidden="true" className="board-blank" style={{ "--grow": grow } as React.CSSProperties} />;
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
  else if (key)
    message = `${key.keycap} is for ${SHORT_TITLES[key.id].toLowerCase()}, day ${key.day}. Try another key.`;

  return (
    <div className="board">
      <div className="code-surface mb-3! flex items-center justify-between gap-4 rounded-2xl! px-4! py-4! whitespace-normal md:mb-4! md:px-6!">
        <div className="min-w-0">
          <p className="overflow-x-auto text-lg leading-relaxed whitespace-pre md:text-[1.375rem]">
            <Code text={puzzle.before} />
            <span
              className="mx-0.5 inline-grid h-[1.5em] min-w-[2.6em] place-items-center rounded-lg px-2 align-middle font-semibold text-on-key transition-colors"
              style={{ background: key ? unitColor(unitOf(key.id).number) : "var(--color-raised)" }}
            >
              {key?.keycap}
            </span>
            <Code text={puzzle.after} />
          </p>
          <p
            role="status"
            className={`mt-1.5 min-h-[2.75em] font-sans leading-snug sm:min-h-[1.4em] ${solved ? "text-good" : "text-soft"}`}
          >
            {message}
          </p>
        </div>
        <span
          className="flex shrink-0 gap-1.5 self-start pt-3"
          role="img"
          aria-label={`Line ${round + 1} of ${PUZZLES.length}`}
        >
          {PUZZLES.map((item, index) => (
            <span
              key={item.goal}
              className={`h-1.5 w-5 rounded-full transition-colors ${index < round || (index === round && solved) ? "bg-mint" : index === round ? "bg-ink" : "bg-raised"}`}
            />
          ))}
        </span>
      </div>

      <div className="board-keys" role="group" aria-label={`${KEYS.length} of the ${TOTAL_LESSONS} lesson keys`}>
        {ROWS.map((row) => (
          <div key={row.from} className="board-row">
            <Blank grow={row.left} />
            {KEYS.slice(row.from, row.to).map((lesson, index) => (
              <button
                key={lesson.id}
                type="button"
                aria-label={`${lesson.keycap}, ${SHORT_TITLES[lesson.id]}`}
                aria-pressed={pressed === lesson.id}
                data-choice={(!solved && puzzle.choices.includes(lesson.id)) || undefined}
                data-long={lesson.keycap.length > 4 || undefined}
                className={`hero-key ${WIDE_ONLY.includes(lesson.id) ? "max-md:hidden" : ""}`}
                style={{ "--k": unitColor(unitOf(lesson.id).number), "--i": row.from + index } as React.CSSProperties}
                onClick={() => press(lesson.id)}
              >
                {lesson.keycap}
              </button>
            ))}
            <Blank grow={row.right} />
          </div>
        ))}
        {/* The space bar moves you on. */}
        <div className="board-row">
          <Blank grow={1.1} />
          <Blank grow={1.1} />
          {!solved ? (
            <span className="space-key">Press a lit key</span>
          ) : isLast ? (
            <StartButton />
          ) : (
            <button
              type="button"
              className="key"
              style={{ "--k": "var(--color-mint)" } as React.CSSProperties}
              onClick={() => {
                setRound(round + 1);
                setPressed(null);
              }}
            >
              Next line <Icon name="next" className="size-4" />
            </button>
          )}
          <Blank grow={1.1} />
          <Blank grow={1.1} />
        </div>
      </div>
    </div>
  );
}
