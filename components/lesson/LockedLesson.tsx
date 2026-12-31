"use client";

import Link from "next/link";
import type { Lesson } from "@/lib/content";
import { getLesson } from "@/lib/content";
import { nextLessonId } from "@/lib/game/state";
import { useGame } from "@/lib/game/store";
import { Icon } from "@/components/ui/Icon";

export function LockedLesson({ lesson, onSkip }: { lesson: Lesson; onSkip: () => void }) {
  const next = getLesson(nextLessonId(useGame()) ?? 1);
  return (
    <main className="grid min-h-dvh place-content-center justify-items-center gap-6 bg-night px-4 text-center text-ink">
      <span className="keycap [--k:var(--color-raised)] [--size:6rem] text-soft!">
        <Icon name="lock" className="size-9" />
      </span>
      <div className="max-w-md">
        <h1 className="step-title">{lesson.title} is still locked</h1>
        <p className="mt-3 leading-relaxed text-soft">
          Lessons build on each other. Your next one is day {next?.day}: {next?.title}.
        </p>
      </div>
      <Link href={`/learn/day/${next?.id}`} className="key">
        Go to day {next?.day}
      </Link>
      <button type="button" onClick={onSkip} className="min-h-11 cursor-pointer px-4 text-soft underline underline-offset-4 hover:text-ink">
        I know this already, open it anyway
      </button>
    </main>
  );
}
