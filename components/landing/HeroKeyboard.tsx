"use client";

import { useMemo, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { LESSONS, TOTAL_LESSONS, getLesson, unitOf } from "@/lib/content";
import { SHORT_TITLES, UNIT_LESSONS, unitColor } from "@/lib/content/look";
import { PUZZLES, WARMUP_KEYS } from "@/lib/content/warmup";
import { useGame } from "@/lib/game/store";
import { tokenize } from "@/lib/highlight";
import { playSound } from "@/lib/sound";
import type { Floater, SceneKey } from "@/lib/three/keyboard";
import { StartButton, useStart } from "./StartButton";
import { useKeyboardScene } from "./useKeyboardScene";

const KEYS = LESSONS.filter((lesson) => WARMUP_KEYS.includes(lesson.id));
const HINT = "Press a lit key";
/** Keys per row, with the blank keys on each side that give a keyboard its stagger. */
const ROWS = [
  { from: 0, to: 9, left: 0.55, right: 1.05 },
  { from: 9, to: 18, left: 0.85, right: 0.75 },
  { from: 18, to: 26, left: 1.35, right: 1.25 }
];
/** Left out on phones so the grid of six stays even. */
const WIDE_ONLY = [24, 43];

/* The same keys again, as the 3D keyboard needs them. */
const BLANK = "#33472a";
const blank = (grow: number): SceneKey => ({ id: null, label: "", color: BLANK, grow });
const sceneKey = (lesson: (typeof KEYS)[number]): SceneKey => ({
  id: lesson.id,
  label: lesson.keycap,
  color: unitColor(unitOf(lesson.id).number),
  grow: 1
});
const space = (grow: number): SceneKey => ({ id: null, label: HINT, color: "var(--color-mint)", grow });
const WIDE_ROWS: SceneKey[][] = [
  ...ROWS.map((row) => [blank(row.left), ...KEYS.slice(row.from, row.to).map(sceneKey), blank(row.right)]),
  [blank(1.1), blank(1.1), space(5.4), blank(1.1), blank(1.1)]
];
const PHONE_KEYS = KEYS.filter((lesson) => !WIDE_ONLY.includes(lesson.id)).map(sceneKey);
const PHONE_ROWS: SceneKey[][] = [
  ...[0, 6, 12, 18].map((from) => PHONE_KEYS.slice(from, from + 6)),
  [blank(1), space(4), blank(1)]
];

/** One loose key per unit, three on each side of the headline. */
const FLOATERS: Floater[] = [
  { unit: 1, x: -0.78, y: 96, size: 92, turn: [1.2, -0.45, 0.25] as const },
  { unit: 2, x: -0.9, y: 244, size: 70, turn: [1.05, 0.4, -0.3] as const },
  { unit: 3, x: -0.66, y: 372, size: 78, turn: [1.25, -0.3, -0.15] as const },
  { unit: 4, x: 0.68, y: 76, size: 72, turn: [1.1, 0.35, 0.22] as const },
  { unit: 5, x: 0.88, y: 214, size: 96, turn: [1.2, 0.45, -0.18] as const },
  { unit: 6, x: 0.67, y: 366, size: 74, turn: [1.25, -0.35, 0.28] as const }
].map(({ unit, turn, ...place }) => ({
  ...place,
  turn: [...turn],
  label: getLesson(UNIT_LESSONS[unit - 1])?.keycap ?? "",
  color: unitColor(unit)
}));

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

  const start = useStart();
  const spaceLabel = !solved ? HINT : isLast ? start.label : "Next line";
  const sceneState = useMemo(
    () => ({ choices: puzzle.choices, pressed, solved, space: { label: spaceLabel, lit: solved } }),
    [puzzle, pressed, solved, spaceLabel]
  );
  const { stage, canvas } = useKeyboardScene({
    wide: WIDE_ROWS,
    narrow: PHONE_ROWS,
    floaters: FLOATERS,
    state: sceneState
  });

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
    <>
      <canvas ref={canvas} className="hero-canvas" aria-hidden="true" />
      <div className="code-surface hero-screen rounded-2xl! px-4! py-4! whitespace-normal md:px-6!">
        <p className="overflow-x-auto text-[clamp(0.8rem,4vw,1.125rem)] leading-relaxed whitespace-pre md:text-[1.375rem]">
          <Code text={puzzle.before} />
          <span
            className="mx-0.5 inline-grid h-[1.5em] min-w-[2.6em] place-items-center rounded-lg px-2 align-middle font-semibold text-on-key transition-colors"
            style={{ background: key ? unitColor(unitOf(key.id).number) : "var(--color-raised)" }}
          >
            {key?.keycap}
          </span>
          <Code text={puzzle.after} />
        </p>
        <div className="mt-1.5 flex items-start justify-between gap-4">
          <p
            role="status"
            className={`min-h-[2.75em] font-sans leading-snug sm:min-h-[1.4em] ${solved ? "text-good" : "text-soft"}`}
          >
            {message}
          </p>
          <span className="flex shrink-0 gap-1.5 pt-2" role="img" aria-label={`Line ${round + 1} of ${PUZZLES.length}`}>
            {PUZZLES.map((item, index) => (
              <span
                key={item.goal}
                className={`h-1.5 w-5 rounded-full transition-colors ${index < round || (index === round && solved) ? "bg-mint" : index === round ? "bg-ink" : "bg-raised"}`}
              />
            ))}
          </span>
        </div>
      </div>

      <div ref={stage} className="board-stage">
        <div className="board">
          <div className="board-keys" role="group" aria-label={`${KEYS.length} of the ${TOTAL_LESSONS} lesson keys`}>
            {ROWS.map((row) => (
              <div key={row.from} className="board-row">
                <Blank grow={row.left} />
                {KEYS.slice(row.from, row.to).map((lesson, index) => (
                  <button
                    key={lesson.id}
                    data-lesson={lesson.id}
                    type="button"
                    aria-label={`${lesson.keycap}, ${SHORT_TITLES[lesson.id]}`}
                    aria-pressed={pressed === lesson.id}
                    data-choice={(!solved && puzzle.choices.includes(lesson.id)) || undefined}
                    data-long={lesson.keycap.length > 4 || undefined}
                    className={`hero-key ${WIDE_ONLY.includes(lesson.id) ? "max-md:hidden" : ""}`}
                    style={
                      { "--k": unitColor(unitOf(lesson.id).number), "--i": row.from + index } as React.CSSProperties
                    }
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
              <div className="space-slot">
                {!solved ? (
                  <span className="space-key">{HINT}</span>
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
              </div>
              <Blank grow={1.1} />
              <Blank grow={1.1} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
