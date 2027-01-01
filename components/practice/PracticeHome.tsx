"use client";

import Link from "next/link";
import { useState } from "react";
import { QuizStep } from "@/components/lesson/QuizStep";
import { Icon } from "@/components/ui/Icon";
import { Meter } from "@/components/ui/Meter";
import { getLesson } from "@/lib/content";
import { SHORT_TITLES } from "@/lib/content/look";
import { XP } from "@/lib/game/rules";
import { game, useGame } from "@/lib/game/store";
import { playSound } from "@/lib/sound";

const ROUND_SIZE = 5;

interface Round {
  keys: string[];
  position: number;
  fixed: string[];
}

function findQuestion(key: string) {
  const [lessonId, index] = key.split(":").map(Number);
  const question = getLesson(lessonId)?.quiz[index];
  return question ? { question, lessonId, seed: lessonId * 10 + index + 500 } : null;
}

export function PracticeHome() {
  const state = useGame();
  const [round, setRound] = useState<Round | null>(null);
  const [lastRound, setLastRound] = useState<{ fixed: number; total: number; xp: number } | null>(null);
  const missed = state.missed.filter((key) => findQuestion(key));

  const current = round ? findQuestion(round.keys[round.position]) : null;

  if (round && current) {
    const advance = (correct: boolean) => {
      const key = round.keys[round.position];
      const fixed = correct ? [...round.fixed, key] : round.fixed;
      if (round.position + 1 < round.keys.length) {
        setRound({ ...round, position: round.position + 1, fixed });
        return;
      }
      const { earned } = game.finishPractice(fixed);
      playSound("win", state.sound);
      setLastRound({ fixed: fixed.length, total: round.keys.length, xp: earned.xp });
      setRound(null);
    };
    return (
      <div className="-my-8 flex min-h-[calc(100dvh-10rem)] flex-col sm:-my-10 md:min-h-[calc(100dvh-6.5rem)]">
        <Meter
          value={round.position}
          max={round.keys.length}
          label="Practice progress"
          className="mx-auto mt-6 w-full max-w-3xl"
        />
        <QuizStep
          key={round.position}
          question={current.question}
          label={`From day ${current.lessonId}: ${SHORT_TITLES[current.lessonId]}`}
          seed={current.seed}
          onNext={advance}
        />
      </div>
    );
  }

  return (
    <div className="mx-auto grid max-w-2xl gap-8">
      <div>
        <h1 className="step-title">Practice your mistakes</h1>
        <p className="mt-3 text-lg leading-relaxed text-soft">
          Every question you miss in a lesson lands here. Get it right and it leaves the list.
        </p>
      </div>

      {lastRound && (
        <p role="status" className="flex items-center gap-3 rounded-2xl bg-panel p-5 text-lg">
          <Icon name="bolt" className="size-7 text-yellow" />
          <span>
            You fixed {lastRound.fixed} of {lastRound.total} and earned {lastRound.xp} XP.
          </span>
        </p>
      )}

      {missed.length > 0 ? (
        <>
          <ul className="grid gap-px overflow-hidden rounded-2xl bg-line">
            {missed.slice(0, 8).map((key) => {
              const item = findQuestion(key)!;
              return (
                <li key={key} className="flex items-center gap-4 bg-panel p-4">
                  <span className="keycap shrink-0 [--k:var(--color-red)] [--size:3rem]">
                    {getLesson(item.lessonId)?.keycap}
                  </span>
                  <span>
                    <span className="block font-semibold">{item.question.prompt}</span>
                    <span className="text-sm text-soft">
                      Day {item.lessonId}, {SHORT_TITLES[item.lessonId]}
                    </span>
                  </span>
                </li>
              );
            })}
          </ul>
          {missed.length > 8 && <p className="text-soft">And {missed.length - 8} more.</p>}
          <button
            type="button"
            className="key justify-self-start"
            onClick={() => {
              setLastRound(null);
              setRound({ keys: missed.slice(0, ROUND_SIZE), position: 0, fixed: [] });
            }}
          >
            Practice {Math.min(ROUND_SIZE, missed.length)} for up to{" "}
            {Math.min(ROUND_SIZE, missed.length) * XP.practiceAnswer} XP
          </button>
        </>
      ) : (
        <div className="grid justify-items-start gap-5 rounded-2xl bg-panel p-6">
          <p className="text-lg">Nothing to fix right now.</p>
          <Link href="/learn" className="key">
            Go to your path
          </Link>
        </div>
      )}
    </div>
  );
}
