"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { type Lesson, unitOf } from "@/lib/content";
import { unitColor } from "@/lib/content/look";
import type { Badge } from "@/lib/game/badges";
import { type LessonReward, isUnlocked } from "@/lib/game/state";
import { game, useGame, useHydrated } from "@/lib/game/store";
import { playSound } from "@/lib/sound";
import { ChallengeStep } from "./ChallengeStep";
import { ExampleStep } from "./ExampleStep";
import { LearnStep } from "./LearnStep";
import { LockedLesson } from "./LockedLesson";
import { QuizStep } from "./QuizStep";
import { RewardStep } from "./RewardStep";

// One read, three examples, three questions, one challenge.
const STAGES = [
  { name: "Read", steps: 1 },
  { name: "Examples", steps: 3 },
  { name: "Questions", steps: 3 },
  { name: "Code", steps: 1 }
];
const FIRST_QUESTION = 4;
const CHALLENGE = 7;
const REWARD = 8;

export function LessonPlayer({ lesson }: { lesson: Lesson }) {
  const state = useGame();
  const hydrated = useHydrated();
  const [step, setStep] = useState(0);
  const [examplesRun, setExamplesRun] = useState<number[]>([]);
  const [answers, setAnswers] = useState<Record<number, boolean>>({});
  const [solutionOpened, setSolutionOpened] = useState(false);
  const [skipLock, setSkipLock] = useState(false);
  const [outcome, setOutcome] = useState<{ reward: LessonReward; badges: Badge[] } | null>(null);
  const main = useRef<HTMLElement>(null);
  const isFirstRender = useRef(true);
  const [movedBack, setMovedBack] = useState(false);

  // Move the screen and keyboard focus to the new step's heading.
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    window.scrollTo(0, 0);
    main.current?.querySelector<HTMLElement>("h1")?.focus({ preventScroll: true });
  }, [step]);

  if (hydrated && !skipLock && !outcome && !isUnlocked(state, lesson.id)) {
    return <LockedLesson lesson={lesson} onSkip={() => setSkipLock(true)} />;
  }

  const goTo = (next: number) => {
    setMovedBack(false);
    setStep(next);
  };

  const finish = () => {
    const wrong = Object.keys(answers).map(Number).filter((index) => !answers[index]);
    setOutcome(
      game.finishLesson({
        lessonId: lesson.id,
        examplesRun: examplesRun.length,
        firstTry: Object.values(answers).filter(Boolean).length,
        slips: wrong.length + (solutionOpened ? 2 : 0),
        missedQuestions: wrong
      })
    );
    playSound("win", state.sound);
    goTo(REWARD);
  };

  const answer = (index: number, correct: boolean) => {
    // Only the first answer counts, even after going back.
    setAnswers((current) => (index in current ? current : { ...current, [index]: correct }));
    goTo(FIRST_QUESTION + index + 1);
  };

  const question = step - FIRST_QUESTION;
  const example = step - 1;

  return (
    <div
      className="flex min-h-dvh flex-col bg-night text-ink"
      style={{ "--unit": unitColor(unitOf(lesson.id).number) } as React.CSSProperties}
    >
      <header className="sticky top-0 z-10 bg-night">
        <div className="mx-auto flex w-full max-w-3xl items-center gap-2 px-2 py-3 sm:gap-4 sm:px-6">
          <Link
            href="/learn"
            aria-label="Leave lesson"
            className="grid size-11 shrink-0 place-items-center rounded-xl text-soft hover:text-ink"
          >
            <Icon name="close" />
          </Link>
          <LessonProgress step={step} />
          <button
            type="button"
            aria-label="Go back one step"
            disabled={step === 0 || step === REWARD}
            onClick={() => {
              setMovedBack(true);
              setStep(step - 1);
            }}
            className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-xl text-soft hover:text-ink disabled:invisible"
          >
            <Icon name="back" />
          </button>
        </div>
      </header>

      <main ref={main} className="lesson-steps flex flex-1 flex-col" data-back={movedBack || undefined}>
        {step === 0 && <LearnStep lesson={lesson} onNext={() => goTo(1)} />}
        {example >= 0 && example < 3 && (
          <ExampleStep
            key={`example-${example}`}
            example={lesson.examples[example]}
            number={example + 1}
            wasRun={examplesRun.includes(example)}
            onRun={() => setExamplesRun((done) => (done.includes(example) ? done : [...done, example]))}
            onNext={() => goTo(step + 1)}
          />
        )}
        {question >= 0 && question < 3 && (
          <QuizStep
            key={`question-${question}`}
            question={lesson.quiz[question]}
            label={`Question ${question + 1} of 3`}
            seed={lesson.id * 10 + question}
            onNext={(correct) => answer(question, correct)}
          />
        )}
        {step === CHALLENGE && (
          <ChallengeStep lesson={lesson} onSolutionOpened={() => setSolutionOpened(true)} onDone={finish} />
        )}
        {step === REWARD && outcome && (
          <RewardStep lesson={lesson} reward={outcome.reward} badges={outcome.badges} />
        )}
      </main>
    </div>
  );
}

/** Four labelled stages, split into one block per step. */
function LessonProgress({ step }: { step: number }) {
  return (
    <ol className="flex flex-1 gap-3" aria-label="Lesson progress">
      {STAGES.map((stage, index) => {
        const start = STAGES.slice(0, index).reduce((sum, item) => sum + item.steps, 0);
        const current = step >= start && step < start + stage.steps;
        return (
          <li key={stage.name} style={{ flexGrow: stage.steps }} className="basis-8" aria-current={current ? "step" : undefined}>
            <span className={`mb-1.5 block text-xs sm:text-sm ${current ? "font-semibold" : "text-soft"}`}>
              {stage.name}
            </span>
            <span className="flex gap-1">
              {Array.from({ length: stage.steps }, (_, i) => (
                <span
                  key={i}
                  className="h-2 flex-1 rounded-full transition-colors"
                  style={{
                    background:
                      start + i < step
                        ? "var(--unit)"
                        : start + i === step
                          ? "color-mix(in oklab, var(--unit) 55%, var(--color-raised))"
                          : "var(--color-raised)"
                  }}
                />
              ))}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
