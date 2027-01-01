"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FloatingBar } from "@/components/ui/FloatingBar";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import { NavTrack } from "@/components/ui/NavTrack";
import { levelFor } from "@/lib/game/rules";
import { currentStreak } from "@/lib/game/state";
import { today, useGame } from "@/lib/game/store";

const NAV: { href: string; label: string; icon: IconName }[] = [
  { href: "/learn", label: "Learn", icon: "path" },
  { href: "/practice", label: "Practice", icon: "practice" },
  { href: "/profile", label: "Profile", icon: "user" }
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const state = useGame();

  const links = NAV.map((item) => {
    const active = pathname === item.href;
    return (
      <Link
        key={item.href}
        href={item.href}
        aria-current={active ? "page" : undefined}
        className={`flex min-h-12 flex-1 flex-col items-center justify-center gap-0.5 rounded-xl px-4 text-xs font-semibold ${
          active ? "bg-raised text-ink" : "text-soft hover:text-ink"
        }`}
      >
        <Icon name={item.icon} />
        <span className="relative">
          {item.label}
          {item.href === "/practice" && <MissedCount count={state.missed.length} />}
        </span>
      </Link>
    );
  });

  return (
    <div className="min-h-dvh bg-night pb-24 text-ink md:pb-0">
      <FloatingBar>
        <div className="grid grid-cols-[1fr_auto] items-center gap-4 md:grid-cols-[1fr_auto_1fr]">
          <span className="justify-self-start pl-1.5">
            <Logo />
          </span>
          <NavTrack
            items={NAV.map((item) => ({
              ...item,
              active: pathname === item.href,
              current: "page",
              before: <Icon name={item.icon} className="size-[1.125rem]" />,
              after: item.href === "/practice" && <MissedCount count={state.missed.length} />
            }))}
          />
          <dl className="flex min-h-10 items-center gap-3 justify-self-end pr-2 font-semibold sm:gap-5 sm:pr-3">
            <Stat icon="flame" color="text-orange" label="Day streak" value={currentStreak(state, today())} />
            <Stat icon="gem" color="text-sky" label="Gems" value={state.gems} />
            <Stat icon="bolt" color="text-yellow" label="Level" value={levelFor(state.xp).level} />
          </dl>
        </div>
      </FloatingBar>
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">{children}</main>
      <nav
        aria-label="Main"
        className="fixed inset-x-0 bottom-0 z-20 flex gap-1 border-t-2 border-line bg-night px-2 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] md:hidden"
      >
        {links}
      </nav>
    </div>
  );
}

function MissedCount({ count }: { count: number }) {
  if (!count) return null;
  return (
    <span className="ml-1.5 rounded-md bg-red px-1.5 text-xs font-bold text-night">
      {count}
      <span className="sr-only"> to fix</span>
    </span>
  );
}

function Stat({ icon, color, label, value }: { icon: IconName; color: string; label: string; value: number }) {
  return (
    <div className="flex items-center gap-1.5" title={label}>
      <dt className={color}>
        <Icon name={icon} />
        <span className="sr-only">{label}</span>
      </dt>
      <dd className="tabular-nums">{value}</dd>
    </div>
  );
}
