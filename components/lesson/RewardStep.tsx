"use client";

import Link from "next/link";
import { Confetti } from "@/components/rewards/Confetti";
import { CountUp } from "@/components/rewards/CountUp";
import { Stars } from "@/components/rewards/Stars";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Meter } from "@/components/ui/Meter";
import type { Lesson } from "@/lib/content";
import { unitOf } from "@/lib/content";
import type { Badge } from "@/lib/game/badges";
import { levelFor } from "@/lib/game/rules";
import { type LessonReward, nextLessonId, unitDone } from "@/lib/game/state";
import { useGame } from "@/lib/game/store";
import { StepFooter } from "./StepFooter";

interface RewardStepProps {
  lesson: Lesson;
  reward: LessonReward;
  badges: Badge[];
}

const HEADLINES = { 3: "Perfect lesson", 2: "Great work", 1: "Lesson done" };

export function RewardStep({ lesson, reward, badges }: RewardStepProps) {
  const state = useGame();
  const { level, into, needed } = levelFor(state.xp);
  const unit = unitOf(lesson.id);
  const chestReady = unitDone(state, unit.id) && !state.chests.includes(unit.id);
  const next = nextLessonId(state);

  const earned: { icon: IconName; color: string; value: number; sign?: string; label: string }[] = [
    { icon: "bolt", color: "text-yellow", value: reward.xp, sign: "+", label: "XP" }
  ];
  if (reward.gems > 0) {
    earned.push({ icon: "gem", color: "text-sky", value: reward.gems, sign: "+", label: "gems" });
  }
  earned.push({
    icon: "flame",
    color: "text-orange",
    value: state.streak,
    label: "day streak"
  });

  const news: string[] = [];
  if (reward.levelUp) news.push(`You reached level ${reward.levelUp}.`);
  if (reward.goalReached) news.push(`Daily goal of ${state.goal} XP reached. 15 of those gems are for that.`);
  if (reward.isRepeat) news.push("You had finished this one before, so it pays 10 XP.");

  return (
    <>
      <Confetti />
      <div className="step-body justify-items-center text-center">
        <Stars count={reward.stars} size="size-14 sm:size-16" animate />
        <div>
          <h1 className="step-title" tabIndex={-1}>
            {HEADLINES[reward.stars]}
          </h1>
          <p className="mt-2 text-lg text-soft">{lesson.title}</p>
        </div>

        <dl className="flex flex-wrap justify-center gap-x-10 gap-y-5">
          {earned.map((item) => (
            <div key={item.label} className="flex flex-col-reverse items-center">
              <dt className="text-soft">{item.label}</dt>
              <dd className="flex items-center gap-2 text-3xl font-bold">
                <Icon name={item.icon} className={`size-7 ${item.color}`} />
                <span>
                  {item.sign}
                  <CountUp value={item.value} />
                </span>
              </dd>
            </div>
          ))}
        </dl>

        <div className="w-full max-w-sm">
          <div className="mb-2 flex justify-between text-sm">
            <span className="font-semibold">Level {level}</span>
            <span className="text-soft">
              {needed - into} XP to level {level + 1}
            </span>
          </div>
          <Meter value={into} max={needed} label={`Progress to level ${level + 1}`} color="var(--color-yellow)" />
        </div>

        {news.map((line) => (
          <p key={line}>{line}</p>
        ))}

        {badges.map((badge) => (
          <div key={badge.id} className="pop flex items-center gap-4 rounded-2xl bg-panel p-4 pr-6 text-left">
            <span className="keycap [--k:var(--color-yellow)] [--size:3.5rem]">{badge.keycap}</span>
            <span>
              <strong className="block">New badge: {badge.title}</strong>
              <span className="text-soft">{badge.detail}</span>
            </span>
          </div>
        ))}
      </div>

      <StepFooter>
        <Link href="/learn" className="key w-full sm:w-auto" data-tone={chestReady || !next ? undefined : "quiet"}>
          {chestReady ? "Open your chest" : "Back to the path"}
        </Link>
        {next && !chestReady && (
          <Link href={`/learn/day/${next}`} className="key w-full sm:w-auto">
            Next lesson
          </Link>
        )}
        {!next && !chestReady && (
          <Link href="/certificate" className="key w-full sm:w-auto">
            Get your certificate
          </Link>
        )}
      </StepFooter>
    </>
  );
}
