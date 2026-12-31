import { TOTAL_LESSONS } from "../content/index.ts";
import { EMPTY_STATE, type GameState } from "./state.ts";

const KEY = "coda_game_v1";
const OLD = {
  user: "js_hub_user",
  completed: "js_hub_completed_days",
  notes: "js_hub_user_notes"
};

function parse(text: string | null): unknown {
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

/**
 * Carry progress over from the first version of the site. That version marked
 * day 1 as done for everybody, so day 1 on its own does not count.
 */
export function importOldProgress(
  user: unknown,
  completed: unknown,
  notes: unknown,
  today: string
): GameState {
  const state: GameState = { ...EMPTY_STATE };
  const name = (user as { name?: unknown } | null)?.name;
  if (typeof name === "string" && name !== "JS Student") {
    state.name = name;
    state.started = true;
  }
  if (Array.isArray(completed)) {
    const ids = completed.filter(
      (id): id is number => Number.isInteger(id) && id >= 1 && id <= TOTAL_LESSONS
    );
    if (ids.some((id) => id !== 1)) {
      state.lessons = Object.fromEntries(ids.map((id) => [id, { stars: 1, day: today }]));
      state.xp = Object.keys(state.lessons).length * 20;
    }
  }
  if (notes && typeof notes === "object") {
    state.notes = Object.fromEntries(
      Object.entries(notes).filter(([, text]) => typeof text === "string" && text)
    );
  }
  return state;
}

export function loadState(today: string): GameState {
  try {
    const saved = parse(localStorage.getItem(KEY)) as Partial<GameState> | null;
    if (saved?.version === 1) return { ...EMPTY_STATE, ...saved };
    return importOldProgress(
      parse(localStorage.getItem(OLD.user)),
      parse(localStorage.getItem(OLD.completed)),
      parse(localStorage.getItem(OLD.notes)),
      today
    );
  } catch {
    return EMPTY_STATE;
  }
}

export function saveState(state: GameState): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Private mode or full storage: the game still works until the tab closes.
  }
}

export function isGameKey(key: string | null): boolean {
  return key === KEY;
}
