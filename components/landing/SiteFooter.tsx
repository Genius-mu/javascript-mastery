"use client";

import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { UNITS } from "@/lib/content";
import { unitColor } from "@/lib/content/look";
import { useGame } from "@/lib/game/store";
import { playNote } from "@/lib/sound";
import { StartButton } from "./StartButton";

const GROUPS = [
  {
    title: "Learn",
    links: [
      { href: "/learn", label: "Your path" },
      { href: "/practice", label: "Practice" },
      { href: "/profile", label: "Profile and badges" },
      { href: "/certificate", label: "Certificate" }
    ]
  },
  {
    title: "Units",
    links: UNITS.map((unit) => ({ href: `/learn/day/${unit.lessonIds[0]}`, label: unit.title }))
  },
  {
    title: "About",
    links: [
      { href: "/#lesson", label: "How it works" },
      { href: "/#faq", label: "Questions" },
      { href: "/terms", label: "Terms" },
      { href: "/privacy", label: "Privacy" }
    ]
  }
];

/** A coda ends a piece of music, so these four keys play one: C, E, G, C. */
const LETTERS = [
  { letter: "C", note: 262, unit: 1 },
  { letter: "O", note: 330, unit: 2 },
  { letter: "D", note: 392, unit: 3 },
  { letter: "A", note: 523, unit: 4 }
];

export function SiteFooter() {
  const { sound } = useGame();

  return (
    <footer className="site-footer">
      <div className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 sm:pt-24">
        <div className="grid gap-14 lg:grid-cols-[1fr_auto] lg:gap-24">
          <div className="grid content-start justify-items-start gap-6">
            <p className="max-w-[12ch] text-3xl leading-[1.1] font-bold tracking-[-0.03em] text-balance sm:text-[2.75rem]">
              One key a day is all it takes
            </p>
            <StartButton className="px-7" />
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-10 gap-y-10 sm:grid-cols-3 lg:gap-x-16">
            {GROUPS.map((group) => (
              <div key={group.title}>
                <h2 className="mb-3 font-semibold">{group.title}</h2>
                <ul>
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="inline-block py-1.5 text-soft transition-colors hover:text-ink">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-line py-6 text-soft sm:mt-20">
          <p>
            Designed and built by{" "}
            <a
              href="https://github.com/Genius-mu"
              className="text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
            >
              Mustapha Adegbite
            </a>
          </p>
          <a
            href="https://github.com/Genius-mu/javascript-mastery"
            className="inline-flex items-center gap-2 py-1 transition-colors hover:text-ink"
          >
            Free and open source on GitHub <Icon name="next" className="size-4" />
          </a>
        </div>
      </div>

      <div className="footer-keys" role="group" aria-label="Play the CODA keys">
        {LETTERS.map(({ letter, note, unit }) => (
          <button
            key={letter}
            type="button"
            aria-label={`Play ${letter}`}
            className="footer-key"
            style={{ "--k": unitColor(unit) } as React.CSSProperties}
            onPointerDown={() => playNote(note, sound)}
            onKeyDown={(event) => {
              if (!event.repeat && (event.key === "Enter" || event.key === " ")) playNote(note, sound);
            }}
          >
            {letter}
          </button>
        ))}
      </div>
    </footer>
  );
}
