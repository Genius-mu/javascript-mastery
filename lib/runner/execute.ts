export type LogLevel = "log" | "warn" | "error";

export interface LogLine {
  level: LogLevel;
  text: string;
}

export interface RunResult {
  logs: LogLine[];
  /** Set when the code failed to parse, threw, or was stopped. */
  error?: string;
  /** One entry per check, in order. */
  results: boolean[];
}

const MAX_LOGS = 200;

/** Print a value roughly the way a browser console would. */
export function inspect(value: unknown, depth = 0, seen: unknown[] = []): string {
  if (typeof value === "string") return depth === 0 ? value : JSON.stringify(value);
  if (typeof value === "bigint") return `${value}n`;
  if (typeof value === "function") {
    const isClass = /^class\b/.test(Function.prototype.toString.call(value));
    return `[${isClass ? "class" : "Function"} ${value.name || "(anonymous)"}]`;
  }
  if (value === null || typeof value !== "object") {
    return Object.is(value, -0) ? "-0" : String(value);
  }
  if (seen.includes(value)) return "[Circular]";
  if (value instanceof Error) return `${value.name}: ${value.message}`;
  if (value instanceof Date) return value.toISOString();

  const next = [...seen, value];
  if (Array.isArray(value)) {
    if (depth > 3) return "[Array]";
    return value.length ? `[${value.map((v) => inspect(v, depth + 1, next)).join(", ")}]` : "[]";
  }
  if (value instanceof Map) {
    return `Map(${value.size}) {${[...value]
      .map(([k, v]) => `${inspect(k, depth + 1, next)} => ${inspect(v, depth + 1, next)}`)
      .join(", ")}}`;
  }
  if (value instanceof Set) {
    return `Set(${value.size}) {${[...value].map((v) => inspect(v, depth + 1, next)).join(", ")}}`;
  }

  const name = Object.getPrototypeOf(value)?.constructor?.name;
  const prefix = name && name !== "Object" ? `${name} ` : "";
  if (depth > 3) return `${prefix}{…}`;
  const entries = Object.entries(value).map(([key, v]) => {
    const label = /^[A-Za-z_$][\w$]*$/.test(key) ? key : JSON.stringify(key);
    return `${label}: ${inspect(v, depth + 1, next)}`;
  });
  return entries.length ? `${prefix}{ ${entries.join(", ")} }` : `${prefix}{}`;
}

/**
 * The runner evaluates one file, so `import` and `export` cannot work for real.
 * Exports become normal declarations and imports are commented out.
 */
export function flattenModules(code: string): string {
  return code
    .replace(/^([ \t]*)import\s[^\n]*$/gm, "$1// $&")
    .replace(/^([ \t]*)export\s*\{[^}]*\}[^\n]*$/gm, "$1// (exported)")
    .replace(/^([ \t]*)export\s+default\s+(?=(?:async\s+)?function\s+\w|class\s+\w)/gm, "$1")
    .replace(/^([ \t]*)export\s+default\s+/gm, "$1const $default = ")
    .replace(/^([ \t]*)export\s+/gm, "$1");
}

export function stripComments(code: string): string {
  return code.replace(
    /("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`)|\/\*[\s\S]*?\*\/|\/\/[^\n]*/g,
    (_match, text: string | undefined) => text ?? ""
  );
}

function describe(error: unknown): string {
  return error instanceof Error ? `${error.name}: ${error.message}` : String(error);
}

/**
 * Run learner code and then evaluate each check expression in the same scope.
 * Checks can also read $source (raw code), $code (comments removed) and
 * $logs (printed lines so far).
 */
export function execute(code: string, checks: string[] = []): RunResult {
  const logs: LogLine[] = [];
  const $logs: string[] = [];
  const failed = checks.map(() => false);

  const record =
    (level: LogLevel) =>
    (...args: unknown[]) => {
      if (logs.length === MAX_LOGS) {
        throw new RangeError(`Stopped after ${MAX_LOGS} lines of output. Check that your loop ends.`);
      }
      const text = args.map((arg) => inspect(arg)).join(" ");
      logs.push({ level, text });
      $logs.push(text);
    };
  const fakeConsole = {
    log: record("log"),
    info: record("log"),
    warn: record("warn"),
    error: record("error")
  };

  const params = ["console", "$source", "$code", "$logs"];
  const body = flattenModules(code);

  // Parse the learner's code alone first so syntax errors never mention our checks.
  try {
    new Function(...params, body);
  } catch (error) {
    return { logs, error: describe(error), results: failed };
  }

  let tests: unknown;
  try {
    const run = new Function(
      ...params,
      `${body}\n;return [${checks.map((check) => `() => (${check})`).join(",")}];`
    );
    tests = run(fakeConsole, code, stripComments(code), $logs);
  } catch (error) {
    return { logs, error: describe(error), results: failed };
  }

  const visible = logs.slice();
  const results = checks.map((_, index) => {
    try {
      return Array.isArray(tests) && Boolean(tests[index]());
    } catch {
      return false;
    }
  });
  return { logs: visible, results };
}
