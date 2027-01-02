"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { Meter } from "@/components/ui/Meter";
import { SITE_NAME } from "@/lib/brand";
import { TOTAL_LESSONS, UNITS } from "@/lib/content";
import { unitColor } from "@/lib/content/look";
import { nextLessonId } from "@/lib/game/state";
import { useGame } from "@/lib/game/store";

export function Certificate() {
  const state = useGame();
  const [copied, setCopied] = useState(false);
  const lessons = Object.values(state.lessons);
  const next = nextLessonId(state);

  if (next) {
    return (
      <div className="mx-auto grid max-w-xl gap-6">
        <h1 className="step-title">Your certificate is waiting</h1>
        <p className="text-lg leading-relaxed text-soft">
          Finish all {TOTAL_LESSONS} lessons and it appears here with your name on it.
        </p>
        <Meter value={lessons.length} max={TOTAL_LESSONS} label="Course progress" />
        <p>
          {lessons.length} of {TOTAL_LESSONS} lessons done
        </p>
        <Link href={`/learn/day/${next}`} className="key justify-self-start">
          Continue with day {next}
        </Link>
      </div>
    );
  }

  const lastDay = lessons
    .map((lesson) => lesson.day)
    .sort()
    .at(-1)!;
  const [year, month, day] = lastDay.split("-").map(Number);
  const date = new Date(year, month - 1, day).toLocaleDateString("en-GB", { dateStyle: "long" });
  const stars = lessons.reduce((sum, lesson) => sum + lesson.stars, 0);

  const share = async () => {
    const text = `I finished all ${TOTAL_LESSONS} JavaScript lessons on ${SITE_NAME} with ${stars} of ${TOTAL_LESSONS * 3} stars. ${window.location.origin}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      window.prompt("Copy this text to share it:", text);
    }
  };

  return (
    <div className="mx-auto grid max-w-3xl gap-6">
      <article className="certificate grid justify-items-center gap-6 rounded-3xl border border-line bg-panel px-6 py-12 text-center text-ink sm:px-12">
        <ul className="flex flex-wrap justify-center gap-2" aria-label="Units finished">
          {UNITS.map((unit) => (
            <li
              key={unit.id}
              title={unit.title}
              className="keycap [--size:2.75rem]"
              style={{ "--k": unitColor(unit.number) } as React.CSSProperties}
            >
              {unit.number}
            </li>
          ))}
        </ul>
        <p>This certifies that</p>
        <h1 className="text-4xl font-extrabold tracking-tight [overflow-wrap:anywhere] sm:text-5xl">
          {state.name || `A ${SITE_NAME} learner`}
        </h1>
        <p className="max-w-md text-lg leading-relaxed">
          finished all {TOTAL_LESSONS} lessons of the {SITE_NAME} JavaScript course and collected {stars} of{" "}
          {TOTAL_LESSONS * 3} stars.
        </p>
        <p className="font-semibold">{date}</p>
      </article>
      <div className="flex flex-wrap justify-center gap-3 print:hidden">
        <button type="button" className="key" onClick={() => window.print()}>
          Print or save as PDF
        </button>
        <button type="button" className="key" data-tone="quiet" onClick={share}>
          <Icon name={copied ? "check" : "copy"} /> {copied ? "Copied" : "Copy text to share"}
        </button>
      </div>
    </div>
  );
}
