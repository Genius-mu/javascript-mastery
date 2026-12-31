"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { useGame } from "@/lib/game/store";
import { playSound } from "@/lib/sound";

const X = 6;
const Y = 7;
const OPERATORS = [
  { sign: "+", result: X + Y, color: "yellow", why: "+ adds, so you get 13." },
  { sign: "-", result: X - Y, color: "sky", why: "- takes away, so you get -1." },
  { sign: "*", result: X * Y, color: "pink", why: "* multiplies. 6 times 7 is 42." },
  { sign: "/", result: X / Y, color: "orange", why: "/ divides, so you get less than 1." }
];

/** A one-question lesson you can play right on the home page. */
export function OperatorGame() {
  const { sound } = useGame();
  const [picked, setPicked] = useState<string | null>(null);
  const choice = OPERATORS.find((item) => item.sign === picked);
  const solved = choice?.result === 42;

  useEffect(() => {
    const press = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;
      if (event.ctrlKey || event.metaKey || target.closest("input, textarea")) return;
      const item = OPERATORS.find((operator) => operator.sign === event.key);
      if (!item) return;
      // Firefox opens quick find on "/".
      event.preventDefault();
      setPicked(item.sign);
      playSound(item.result === 42 ? "right" : "press", sound);
    };
    window.addEventListener("keydown", press);
    return () => window.removeEventListener("keydown", press);
  }, [sound]);

  return (
    <div className="grid gap-6 rounded-3xl bg-panel p-5 sm:p-8">
      <p className="text-lg font-semibold">Press the key that makes this print 42</p>
      <div className="code-surface text-base! sm:text-lg!">
        <p>
          <span className="tok-keyword">let</span> x = <span className="tok-number">{X}</span>;
        </p>
        <p>
          <span className="tok-keyword">let</span> y = <span className="tok-number">{Y}</span>;
        </p>
        <p>
          <span className="tok-builtin">console</span>.<span className="tok-call">log</span>(x{" "}
          <span
            className="inline-grid h-[1.4em] w-[1.6em] place-items-center rounded-md align-middle font-bold text-night"
            style={{ background: choice ? `var(--color-${choice.color})` : "var(--color-line)" }}
          >
            {choice?.sign ?? ""}
          </span>{" "}
          y);
        </p>
      </div>

      <div className="grid grid-cols-4 justify-items-center gap-3">
        {OPERATORS.map((item) => (
          <button
            key={item.sign}
            type="button"
            aria-label={{ "+": "plus", "-": "minus", "*": "times", "/": "divide" }[item.sign]}
            aria-pressed={picked === item.sign}
            className="keycap operator cursor-pointer"
            style={{ "--k": `var(--color-${item.color})` } as React.CSSProperties}
            onClick={() => {
              setPicked(item.sign);
              playSound(item.result === 42 ? "right" : "press", sound);
            }}
          >
            {item.sign}
          </button>
        ))}
      </div>

      <p role="status" className="flex min-h-14 items-center gap-3 leading-snug">
        {choice ? (
          <>
            <Icon
              name={solved ? "check" : "reset"}
              className={`size-7 ${solved ? "text-mint" : "text-soft"}`}
            />
            <span>
              {choice.why} {solved ? "You just wrote JavaScript." : "Try another key."}
            </span>
          </>
        ) : (
          <span className="text-soft">Click one, or use your own keyboard.</span>
        )}
      </p>
    </div>
  );
}
