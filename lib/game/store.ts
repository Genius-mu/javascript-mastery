"use client";

import { useSyncExternalStore } from "react";
import { type Badge, awardBadges } from "./badges.ts";
import { dayKey } from "./dates.ts";
import {
  EMPTY_STATE,
  type Earned,
  type GameState,
  type LessonResult,
  type LessonReward,
  buyFreeze,
  completeLesson,
  completePractice,
  openChest
} from "./state.ts";
import { isGameKey, loadState, saveState } from "./storage.ts";

let state = EMPTY_STATE;
let loaded = false;
const listeners = new Set<() => void>();

export const today = () => dayKey(new Date());

function getState(): GameState {
  if (!loaded) {
    loaded = true;
    state = loadState(today());
  }
  return state;
}

function setState(next: GameState) {
  if (next === state) return;
  state = next;
  saveState(next);
  listeners.forEach((listener) => listener());
}

function handleStorage(event: StorageEvent) {
  // Another tab saved progress, or cleared it.
  if (event.key !== null && !isGameKey(event.key)) return;
  state = loadState(today());
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  if (listeners.size === 0) window.addEventListener("storage", handleStorage);
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) window.removeEventListener("storage", handleStorage);
  };
}

export function useGame(): GameState {
  return useSyncExternalStore(subscribe, getState, () => EMPTY_STATE);
}

const never = () => () => {};

/** False during the first paint, before saved progress has been read. */
export function useHydrated(): boolean {
  return useSyncExternalStore(never, () => true, () => false);
}

export const game = {
  start(name: string, goal: number) {
    setState({ ...getState(), name: name.trim(), goal, started: true });
  },
  finishLesson(result: LessonResult): { reward: LessonReward; badges: Badge[] } {
    const done = completeLesson(getState(), result, today());
    const { state: next, won } = awardBadges(done.state, today());
    setState(next);
    return { reward: done.reward, badges: won };
  },
  finishPractice(fixed: string[]): { earned: Earned; badges: Badge[] } {
    const done = completePractice(getState(), fixed, today());
    const { state: next, won } = awardBadges(done.state, today());
    setState(next);
    return { earned: done.earned, badges: won };
  },
  openChest(unitId: string): Badge[] {
    const { state: next, won } = awardBadges(openChest(getState(), unitId), today());
    setState(next);
    return won;
  },
  buyFreeze() {
    setState(buyFreeze(getState()));
  },
  saveNote(lessonId: number, text: string) {
    setState({ ...getState(), notes: { ...getState().notes, [lessonId]: text } });
  },
  saveDraft(lessonId: number, code: string) {
    setState({ ...getState(), drafts: { ...getState().drafts, [lessonId]: code } });
  },
  setGoal(goal: number) {
    setState({ ...getState(), goal });
  },
  toggleSound() {
    setState({ ...getState(), sound: !getState().sound });
  },
  reset() {
    const { name, goal, sound, started } = getState();
    setState({ ...EMPTY_STATE, name, goal, sound, started });
  }
};
