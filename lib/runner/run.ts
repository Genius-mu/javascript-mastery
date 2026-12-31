import type { RunResult } from "./execute.ts";

const TIME_LIMIT_MS = 2000;

/**
 * Run code in a throwaway Web Worker. An endless loop only blocks the worker,
 * so the page stays alive and we can stop it after the time limit.
 */
export function runCode(code: string, checks: string[] = []): Promise<RunResult> {
  return new Promise((resolve) => {
    const worker = new Worker(new URL("./worker.ts", import.meta.url), { type: "module" });
    let timer: ReturnType<typeof setTimeout> | undefined;

    const finish = (result: RunResult) => {
      clearTimeout(timer);
      worker.terminate();
      resolve(result);
    };
    const fail = (error: string) =>
      finish({ logs: [], error, results: checks.map(() => false) });

    timer = setTimeout(
      () => fail("Stopped after 2 seconds. Check that your loop has a way to end."),
      TIME_LIMIT_MS
    );
    worker.onmessage = (event: MessageEvent<RunResult>) => finish(event.data);
    worker.onerror = (event) => fail(event.message || "The code runner could not start.");
    worker.postMessage({ code, checks });
  });
}
