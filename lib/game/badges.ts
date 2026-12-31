import { TOTAL_LESSONS, UNITS } from "../content/index.ts";
import { type GameState, unitDone } from "./state.ts";

export interface Badge {
  id: string;
  /** Printed on the badge's keycap. */
  keycap: string;
  title: string;
  detail: string;
  target: number;
  progress: (state: GameState) => number;
}

const lessonsDone = (state: GameState) => Object.keys(state.lessons).length;
const perfects = (state: GameState) =>
  Object.values(state.lessons).filter((lesson) => lesson.stars === 3).length;

export const BADGES: Badge[] = [
  { id: "first-key", keycap: "Tab", title: "First key", detail: "Finish your first lesson", target: 1, progress: lessonsDone },
  { id: "ten-down", keycap: "10", title: "Ten down", detail: "Finish 10 lessons", target: 10, progress: lessonsDone },
  { id: "half-way", keycap: "½", title: "Half way", detail: "Finish 22 lessons", target: 22, progress: lessonsDone },
  { id: "full-board", keycap: "Esc", title: "Full board", detail: `Finish all ${TOTAL_LESSONS} lessons`, target: TOTAL_LESSONS, progress: lessonsDone },
  { id: "clean-run", keycap: "0", title: "No bugs", detail: "Get 3 stars on a lesson", target: 1, progress: perfects },
  { id: "ten-perfect", keycap: "★", title: "Sharp eye", detail: "Get 3 stars on 10 lessons", target: 10, progress: perfects },
  { id: "streak-3", keycap: "3d", title: "Warming up", detail: "Reach a 3 day streak", target: 3, progress: (s) => s.bestStreak },
  { id: "streak-7", keycap: "7d", title: "Full week", detail: "Reach a 7 day streak", target: 7, progress: (s) => s.bestStreak },
  { id: "streak-30", keycap: "30d", title: "Full month", detail: "Reach a 30 day streak", target: 30, progress: (s) => s.bestStreak },
  { id: "debugger", keycap: "Fix", title: "Debugger", detail: "Fix 10 past mistakes", target: 10, progress: (s) => s.fixedMistakes },
  { id: "chests", keycap: "{ }", title: "Treasure hunter", detail: "Open 3 unit chests", target: 3, progress: (s) => s.chests.length },
  {
    id: "units",
    keycap: "End",
    title: "Unit master",
    detail: "Finish every lesson in a unit",
    target: 1,
    progress: (s) => UNITS.filter((unit) => unitDone(s, unit.id)).length
  }
];

/** Record any badge that has just been earned. */
export function awardBadges(state: GameState, today: string): { state: GameState; won: Badge[] } {
  const won = BADGES.filter((badge) => !(badge.id in state.badges) && badge.progress(state) >= badge.target);
  if (!won.length) return { state, won };
  const badges = { ...state.badges };
  for (const badge of won) badges[badge.id] = today;
  return { state: { ...state, badges }, won };
}
