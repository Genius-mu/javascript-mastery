"use client";

import Link from "next/link";
import { useRef } from "react";
import { CodeBlock } from "@/components/CodeEditor";
import { Icon } from "@/components/ui/Icon";
import { UNITS, type Unit, getLesson } from "@/lib/content";
import { SHORT_TITLES, unitColor } from "@/lib/content/look";
import { UNIT_OUTCOMES } from "@/lib/content/outcomes";
import { useGame } from "@/lib/game/store";
import { showUnit, usePickedUnit } from "./pickedUnit";

/** Pick a unit on the left, see its lessons and what they add up to on the right. */
export function CourseExplorer() {
  const state = useGame();
  const selected = usePickedUnit();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (index: number) => {
    const next = (index + UNITS.length) % UNITS.length;
    showUnit(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="explorer">
      <div
        role="tablist"
        aria-label="Units"
        className="explorer-rail"
        onKeyDown={(event) => {
          if (event.key === "ArrowDown" || event.key === "ArrowRight") select(selected + 1);
          else if (event.key === "ArrowUp" || event.key === "ArrowLeft") select(selected - 1);
          else return;
          event.preventDefault();
        }}
      >
        {UNITS.map((unit, index) => {
          const done = unit.lessonIds.filter((id) => id in state.lessons).length;
          return (
            <button
              key={unit.id}
              ref={(element) => {
                tabs.current[index] = element;
              }}
              type="button"
              role="tab"
              id={`tab-${unit.id}`}
              aria-controls={`panel-${unit.id}`}
              aria-selected={selected === index}
              tabIndex={selected === index ? 0 : -1}
              className="explorer-tab"
              style={{ "--k": unitColor(unit.number) } as React.CSSProperties}
              onClick={() => showUnit(index)}
            >
              <span className="explorer-number">{unit.number}</span>
              <span className="max-md:sr-only">
                <span className="block font-semibold">{unit.title}</span>
                <span className="text-sm text-soft">
                  {done ? `${done} of ${unit.lessonIds.length} done` : `${unit.lessonIds.length} lessons`}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Every panel shares one grid cell, so the section keeps its height as you switch. */}
      <div className="explorer-panels">
        {UNITS.map((unit, index) => (
          <UnitPanel key={unit.id} unit={unit} open={selected === index} finished={state.lessons} />
        ))}
      </div>
    </div>
  );
}

function UnitPanel({ unit, open, finished }: { unit: Unit; open: boolean; finished: object }) {
  const outcome = UNIT_OUTCOMES[unit.number];
  return (
    <div
      role="tabpanel"
      id={`panel-${unit.id}`}
      aria-labelledby={`tab-${unit.id}`}
      data-open={open}
      className="explorer-panel"
      style={{ "--k": unitColor(unit.number) } as React.CSSProperties}
    >
      <h3 className="text-xl font-semibold md:hidden">{unit.title}</h3>
      <ul className="grid gap-x-3 gap-y-1 sm:grid-cols-2 lg:grid-cols-3">
        {unit.lessonIds.map((id, index) => {
          const lesson = getLesson(id)!;
          const done = id in finished;
          return (
            <li key={id} className="explorer-lesson" style={{ "--i": index } as React.CSSProperties}>
              <Link href={`/learn/day/${id}`} aria-label={`Day ${id}: ${lesson.title}${done ? ", done" : ""}`}>
                <span className="explorer-key" data-done={done} data-long={lesson.keycap.length > 4 || undefined}>
                  {lesson.keycap}
                </span>
                <span className="min-w-0 leading-tight">{SHORT_TITLES[id]}</span>
                {done && <Icon name="check" className="ml-auto size-4 text-good" />}
              </Link>
            </li>
          );
        })}
      </ul>

      <div className="code-surface flex min-h-0 flex-1 flex-col p-0!">
        <p className="border-b border-white/8 px-5 py-3.5 font-sans text-soft">
          After this unit you can <span className="text-ink">{outcome.skill}</span>
        </p>
        <CodeBlock code={outcome.code} className="flex-1 rounded-none! bg-transparent! p-5! text-sm! shadow-none!" />
        <p className="border-t border-white/8 px-5 py-3.5 text-sm">
          <span className="font-sans text-soft">Prints </span>
          {outcome.prints}
        </p>
      </div>
    </div>
  );
}
