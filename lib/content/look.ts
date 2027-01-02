import type { ByLesson } from "./types.ts";

/** One keycap colour per unit, in course order. */
const UNIT_COLORS = ["coral", "yellow", "mint", "sky", "teal", "rose"] as const;

export function unitColor(unitNumber: number): string {
  return `var(--color-${UNIT_COLORS[(unitNumber - 1) % UNIT_COLORS.length]})`;
}

/** The lesson whose key stands for each unit, in course order. */
export const UNIT_LESSONS = [2, 9, 17, 23, 29, 36];

/** Names short enough to sit under a key on the path. */
export const SHORT_TITLES: ByLesson<string> = {
  1: "Comments",
  2: "Variables",
  3: "Storing values",
  4: "Naming",
  5: "Basic maths",
  6: "Remainders",
  7: "Joining text",
  8: "Letters in text",
  9: "Arrays",
  10: "Editing arrays",
  11: "Add and remove",
  12: "If statements",
  13: "Equality",
  14: "And, or",
  15: "Else",
  16: "Switch",
  17: "Functions",
  18: "Inputs",
  19: "Scope",
  20: "Return",
  21: "Queues",
  22: "Return early",
  23: "Objects",
  24: "Editing objects",
  25: "Lookups",
  26: "Nested data",
  27: "Record project",
  28: "While loops",
  29: "For loops",
  30: "Loop an array",
  31: "Nested loops",
  32: "Random",
  33: "parseInt",
  34: "Ternary",
  35: "Const and freeze",
  36: "Arrow functions",
  37: "Rest and spread",
  38: "Unpacking",
  39: "Template text",
  40: "Short methods",
  41: "Classes",
  42: "Get and set",
  43: "Modules"
};
