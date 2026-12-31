"use client";

import { useState } from "react";
import { CodeEditor } from "@/components/CodeEditor";
import { Icon } from "@/components/ui/Icon";
import type { Example } from "@/lib/content/types";
import { XP } from "@/lib/game/rules";
import type { RunResult } from "@/lib/runner/execute";
import { runCode } from "@/lib/runner/run";
import { Console } from "./Console";
import { StepFooter } from "./StepFooter";

interface ExampleStepProps {
  example: Example;
  number: number;
  wasRun: boolean;
  onRun: () => void;
  onNext: () => void;
}

export function ExampleStep({ example, number, wasRun, onRun, onNext }: ExampleStepProps) {
  const [code, setCode] = useState(example.code);
  const [result, setResult] = useState<RunResult | null>(null);
  const [running, setRunning] = useState(false);

  const run = async () => {
    setRunning(true);
    setResult(await runCode(code));
    setRunning(false);
    onRun();
  };

  return (
    <>
      <div className="step-body">
        <div>
          <p className="text-soft">Example {number} of 3</p>
          <h1 className="step-title" tabIndex={-1}>
            {example.title}
          </h1>
          <p className="mt-2 max-w-prose text-lg leading-relaxed">{example.note}</p>
        </div>

        <CodeEditor value={code} onChange={setCode} onRun={run} label={`Code for ${example.title}`} minLines={4} />

        <div className="flex flex-wrap items-center gap-3">
          <button type="button" className="key" data-tone={wasRun ? "quiet" : undefined} onClick={run} disabled={running}>
            <Icon name="play" /> {wasRun ? "Run again" : "Run code"}
          </button>
          {code !== example.code && (
            <button type="button" className="key" data-tone="quiet" onClick={() => setCode(example.code)}>
              <Icon name="reset" /> Reset code
            </button>
          )}
        </div>

        <Console result={result} running={running} />
      </div>
      <StepFooter>
        <span className={wasRun ? "font-semibold text-yellow" : "text-soft"} role="status">
          {wasRun ? `+${XP.runExample} XP. Change something and run it again if you like.` : "Run it to earn XP"}
        </span>
        <button type="button" className="key w-full sm:w-auto" data-tone={wasRun ? undefined : "quiet"} onClick={onNext}>
          {wasRun ? "Continue" : "Skip"}
        </button>
      </StepFooter>
    </>
  );
}
