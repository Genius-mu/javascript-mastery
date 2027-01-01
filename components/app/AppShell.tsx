"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import { levelFor } from "@/lib/game/rules";
import { currentStreak } from "@/lib/game/state";
import { today, useGame } from "@/lib/game/store";

const NAV: { href: string; label: string; icon: IconName; color: string }[] = [
  { href: "/learn", label: "Learn", icon: "path", color: "var(--color-pink)" },
  { href: "/practice", label: "Practice", icon: "practice", color: "var(--color-yellow)" },
  { href: "/profile", label: "Profile", icon: "user", color: "var(--color-sky)" }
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
      <header className="sticky top-3 z-20 mx-auto mt-3 w-[calc(100%-1.5rem)] max-w-4xl sm:top-4 sm:mt-4">
        <div className="keyboard-case flex items-center justify-between gap-2 rounded-[20px] p-2 pb-3 sm:gap-4">
          <span className="pl-2">
            <Logo />
          </span>
          <nav aria-label="Main" className="hidden gap-2 md:flex">
            {NAV.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  data-down={active}
                  data-tone={active ? undefined : "quiet"}
                  className="key min-h-11 rounded-[10px] px-4 text-[0.9375rem]"
                  style={active ? ({ "--k": item.color } as React.CSSProperties) : undefined}
                >
                  <Icon name={item.icon} />
                  {item.label}
                  {item.href === "/practice" && <MissedCount count={state.missed.length} />}
                </Link>
              );
            })}
          </nav>
          <dl className="flex min-h-11 items-center gap-3 pr-2 font-bold sm:gap-5 sm:pr-3">
            <Stat icon="flame" color="text-orange" label="Day streak" value={currentStreak(state, today())} />
            <Stat icon="gem" color="text-sky" label="Gems" value={state.gems} />
            <Stat icon="bolt" color="text-yellow" label="Level" value={levelFor(state.xp).level} />
          </dl>
        </div>
      </header>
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
