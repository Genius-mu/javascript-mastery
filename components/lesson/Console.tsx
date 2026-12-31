import type { RunResult } from "@/lib/runner/execute";

const COLORS = { log: "text-ink", warn: "text-yellow", error: "text-red" };

export function Console({ result, running }: { result: RunResult | null; running: boolean }) {
  return (
    <div
      role="log"
      aria-label="Output"
      className="code-surface max-h-64 min-h-24 whitespace-pre-wrap [overflow-wrap:anywhere]"
    >
      {running && <p className="text-soft">Running...</p>}
      {!running && !result && <p className="text-soft">Run the code to see what it prints.</p>}
      {!running && result && (
        <>
          {result.logs.map((line, index) => (
            <p key={index} className={COLORS[line.level]}>
              {line.text || " "}
            </p>
          ))}
          {result.error && <p className="text-red">{result.error}</p>}
          {!result.error && result.logs.length === 0 && (
            <p className="text-soft">It ran, but nothing was printed. Add a console.log to see a value.</p>
          )}
        </>
      )}
    </div>
  );
}
