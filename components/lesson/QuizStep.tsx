"use client";

import { useEffect, useMemo, useState } from "react";
import { CodeBlock } from "@/components/CodeEditor";
import { Icon } from "@/components/ui/Icon";
import type { Question } from "@/lib/content/types";
import { useGame } from "@/lib/game/store";
import { shuffled } from "@/lib/shuffle";
import { playSound } from "@/lib/sound";
import { StepFooter } from "./StepFooter";

/** Answers that are code read better in the code font. */
const looksLikeCode = (text: string) => /[(){}[\]=<>`;]|\/\/|\/\*|\w\.\w|\+\+/.test(text);

interface QuizStepProps {
  question: Question;
  /** Shown above the question, such as "Question 1 of 3". */
  label: string;
  /** Keeps the option order the same each time this question is drawn. */
  seed: number;
  onNext: (correct: boolean) => void;
}

export function QuizStep({ question, label, seed, onNext }: QuizStepProps) {
  const { sound } = useGame();
  const options = useMemo(() => shuffled(question.options, seed), [question, seed]);
  const [picked, setPicked] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);

  const answer = question.options[0];
  const correct = picked === answer;

  useEffect(() => {
    if (checked) return;
    const pickByNumber = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      const option = options[Number(event.key) - 1];
      if (option) setPicked(option);
    };
    window.addEventListener("keydown", pickByNumber);
    return () => window.removeEventListener("keydown", pickByNumber);
  }, [checked, options]);

  const check = () => {
    setChecked(true);
    playSound(correct ? "right" : "wrong", sound);
  };

  const colorOf = (option: string) => {
    if (checked && option === answer) return "var(--color-mint)";
    if (checked && option === picked) return "var(--color-red)";
    if (option === picked) return "var(--color-yellow)";
    return undefined;
  };

  return (
    <>
      <div className="step-body">
        <div>
          <p className="text-soft">{label}</p>
          <h1 className="step-title" tabIndex={-1}>
            {question.prompt}
          </h1>
        </div>
        {question.code && <CodeBlock code={question.code} />}

        <div role="radiogroup" aria-label="Answers" className="grid gap-4 pb-2 sm:grid-cols-2">
          {options.map((option, index) => {
            const color = colorOf(option);
            return (
              <button
                key={option}
                type="button"
                role="radio"
                aria-checked={option === picked}
                aria-disabled={checked || undefined}
                onClick={() => !checked && setPicked(option)}
                className="key answer min-h-16 justify-start gap-4 text-left"
                data-tone={color ? undefined : "quiet"}
                data-down={option === picked}
                data-result={checked ? (option === answer ? "right" : option === picked ? "wrong" : undefined) : undefined}
                style={color ? ({ "--k": color } as React.CSSProperties) : undefined}
              >
                <span aria-hidden="true" className="font-mono text-sm opacity-70">
                  {index + 1}
                </span>
                <span className={question.prints || looksLikeCode(option) ? "font-mono [font-variant-ligatures:none]" : ""}>{option}</span>
                {checked && option === answer && <Icon name="check" className="ml-auto size-5" />}
                {checked && option === picked && !correct && <Icon name="close" className="ml-auto size-5" />}
              </button>
            );
          })}
        </div>
      </div>

      <StepFooter tone={checked ? (correct ? "right" : "wrong") : "plain"}>
        <div role="status" className="min-w-0 flex-1 basis-64">
          {checked && (
            <>
              <p className={`text-lg font-bold ${correct ? "text-mint" : "text-red"}`}>
                {correct ? "Correct" : "Not this time"}
              </p>
              <p className="leading-relaxed">{question.why}</p>
            </>
          )}
        </div>
        {checked ? (
          <button
            type="button"
            autoFocus
            className="key w-full sm:w-auto"
            style={{ "--k": correct ? "var(--color-mint)" : "var(--color-red)" } as React.CSSProperties}
            onClick={() => onNext(correct)}
          >
            Continue
          </button>
        ) : (
          <button type="button" className="key w-full sm:w-auto" disabled={!picked} onClick={check}>
            Check answer
          </button>
        )}
      </StepFooter>
    </>
  );
}
