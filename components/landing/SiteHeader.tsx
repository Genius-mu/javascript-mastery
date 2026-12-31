"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import { StartButton } from "./StartButton";

const LINKS = [
  { id: "lesson", label: "How it works", color: "var(--color-yellow)" },
  { id: "course", label: "Lessons", color: "var(--color-mint)" },
  { id: "faq", label: "Questions", color: "var(--color-sky)" }
];

/** A small floating keyboard. The key for the section on screen stays pressed. */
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

  const links = LINKS.map(({ id, label, color }) => {
    const active = onHome && section === id;
    return (
      <Link
        key={id}
        href={`/#${id}`}
        aria-current={active ? "location" : undefined}
        data-down={active}
        data-tone={active ? undefined : "quiet"}
        className="key min-h-11 flex-1 rounded-[10px] px-4 text-[0.9375rem] md:flex-none"
        style={active ? ({ "--k": color } as React.CSSProperties) : undefined}
        onClick={() => setOpen(false)}
      >
        {label}
      </Link>
    );
  });

  return (
    <header
      className="sticky top-3 z-20 mx-auto mt-3 w-[calc(100%-1.5rem)] max-w-3xl sm:top-4 sm:mt-4"
      onKeyDown={(event) => event.key === "Escape" && setOpen(false)}
    >
      <div className="keyboard-case rounded-[20px] p-2 pb-3">
        <div className="flex items-center justify-between gap-2">
          <span className="pl-2">
            <Logo />
          </span>
          <nav aria-label="Main" className="hidden gap-2 md:flex">
            {links}
          </nav>
          <div className="flex gap-2">
            <StartButton className="min-h-11 rounded-[10px] px-4 text-[0.9375rem]" />
            <button
              type="button"
              className="key min-h-11 w-11 rounded-[10px] p-0 md:hidden"
              data-tone="quiet"
              data-down={open}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="site-menu"
              onClick={() => setOpen(!open)}
            >
              <Icon name={open ? "close" : "menu"} />
            </button>
          </div>
        </div>
        <nav id="site-menu" aria-label="Main" hidden={!open} className="mt-4 flex flex-wrap gap-2 md:hidden [&[hidden]]:hidden">
          {links}
        </nav>
      </div>
    </header>
  );
}
