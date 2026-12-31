import assert from "node:assert/strict";
import { test } from "node:test";
import { TOTAL_LESSONS, UNITS } from "../lib/content/index.ts";
import { awardBadges } from "../lib/game/badges.ts";
import { dayKey, daysBetween, shiftDay } from "../lib/game/dates.ts";
import { levelFor, starsFor } from "../lib/game/rules.ts";
import {
  EMPTY_STATE,
  type GameState,
  buyFreeze,
  completeLesson,
  completePractice,
  currentStreak,
  isUnlocked,
  nextLessonId,
  openChest
} from "../lib/game/state.ts";
import { importOldProgress } from "../lib/game/storage.ts";
import { execute, stripComments } from "../lib/runner/execute.ts";

const perfect = (lessonId: number) => ({
  lessonId,
  examplesRun: 3,
  firstTry: 3,
  slips: 0,
  missedQuestions: []
});
const finish = (state: GameState, id: number, day: string) =>
  completeLesson(state, perfect(id), day).state;

test("dates cross months and years", () => {
  assert.equal(shiftDay("2026-12-31", 1), "2027-01-01");
  assert.equal(shiftDay("2028-03-01", -1), "2028-02-29");
  assert.equal(daysBetween("2026-12-30", "2027-01-02"), 3);
  assert.equal(dayKey(new Date(2026, 0, 5)), "2026-01-05");
});

test("levels need more XP each time", () => {
  assert.deepEqual(levelFor(0), { level: 1, into: 0, needed: 100 });
  assert.deepEqual(levelFor(100), { level: 2, into: 0, needed: 200 });
  assert.deepEqual(levelFor(350), { level: 3, into: 50, needed: 300 });
});

test("stars drop with slips", () => {
  assert.deepEqual([0, 1, 2, 3].map(starsFor), [3, 2, 2, 1]);
});

test("a perfect first lesson pays in full", () => {
  const { state, reward } = completeLesson(EMPTY_STATE, perfect(1), "2026-01-01");
  assert.equal(reward.xp, 60);
  assert.equal(reward.stars, 3);
  assert.equal(reward.goalReached, true);
  assert.equal(reward.gems, 30);
  assert.equal(state.streak, 1);
  assert.equal(nextLessonId(state), 2);
});

test("repeating a lesson pays less and keeps the best stars", () => {
  const first = finish(EMPTY_STATE, 1, "2026-01-01");
  const again = completeLesson(
    first,
    { ...perfect(1), firstTry: 0, slips: 3, missedQuestions: [0, 1, 2] },
    "2026-01-01"
  );
  assert.equal(again.reward.xp, 10);
  assert.equal(again.reward.streak, null);
  assert.equal(again.reward.goalReached, false);
  assert.equal(again.state.lessons[1].stars, 3);
  assert.equal(again.state.missed.length, 3);
});

test("streak grows daily, survives with a freeze, and resets without one", () => {
  let state = finish(EMPTY_STATE, 1, "2026-01-01");
  state = finish(state, 2, "2026-01-02");
  assert.equal(state.streak, 2);

  const frozen = finish({ ...state, freezes: 1 }, 3, "2026-01-04");
  assert.equal(frozen.streak, 3);
  assert.equal(frozen.freezes, 0);
  assert.deepEqual(frozen.frozenDays, ["2026-01-03"]);

  const broken = finish(state, 3, "2026-01-04");
  assert.equal(broken.streak, 1);
  assert.equal(broken.bestStreak, 2);
});

test("the streak shown today is honest before you practise", () => {
  const state = finish(EMPTY_STATE, 1, "2026-01-01");
  assert.equal(currentStreak(state, "2026-01-02"), 1);
  assert.equal(currentStreak(state, "2026-01-03"), 0);
  assert.equal(currentStreak({ ...state, freezes: 1 }, "2026-01-03"), 1);
});

test("lessons unlock one after another", () => {
  assert.equal(isUnlocked(EMPTY_STATE, 1), true);
  assert.equal(isUnlocked(EMPTY_STATE, 2), false);
  assert.equal(isUnlocked(finish(EMPTY_STATE, 1, "2026-01-01"), 2), true);
});

test("a chest opens once, and only for a finished unit", () => {
  const unit = UNITS[0];
  assert.equal(openChest(EMPTY_STATE, unit.id), EMPTY_STATE);
  let state = EMPTY_STATE;
  for (const id of unit.lessonIds) state = finish(state, id, "2026-01-01");
  const opened = openChest(state, unit.id);
  assert.equal(opened.gems, state.gems + 50);
  assert.equal(openChest(opened, unit.id), opened);
});

test("a freeze needs gems and stops at two", () => {
  assert.equal(buyFreeze(EMPTY_STATE), EMPTY_STATE);
  let state: GameState = { ...EMPTY_STATE, gems: 500 };
  state = buyFreeze(buyFreeze(buyFreeze(state)));
  assert.equal(state.freezes, 2);
  assert.equal(state.gems, 380);
});

test("practice clears mistakes and cannot be farmed", () => {
  const start: GameState = { ...EMPTY_STATE, missed: ["1:0", "1:2"] };
  const once = completePractice(start, ["1:0", "9:9"], "2026-01-01");
  assert.equal(once.earned.xp, 3);
  assert.deepEqual(once.state.missed, ["1:2"]);
  assert.equal(completePractice(once.state, ["1:0"], "2026-01-01").earned.xp, 0);
});

test("badges are given once", () => {
  const { state, won } = awardBadges(finish(EMPTY_STATE, 1, "2026-01-01"), "2026-01-01");
  assert.deepEqual(won.map((badge) => badge.id), ["first-key", "clean-run"]);
  assert.equal(awardBadges(state, "2026-01-02").won.length, 0);
});

test("finishing everything leaves no next lesson", () => {
  let state = EMPTY_STATE;
  for (let id = 1; id <= TOTAL_LESSONS; id++) state = finish(state, id, "2026-01-01");
  assert.equal(nextLessonId(state), null);
});

test("old progress is imported, without the free day 1", () => {
  const fresh = importOldProgress({ name: "JS Student" }, [1], null, "2026-01-01");
  assert.deepEqual(fresh.lessons, {});
  assert.equal(fresh.started, false);
  const real = importOldProgress({ name: "Ada" }, [1, 2, 3, 99], { 2: "hi" }, "2026-01-01");
  assert.equal(Object.keys(real.lessons).length, 3);
  assert.equal(real.name, "Ada");
  assert.equal(real.notes[2], "hi");
});

test("the runner reports errors, floods and scope", () => {
  assert.match(execute("let = ;").error ?? "", /SyntaxError/);
  assert.match(execute("nope()").error ?? "", /ReferenceError/);
  assert.match(execute("while (true) console.log(1)").error ?? "", /Stopped after 200/);
  assert.deepEqual(execute("const a = 2", ["a === 2", "b === 1"]).results, [true, false]);
  assert.deepEqual(
    execute(`console.log([1, "a"], { x: null }, undefined)`).logs[0].text,
    `[1, "a"] { x: null } undefined`
  );
  assert.equal(stripComments(`let a = "// no"; // yes`).trim(), `let a = "// no";`);
});
