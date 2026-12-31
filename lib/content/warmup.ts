/** Lessons whose keys appear on the home page keyboard, in course order. */
export const WARMUP_KEYS = [
  1, 2, 5, 6, 8, 11, 12, 13, 14, 17, 18, 20, 23, 24, 26, 28, 29, 32, 34, 35, 36, 37, 39, 40, 41, 43
];

export interface Puzzle {
  goal: string;
  before: string;
  after: string;
  /** Lesson ids whose key completes the line. */
  answers: number[];
  /** Keys that stand out as choices. Every other key still works. */
  choices: number[];
  solved: string;
}

/** Three lines with one gap each. */
export const PUZZLES: Puzzle[] = [
  {
    goal: "Press the key that makes a new variable",
    before: "",
    after: ' name = "Ada";',
    answers: [2, 35],
    choices: [2, 12, 29],
    solved: "You just stored a name."
  },
  {
    goal: "Press the key that adds one more like",
    before: "likes",
    after: ";",
    answers: [5],
    choices: [1, 5, 13],
    solved: "That is one more like."
  },
  {
    goal: "Press the key that finishes this function",
    before: "const double = (n) ",
    after: " n * 2;",
    answers: [36],
    choices: [36, 14, 37],
    solved: "You just wrote a function."
  }
];
