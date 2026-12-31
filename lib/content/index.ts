import { CURRICULUM_DATA, MODULES_DATA, type LessonDay } from "../curriculum.ts";
import { arraysChecks } from "./checks/arrays.ts";
import { basicsChecks } from "./checks/basics.ts";
import { functionsChecks } from "./checks/functions.ts";
import { loopsChecks } from "./checks/loops.ts";
import { modernChecks } from "./checks/modern.ts";
import { objectsChecks } from "./checks/objects.ts";
import { arraysExamples } from "./examples/arrays.ts";
import { basicsExamples } from "./examples/basics.ts";
import { functionsExamples } from "./examples/functions.ts";
import { loopsExamples } from "./examples/loops.ts";
import { modernExamples } from "./examples/modern.ts";
import { objectsExamples } from "./examples/objects.ts";
import { LESSON_KEYS } from "./keys.ts";
import { arraysQuiz } from "./quiz/arrays.ts";
import { basicsQuiz } from "./quiz/basics.ts";
import { functionsQuiz } from "./quiz/functions.ts";
import { loopsQuiz } from "./quiz/loops.ts";
import { modernQuiz } from "./quiz/modern.ts";
import { objectsQuiz } from "./quiz/objects.ts";
import type { ByLesson, Check, Example, Question } from "./types.ts";

const EXAMPLES: ByLesson<Example[]> = {
  ...basicsExamples,
  ...arraysExamples,
  ...functionsExamples,
  ...objectsExamples,
  ...loopsExamples,
  ...modernExamples
};
const QUIZ: ByLesson<Question[]> = {
  ...basicsQuiz,
  ...arraysQuiz,
  ...functionsQuiz,
  ...objectsQuiz,
  ...loopsQuiz,
  ...modernQuiz
};
const CHECKS: ByLesson<Check[]> = {
  ...basicsChecks,
  ...arraysChecks,
  ...functionsChecks,
  ...objectsChecks,
  ...loopsChecks,
  ...modernChecks
};

export interface Lesson extends LessonDay {
  keycap: string;
  examples: Example[];
  quiz: Question[];
  checks: Check[];
}

export interface Unit {
  id: string;
  number: number;
  title: string;
  description: string;
  lessonIds: number[];
}

export const LESSONS: Lesson[] = CURRICULUM_DATA.map((day) => ({
  ...day,
  keycap: LESSON_KEYS[day.id],
  examples: EXAMPLES[day.id],
  quiz: QUIZ[day.id],
  checks: CHECKS[day.id]
}));

export const UNITS: Unit[] = MODULES_DATA.map((module, index) => ({
  id: module.id,
  number: index + 1,
  title: module.title.replace(/^Module \d+:\s*/, ""),
  description: module.description,
  lessonIds: module.days.map((day) => day.id)
}));

export const TOTAL_LESSONS = LESSONS.length;

export function getLesson(id: number): Lesson | undefined {
  return LESSONS.find((lesson) => lesson.id === id);
}

export function unitOf(lessonId: number): Unit {
  return UNITS.find((unit) => unit.lessonIds.includes(lessonId)) ?? UNITS[0];
}
