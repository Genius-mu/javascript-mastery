"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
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
        className={`flex min-h-12 flex-1 flex-col items-center justify-center gap-0.5 rounded-xl px-4 text-xs font-semibold md:flex-none md:flex-row md:gap-2 md:text-base ${
          active ? "bg-raised text-ink" : "text-soft hover:text-ink"
        }`}
      >
        <Icon name={item.icon} />
        <span className="relative">
          {item.label}
          {item.href === "/practice" && state.missed.length > 0 && (
            <span className="ml-1.5 rounded-md bg-red px-1.5 text-xs font-bold text-night">
              {state.missed.length}
              <span className="sr-only"> to fix</span>
            </span>
          )}
        </span>
      </Link>
    );
  });

  return (
    <div className="min-h-dvh bg-night pb-24 text-ink md:pb-0">
      <header className="sticky top-0 z-20 border-b-2 border-line bg-night">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Logo />
          <nav aria-label="Main" className="hidden gap-1 md:flex">
            {links}
          </nav>
          <dl className="flex items-center gap-4 font-bold sm:gap-5">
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
