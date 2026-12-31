import { TOTAL_LESSONS, UNITS } from "../content/index.ts";
import { daysBetween, shiftDay } from "./dates.ts";
import { FREEZE_PRICE, GEMS, MAX_FREEZES, XP, levelFor, starsFor } from "./rules.ts";

export interface GameState {
  version: 1;
  name: string;
  /** False until the learner has picked a name and a goal. */
  started: boolean;
  goal: number;
  xp: number;
  gems: number;
  freezes: number;
  streak: number;
  bestStreak: number;
  lastDay: string | null;
  /** XP earned per day. */
  history: Record<string, number>;
  /** Days saved by a streak freeze. */
  frozenDays: string[];
  /** Days on which the daily goal reward was paid. */
  goalDays: string[];
  /** Finished lessons, with the best star count and the first finish date. */
  lessons: Record<number, { stars: number; day: string }>;
  chests: string[];
  badges: Record<string, string>;
  /** Questions answered wrongly, as "lesson:question". */
  missed: string[];
  fixedMistakes: number;
  notes: Record<number, string>;
  drafts: Record<number, string>;
  sound: boolean;
}

export const EMPTY_STATE: GameState = {
  version: 1,
  name: "",
  started: false,
  goal: 50,
  xp: 0,
  gems: 0,
  freezes: 0,
  streak: 0,
  bestStreak: 0,
  lastDay: null,
  history: {},
  frozenDays: [],
  goalDays: [],
  lessons: {},
  chests: [],
  badges: {},
  missed: [],
  fixedMistakes: 0,
  notes: {},
  drafts: {},
  sound: true
};

/** The streak as of today. It reads 0 once a day is missed with no freeze to cover it. */
export function currentStreak(state: GameState, today: string): number {
  if (!state.lastDay) return 0;
  const missedDays = daysBetween(state.lastDay, today) - 1;
  return missedDays <= state.freezes ? state.streak : 0;
}

export function isUnlocked(state: GameState, lessonId: number): boolean {
  return lessonId === 1 || lessonId in state.lessons || lessonId - 1 in state.lessons;
}

/** The first lesson that is not finished yet, or null once the course is done. */
export function nextLessonId(state: GameState): number | null {
  for (let id = 1; id <= TOTAL_LESSONS; id++) {
    if (!(id in state.lessons)) return id;
  }
  return null;
}

export function unitDone(state: GameState, unitId: string): boolean {
  const unit = UNITS.find((item) => item.id === unitId);
  return Boolean(unit?.lessonIds.every((id) => id in state.lessons));
}

export interface Earned {
  xp: number;
  gems: number;
  levelUp: number | null;
  /** Set when this was the first activity of the day. */
  streak: number | null;
  goalReached: boolean;
}

/** Add XP for today, then update the streak and the daily goal reward. */
function earn(
  state: GameState,
  xp: number,
  gems: number,
  today: string
): { state: GameState; earned: Earned } {
  let { streak, freezes } = state;
  const frozenDays = [...state.frozenDays];
  const isFirstToday = state.lastDay !== today;

  if (isFirstToday) {
    const missedDays = state.lastDay ? daysBetween(state.lastDay, today) - 1 : 0;
    if (!state.lastDay || missedDays > freezes) {
      streak = 1;
    } else {
      for (let i = 1; i <= missedDays; i++) frozenDays.push(shiftDay(state.lastDay, i));
      freezes -= Math.max(0, missedDays);
      streak += 1;
    }
  }

  const todayXp = (state.history[today] ?? 0) + xp;
  const goalReached = todayXp >= state.goal && !state.goalDays.includes(today);
  const totalGems = gems + (goalReached ? GEMS.dailyGoal : 0);
  const before = levelFor(state.xp).level;
  const after = levelFor(state.xp + xp).level;

  return {
    state: {
      ...state,
      xp: state.xp + xp,
      gems: state.gems + totalGems,
      streak,
      freezes,
      frozenDays,
      bestStreak: Math.max(state.bestStreak, streak),
      lastDay: today,
      history: { ...state.history, [today]: todayXp },
      goalDays: goalReached ? [...state.goalDays, today] : state.goalDays
    },
    earned: {
      xp,
      gems: totalGems,
      levelUp: after > before ? after : null,
      streak: isFirstToday ? streak : null,
      goalReached
    }
  };
}

export interface LessonResult {
  lessonId: number;
  examplesRun: number;
  /** Questions answered correctly on the first try. */
  firstTry: number;
  /** Wrong first answers, plus two if the solution was opened. */
  slips: number;
  /** Indexes of the questions missed on the first try. */
  missedQuestions: number[];
}

export interface LessonReward extends Earned {
  stars: 1 | 2 | 3;
  isRepeat: boolean;
}

export function completeLesson(
  state: GameState,
  result: LessonResult,
  today: string
): { state: GameState; reward: LessonReward } {
  const previous = state.lessons[result.lessonId];
  const stars = starsFor(result.slips);
  const perfect = stars === 3;

  const xp = previous
    ? XP.repeatLesson
    : XP.finishLesson +
      result.examplesRun * XP.runExample +
      result.firstTry * XP.firstTryAnswer +
      (perfect ? XP.perfectLesson : 0);
  const gems = previous ? 0 : GEMS.finishLesson + (perfect ? GEMS.perfectLesson : 0);

  const { state: next, earned } = earn(state, xp, gems, today);
  const missed = result.missedQuestions.map((index) => `${result.lessonId}:${index}`);
  return {
    state: {
      ...next,
      lessons: {
        ...next.lessons,
        [result.lessonId]: {
          stars: Math.max(stars, previous?.stars ?? 0),
          day: previous?.day ?? today
        }
      },
      missed: [...new Set([...next.missed, ...missed])]
    },
    reward: { ...earned, stars, isRepeat: Boolean(previous) }
  };
}

/** Finish a practice round. Questions answered correctly leave the mistakes list. */
export function completePractice(
  state: GameState,
  fixed: string[],
  today: string
): { state: GameState; earned: Earned } {
  const removed = fixed.filter((key) => state.missed.includes(key));
  const result = earn(state, removed.length * XP.practiceAnswer, 0, today);
  return {
    ...result,
    state: {
      ...result.state,
      missed: state.missed.filter((key) => !removed.includes(key)),
      fixedMistakes: state.fixedMistakes + removed.length
    }
  };
}

export function openChest(state: GameState, unitId: string): GameState {
  if (state.chests.includes(unitId) || !unitDone(state, unitId)) return state;
  return { ...state, gems: state.gems + GEMS.unitChest, chests: [...state.chests, unitId] };
}

export function buyFreeze(state: GameState): GameState {
  if (state.gems < FREEZE_PRICE || state.freezes >= MAX_FREEZES) return state;
  return { ...state, gems: state.gems - FREEZE_PRICE, freezes: state.freezes + 1 };
}
