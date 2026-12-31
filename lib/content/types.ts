export interface Example {
  title: string;
  /** One sentence on what to notice when you run it. */
  note: string;
  code: string;
}

export interface Question {
  prompt: string;
  code?: string;
  /** The first option is always the right one. The UI shuffles them. */
  options: string[];
  why: string;
  /** The right option is exactly what `code` prints, so the test script can prove it. */
  prints?: boolean;
}

export interface Check {
  label: string;
  /** A JavaScript expression run in the same scope as the learner's code. */
  test: string;
}

export type ByLesson<T> = Record<number, T>;
