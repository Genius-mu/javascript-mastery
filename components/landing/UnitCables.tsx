"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { InView } from "@/components/ui/InView";
import { TOTAL_LESSONS, UNITS, getLesson } from "@/lib/content";
import { unitColor } from "@/lib/content/look";

/** The first key of each unit that says the most about it. */
const UNIT_LESSONS = [2, 9, 17, 23, 29, 36];

interface CableProps {
  width: number;
  height: number;
  /** Gap between two cables where they plug in. */
  spread: number;
  stroke: number;
  active: number | null;
  className: string;
}

/** Six wavy cables. Each leaves its own key and ends at the key below. */
function Cables({ width, height, spread, stroke, active, className }: CableProps) {
  return (
    <svg viewBox={`0 0 ${width} ${height}`} className={`block w-full ${className}`} fill="none" aria-hidden="true">
      {UNITS.map((unit, index) => {
        const start = ((index + 0.5) * width) / UNITS.length;
        const end = width / 2 + (index - (UNITS.length - 1) / 2) * spread;
        const middle = (start + end) / 2;
        const path = `M${start} 0 C${start} ${height * 0.3} ${middle} ${height * 0.18} ${middle} ${height * 0.5} S${end} ${height * 0.66} ${end} ${height}`;
        return (
          <g
            key={unit.id}
            className="cable"
            data-dim={(active !== null && active !== index) || undefined}
            style={{ "--k": unitColor(unit.number), "--i": index } as React.CSSProperties}
          >
            <path d={path} pathLength={1} className="cable-line" strokeWidth={stroke} />
            <path d={path} pathLength={1} className="cable-pulse" strokeWidth={stroke} />
          </g>
        );
      })}
    </svg>
  );
}

export function UnitCables() {
  const [active, setActive] = useState<number | null>(null);
  const unit = active === null ? null : UNITS[active];

  return (
    <InView className="cables" amount={0.35}>
      <ul className="grid grid-cols-6" onPointerLeave={() => setActive(null)}>
        {UNITS.map((item, index) => {
          const lesson = getLesson(UNIT_LESSONS[index]);
          return (
            <li key={item.id} className="grid justify-items-center">
              <Link
                href="/#course"
                aria-label={`${item.title}, ${item.lessonIds.length} lessons`}
                className="keycap cable-key [--size:clamp(2.9rem,12vw,6rem)]"
                style={{ "--k": unitColor(item.number), "--i": index } as React.CSSProperties}
                onPointerEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
                onBlur={() => setActive(null)}
              >
                {lesson?.keycap}
              </Link>
            </li>
          );
        })}
      </ul>

      <Cables width={1100} height={270} spread={17} stroke={6} active={active} className="-mt-1 hidden sm:block" />
      <Cables width={360} height={190} spread={8} stroke={4} active={active} className="-mt-1 sm:hidden" />

      <div className="relative -mt-1 grid justify-items-center gap-7">
        <span
          data-tone={unit ? undefined : "brand"}
          className="keycap core-key [--size:7rem] sm:[--size:8.5rem]"
          style={unit ? ({ "--k": unitColor(unit.number) } as React.CSSProperties) : undefined}
        >
          <Icon name="bulb" className="size-[46%]" />
        </span>
        <p className="min-h-14 text-center text-lg leading-snug sm:min-h-7" aria-live="polite">
          {unit ? (
            <>
              <strong>{unit.title}</strong>: {unit.lessonIds.length} lessons
            </>
          ) : (
            <span className="text-soft">{TOTAL_LESSONS} lessons feeding one skill</span>
          )}
        </p>
      </div>
    </InView>
  );
}
