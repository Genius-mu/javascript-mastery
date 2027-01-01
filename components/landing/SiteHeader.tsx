"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { FloatingBar } from "@/components/ui/FloatingBar";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import { NavTrack } from "@/components/ui/NavTrack";
import { StartButton } from "./StartButton";

const LINKS = [
  { id: "lesson", label: "How it works" },
  { id: "course", label: "Lessons" },
  { id: "faq", label: "Questions" }
];

/** Home page header. The highlight rests on the section you are reading. */
export function SiteHeader() {
  const onHome = usePathname() === "/";
  const [section, setSection] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!onHome) return;
    // A section counts once it crosses a line one third of the way down.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id;
          setSection((current) => (entry.isIntersecting ? id : current === id ? null : current));
        }
      },
      { rootMargin: "-33% 0px -66% 0px" }
    );
    for (const { id } of LINKS) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, [onHome]);

  const items = LINKS.map(({ id, label }) => ({
    href: `/#${id}`,
    label,
    active: onHome && section === id,
    current: "location" as const
  }));

  return (
    <FloatingBar onKeyDown={(event) => event.key === "Escape" && setOpen(false)}>
      <div className="grid grid-cols-[1fr_auto] items-center gap-4 md:grid-cols-[1fr_auto_1fr]">
        <span className="justify-self-start pl-1.5">
          <Logo />
        </span>
        <NavTrack items={items} />
        <div className="flex items-center gap-1 justify-self-end">
          <StartButton className="min-h-10 rounded-[10px] px-4 py-2 text-[0.9375rem]" />
          <button
            type="button"
            className="grid size-11 cursor-pointer place-items-center rounded-[10px] text-soft hover:text-ink md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen(!open)}
          >
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </div>
      <nav
        id="site-menu"
        aria-label="Main"
        hidden={!open}
        className="mt-2 grid border-t border-line pt-2 md:hidden [&[hidden]]:hidden"
      >
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            aria-current={item.active ? "location" : undefined}
            className="flex min-h-12 items-center rounded-[10px] px-3 font-medium text-soft hover:text-ink aria-[current]:text-ink"
            onClick={() => setOpen(false)}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </FloatingBar>
  );
}
