export const XP = {
  finishLesson: 20,
  runExample: 5,
  firstTryAnswer: 5,
  perfectLesson: 10,
  repeatLesson: 10,
  practiceAnswer: 3
} as const;

export const GEMS = {
  finishLesson: 10,
  perfectLesson: 5,
  dailyGoal: 15,
  unitChest: 50
} as const;

export const FREEZE_PRICE = 60;
export const MAX_FREEZES = 2;
export const DAILY_GOALS = [
  { xp: 30, label: "Easy", detail: "Half a lesson" },
  { xp: 50, label: "Steady", detail: "About one lesson" },
  { xp: 100, label: "Serious", detail: "About two lessons" }
] as const;

/** Each level needs 100 XP more than the last: 100, 200, 300 and so on. */
export function levelFor(xp: number): { level: number; into: number; needed: number } {
  let level = 1;
  let into = xp;
  while (into >= level * 100) {
    into -= level * 100;
    level++;
  }
  return { level, into, needed: level * 100 };
}

/** Three stars for no slips, two for one or two, otherwise one. */
export function starsFor(slips: number): 1 | 2 | 3 {
  if (slips === 0) return 3;
  return slips <= 2 ? 2 : 1;
}
