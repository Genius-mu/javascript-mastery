"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FloatingBar } from "@/components/ui/FloatingBar";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import { NavTrack } from "@/components/ui/NavTrack";
import { Cord, Eyelet } from "@/components/ui/Cord";
import { StartButton } from "./StartButton";
import { UnitMenu } from "./UnitMenu";

const LINKS = [
  { id: "lesson", label: "How it works" },
  { id: "course", label: "Lessons" },
  { id: "faq", label: "Questions" }
];

/** Time to move from the link down to the panel before it closes. */
const CLOSE_DELAY = 180;

/** Home page header. The highlight rests on the section you are reading, and the units hang below on two cords. */
export function SiteHeader() {
  const onHome = usePathname() === "/";
  const [section, setSection] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [units, setUnits] = useState<"closed" | "hover" | "click">("closed");
  const closing = useRef<ReturnType<typeof setTimeout>>(undefined);
  const bar = useRef<HTMLDivElement>(null);

  const closeAll = () => {
    clearTimeout(closing.current);
    setUnits("closed");
    setOpen(false);
  };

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

  const closeSoon = (event: React.PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    clearTimeout(closing.current);
    closing.current = setTimeout(() => setUnits((now) => (now === "hover" ? "closed" : now)), CLOSE_DELAY);
  };

  useEffect(() => {
    if (units === "closed") return;
    const outside = (event: PointerEvent) => {
      if (!bar.current?.contains(event.target as Node)) setUnits("closed");
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [units]);

  const items = LINKS.map(({ id, label }) => ({
    href: `/#${id}`,
    label,
    active: onHome && section === id,
    current: "location" as const,
    ...(id === "course" && {
      after: <Icon name="next" className="nav-chevron" />,
      menu: {
        id: "units-panel",
        open: units !== "closed",
        // A click on a panel that hovering opened keeps it open.
        onToggle: () => setUnits(units === "click" ? "closed" : "click"),
        onPointerLeave: closeSoon,
        onPointerEnter: (event: React.PointerEvent) => {
          if (event.pointerType !== "mouse") return;
          clearTimeout(closing.current);
          if (units === "closed") setUnits("hover");
        }
      }
    })
  }));

  return (
    <FloatingBar
      onKeyDown={(event) => {
        if (event.key !== "Escape") return;
        if (units !== "closed") bar.current?.querySelector<HTMLElement>("[aria-controls=units-panel]")?.focus();
        closeAll();
      }}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) closeAll();
      }}
    >
      <div ref={bar} className="grid grid-cols-[1fr_auto] items-center gap-4 md:grid-cols-[1fr_auto_1fr]">
        <span className="justify-self-start pl-1.5">
          <Logo />
        </span>
        <NavTrack items={items}>
          <div
            id="units-panel"
            className="units-panel"
            data-open={units !== "closed"}
            inert={units === "closed"}
            onPointerEnter={() => clearTimeout(closing.current)}
            onPointerLeave={closeSoon}
          >
            {(["left", "right"] as const).map((side) => (
              <span key={side} className="panel-cord" data-side={side} aria-hidden="true">
                <Eyelet side="top" />
                <Cord turn="down" />
                <Eyelet side="bottom" />
              </span>
            ))}
            <div className="units-card">
              <UnitMenu onNavigate={closeAll} />
            </div>
          </div>
        </NavTrack>
        <div className="flex items-center gap-1 justify-self-end">
          <StartButton className="min-h-10 rounded-[10px] px-3 py-2 text-[0.9375rem] whitespace-nowrap sm:px-4" />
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
      <nav id="site-menu" aria-label="Main" hidden={!open} className="site-menu">
        <UnitMenu onNavigate={closeAll} />
        <div className="mt-2 grid grid-cols-2 gap-2">
          {items
            .filter((item) => !item.menu)
            .map((item) => (
              <Link key={item.href} href={item.href} className="key" data-tone="quiet" onClick={closeAll}>
                {item.label}
              </Link>
            ))}
        </div>
      </nav>
    </FloatingBar>
  );
}
