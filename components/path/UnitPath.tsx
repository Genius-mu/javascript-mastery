"use client";

import Link from "next/link";
import { Stars } from "@/components/rewards/Stars";
import { Cord, type CordTurn, Eyelet } from "@/components/ui/Cord";
import { Icon } from "@/components/ui/Icon";
import { InView } from "@/components/ui/InView";
import { Meter } from "@/components/ui/Meter";
import { type Unit, getLesson } from "@/lib/content";
import { SHORT_TITLES, unitColor } from "@/lib/content/look";
import { isUnlocked, nextLessonId } from "@/lib/game/state";
import { useGame } from "@/lib/game/store";

/**
 * Lay items out like a flow chart that snakes: left to right, down,
 * then right to left. Returns the grid cell and which way its cord leaves.
 */
function snake(index: number, count: number, columns: number) {
  const row = Math.floor(index / columns);
  const step = index % columns;
  const forwards = row % 2 === 0;
  let turn: CordTurn = forwards ? "right" : "left";
  if (step === columns - 1) turn = forwards ? "down-right" : "down-left";
  if (index === count - 1) turn = "none";
  return { row: row + 1, column: (forwards ? step : columns - 1 - step) + 1, turn };
}

interface UnitPathProps {
  unit: Unit;
  onOpenChest: (unit: Unit) => void;
}

export function UnitPath({ unit, onOpenChest }: UnitPathProps) {
  const state = useGame();
  const next = nextLessonId(state);
  const done = unit.lessonIds.filter((id) => id in state.lessons).length;
  const total = unit.lessonIds.length;
  const count = total + 1;
  const chestOpened = state.chests.includes(unit.id);
  const chestReady = done === total && !chestOpened;
  const color = unitColor(unit.number);

  const cell = (index: number, passed: boolean) => {
    const small = snake(index, count, 3);
    const large = snake(index, count, 5);
    return {
      "data-passed": passed || undefined,
      style: {
        "--i": index,
        "--col": small.column,
        "--row": small.row,
        "--col-lg": large.column,
        "--row-lg": large.row
      } as React.CSSProperties
    };
  };

  /** The holes in a key and the cord that leaves it, for the phone and the wide layout. */
  const threading = (index: number) => (
    <>
      {index > 0 && <Eyelet side="left" />}
      <Eyelet side="right" />
      <Cord turn={snake(index, count, 3).turn} className="sm:hidden" />
      <Cord turn={snake(index, count, 5).turn} className="max-sm:hidden" />
    </>
  );

  return (
    <section
      aria-labelledby={`unit-${unit.id}`}
      id={unit.id}
      className="scroll-mt-24"
      style={{ "--unit": color } as React.CSSProperties}
    >
      <div className="mb-8 grid gap-3 border-l-8 pl-4" style={{ borderColor: color }}>
        <h2 id={`unit-${unit.id}`} className="text-2xl font-bold">
          Unit {unit.number}: {unit.title}
        </h2>
        <div className="flex max-w-md items-center gap-3">
          <Meter value={done} max={total} label={`Unit ${unit.number} progress`} color={color} className="flex-1" />
          <span className="text-sm text-soft tabular-nums">
            {done} of {total}
          </span>
        </div>
      </div>

      <InView amount={0.1}>
        <ol className="flow">
          {unit.lessonIds.map((id, index) => {
            const lesson = getLesson(id)!;
            const record = state.lessons[id];
            const open = isUnlocked(state, id);
            const isNext = id === next;
            return (
              <li key={id} className="flow-cell" {...cell(index, Boolean(record))}>
                <Link
                  href={`/learn/day/${id}`}
                  className="flow-link"
                  aria-label={`Day ${id}: ${lesson.title}${record ? `, ${record.stars} of 3 stars` : open ? "" : ", locked"}`}
                >
                  <span
                    className="keycap path-key"
                    data-locked={!open || undefined}
                    data-long={lesson.keycap.length > 4 || undefined}
                  >
                    {lesson.keycap}
                  </span>
                  <span className={`text-sm leading-tight max-sm:max-w-20 ${open ? "font-semibold" : "text-soft"}`}>
                    {SHORT_TITLES[id]}
                  </span>
                  <span className="flex h-5 items-center text-sm">
                    {record ? (
                      <Stars count={record.stars} />
                    ) : (
                      !open && <Icon name="lock" className="size-4 text-soft" />
                    )}
                  </span>
                </Link>
                {threading(index)}
                {isNext && <span className="path-tag">Start</span>}
              </li>
            );
          })}
          <li className="flow-cell" {...cell(total, false)}>
            <button
              type="button"
              className="flow-link cursor-pointer disabled:cursor-default"
              disabled={!chestReady}
              onClick={() => onOpenChest(unit)}
            >
              <span
                className={`keycap path-key ${chestReady ? "chest-ready" : ""}`}
                data-locked={(!chestReady && !chestOpened) || undefined}
                style={{ "--k": "var(--color-yellow)" } as React.CSSProperties}
              >
                <Icon name={chestOpened ? "check" : "chest"} className="size-[45%]" />
              </span>
              <span className={`text-sm leading-tight ${chestReady || chestOpened ? "font-semibold" : "text-soft"}`}>
                {chestOpened ? "Chest opened" : chestReady ? "Open chest" : "Unit chest"}
              </span>
              <span className="flex h-5 items-center gap-1 text-sm text-soft">
                <Icon name="gem" className="size-4 text-link" /> 50
              </span>
            </button>
            <Eyelet side="left" />
            <Eyelet side="right" />
            {chestReady && <span className="path-tag">Open</span>}
          </li>
        </ol>
      </InView>
    </section>
  );
}
