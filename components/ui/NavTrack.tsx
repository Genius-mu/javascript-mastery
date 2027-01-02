"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

export interface NavItem {
  href: string;
  label: string;
  active: boolean;
  /** "page" for a page of the site, "location" for a section of this page. */
  current: "page" | "location";
  before?: React.ReactNode;
  after?: React.ReactNode;
  /** Makes the item a button that opens something, in place of a link. */
  menu?: {
    id: string;
    open: boolean;
    onToggle: () => void;
    onPointerEnter: (event: React.PointerEvent) => void;
    onPointerLeave: (event: React.PointerEvent) => void;
  };
}

/** Slide the highlight under a link, or hide it when there is none. */
function light(track: HTMLElement | null, link: HTMLElement | null | undefined) {
  if (!track) return;
  track.dataset.lit = String(Boolean(link));
  if (!link) return;
  track.style.setProperty("--x", `${link.offsetLeft}px`);
  track.style.setProperty("--w", `${link.offsetWidth}px`);
}

const lightCurrent = (track: HTMLElement | null) => light(track, track?.querySelector<HTMLElement>("[aria-current]"));

/** Header links that share one highlight. It glides to the link you point at, then back to the current one. */
export function NavTrack({ items, children }: { items: NavItem[]; children?: React.ReactNode }) {
  const track = useRef<HTMLElement>(null);
  const activeHref = items.find((item) => item.active)?.href;

  useEffect(() => {
    const update = () => lightCurrent(track.current);
    update();
    // Widths change once the web font arrives.
    void document.fonts?.ready.then(update);
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [activeHref]);

  return (
    <nav
      ref={track}
      aria-label="Main"
      className="nav-track hidden md:flex"
      onPointerLeave={() => lightCurrent(track.current)}
      onBlur={() => lightCurrent(track.current)}
    >
      {items.map((item) => {
        const shared = {
          "aria-current": item.active ? item.current : undefined,
          className: "nav-link",
          onFocus: (event: React.FocusEvent<HTMLElement>) => light(track.current, event.currentTarget)
        };
        const content = (
          <>
            {item.before}
            {item.label}
            {item.after}
          </>
        );
        const { menu } = item;
        return menu ? (
          <button
            key={item.href}
            type="button"
            aria-expanded={menu.open}
            aria-controls={menu.id}
            onClick={menu.onToggle}
            onPointerLeave={menu.onPointerLeave}
            onPointerEnter={(event) => {
              light(track.current, event.currentTarget);
              menu.onPointerEnter(event);
            }}
            {...shared}
          >
            {content}
          </button>
        ) : (
          <Link
            key={item.href}
            href={item.href}
            onPointerEnter={(event) => light(track.current, event.currentTarget)}
            {...shared}
          >
            {content}
          </Link>
        );
      })}
      {children}
    </nav>
  );
}
