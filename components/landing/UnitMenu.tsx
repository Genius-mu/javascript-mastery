"use client";

import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { TOTAL_LESSONS, UNITS, getLesson } from "@/lib/content";
import { UNIT_LESSONS, unitColor } from "@/lib/content/look";
import { useGame } from "@/lib/game/store";
import { pickUnit } from "./pickedUnit";

/** The six units as keys. Each opens its lessons further down the home page. */
export function UnitMenu({ onNavigate }: { onNavigate: () => void }) {
  const { lessons } = useGame();

  return (
    <>
      <ul className="unit-menu">
        {UNITS.map((unit, index) => {
          const done = unit.lessonIds.filter((id) => lessons[id]).length;
          return (
            <li key={unit.id}>
              <Link
                href="/#course"
                className="unit-link"
                onClick={() => {
                  pickUnit(index);
                  onNavigate();
                }}
              >
                <span
                  className="keycap [--size:2.75rem]"
                  style={{ "--k": unitColor(unit.number) } as React.CSSProperties}
                >
                  {getLesson(UNIT_LESSONS[index])?.keycap}
                </span>
                <span className="min-w-0">
                  <span className="block leading-tight font-semibold text-ink">{unit.title}</span>
                  <span className="mt-1 block text-sm text-soft">
                    {done ? `${done} of ${unit.lessonIds.length} done` : `${unit.lessonIds.length} lessons`}
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      <Link href="/#course" className="unit-all" onClick={onNavigate}>
        See all {TOTAL_LESSONS} lessons on one keyboard
        <Icon name="next" className="size-4" />
      </Link>
    </>
  );
}
