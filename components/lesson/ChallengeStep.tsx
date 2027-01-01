"use client";

import { useState } from "react";
import { CodeBlock, CodeEditor } from "@/components/CodeEditor";
import { Dialog } from "@/components/ui/Dialog";
import { Icon } from "@/components/ui/Icon";
import type { Lesson } from "@/lib/content";
import { game, useGame } from "@/lib/game/store";
import type { RunResult } from "@/lib/runner/execute";
import { runCode } from "@/lib/runner/run";
import { playSound } from "@/lib/sound";
import { Console } from "./Console";
import { StepFooter } from "./StepFooter";

interface ChallengeStepProps {
  lesson: Lesson;
  onSolutionOpened: () => void;
  onDone: () => void;
}

export function ChallengeStep({ lesson, onSolutionOpened, onDone }: ChallengeStepProps) {
  const { sound, drafts } = useGame();
  const { starterCode, solutionCode, prompt, hint } = lesson.exercise;
  const [code, setCode] = useState(drafts[lesson.id] ?? starterCode);
  const [result, setResult] = useState<RunResult | null>(null);
  const [running, setRunning] = useState(false);
  const [hintOpen, setHintOpen] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [solutionShown, setSolutionShown] = useState(false);

  const passed = Boolean(result && !result.error && result.results.every(Boolean));
  const passedCount = result?.results.filter(Boolean).length ?? 0;

  const run = async () => {
    setRunning(true);
    game.saveDraft(lesson.id, code);
    const next = await runCode(code, lesson.checks.map((check) => check.test));
    setResult(next);
    setRunning(false);
    playSound(!next.error && next.results.every(Boolean) ? "right" : "press", sound);
  };

  const edit = (value: string) => {
    setCode(value);
    // Old ticks no longer describe this code.
    if (result) setResult(null);
  };

  return (
    <>
      <div className="step-body">
        <div>
          <p className="text-soft">Your turn</p>
          <h1 className="step-title" tabIndex={-1}>
            Write the code
          </h1>
          <p className="mt-2 max-w-prose text-lg leading-relaxed">{prompt}</p>
        </div>

        <CodeEditor value={code} onChange={edit} onRun={run} label="Your code" minLines={8} />

        <div className="flex flex-wrap gap-3">
          <button type="button" className="key" data-tone={passed ? "quiet" : undefined} onClick={run} disabled={running}>
            <Icon name="play" /> Run and check
          </button>
          <button type="button" className="key" data-tone="quiet" aria-expanded={hintOpen} onClick={() => setHintOpen(!hintOpen)}>
            <Icon name="bulb" /> Hint
          </button>
          <button type="button" className="key" data-tone="quiet" onClick={() => setDialogOpen(true)}>
            <Icon name="eye" /> Solution
          </button>
          {code !== starterCode && (
            <button type="button" className="key" data-tone="quiet" onClick={() => edit(starterCode)}>
              <Icon name="reset" /> Start over
            </button>
          )}
        </div>
        {hintOpen && <p className="rounded-xl bg-panel p-4 leading-relaxed">{hint}</p>}

        <div className="grid gap-6 sm:grid-cols-2">
          <section aria-label="Goals">
            <h2 className="mb-3 font-bold">Goals</h2>
            <ul className="grid gap-3">
              {lesson.checks.map((check, index) => {
                const ok = result?.results[index];
                return (
                  <li key={check.label} className="flex items-start gap-3">
                    <span
                      className={`mt-0.5 grid size-6 shrink-0 place-items-center rounded-md ${
                        ok ? "bg-mint text-on-key" : result ? "bg-red text-on-key" : "bg-raised"
                      }`}
                    >
                      {result && <Icon name={ok ? "check" : "close"} className="pop size-4" />}
                    </span>
                    <span>
                      {check.label}
                      {result && <span className="sr-only">{ok ? ", passed" : ", not yet"}</span>}
                    </span>
                  </li>
                );
              })}
            </ul>
          </section>
          <section aria-label="Printed output" className="min-w-0">
            <h2 className="mb-3 font-bold">Output</h2>
            <Console result={result} running={running} />
          </section>
        </div>
      </div>

      <StepFooter tone={passed ? "right" : "plain"}>
        <span role="status" className={passed ? "font-bold text-good" : "text-soft"}>
          {passed
            ? "All goals met"
            : result
              ? `${passedCount} of ${lesson.checks.length} goals met. Trying again costs nothing.`
              : "Meet every goal to finish the lesson"}
        </span>
        <button type="button" className="key w-full sm:w-auto" disabled={!passed} onClick={onDone}>
          Collect reward
        </button>
      </StepFooter>

      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} title={solutionShown ? "Solution" : "Show the solution?"}>
        {solutionShown ? (
          <>
            <CodeBlock code={solutionCode} />
            <p className="text-soft">Type it out yourself. It sticks better than pasting.</p>
          </>
        ) : (
          <>
            <p className="leading-relaxed">
              You can still finish the lesson, but the most you can get this time is 2 stars.
            </p>
            <button
              type="button"
              className="key justify-self-start"
              onClick={() => {
                setSolutionShown(true);
                onSolutionOpened();
              }}
            >
              Show solution
            </button>
          </>
        )}
      </Dialog>
    </>
  );
}
