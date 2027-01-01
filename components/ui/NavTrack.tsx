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
export function NavTrack({ items }: { items: NavItem[] }) {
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
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          aria-current={item.active ? item.current : undefined}
          className="nav-link"
          onPointerEnter={(event) => light(track.current, event.currentTarget)}
          onFocus={(event) => light(track.current, event.currentTarget)}
        >
          {item.before}
          {item.label}
          {item.after}
        </Link>
      ))}
    </nav>
  );
}
