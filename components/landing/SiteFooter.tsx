"use client";

import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { SITE_NAME } from "@/lib/brand";
import { UNITS } from "@/lib/content";
import { unitColor } from "@/lib/content/look";
import { useGame } from "@/lib/game/store";
import { playNote } from "@/lib/sound";
import { pickUnit } from "./pickedUnit";
import { StartButton } from "./StartButton";

interface FooterLink {
  href: string;
  label: string;
  unit?: number;
}

const GROUPS: { title: string; links: FooterLink[] }[] = [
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
    links: UNITS.map((unit, index) => ({ href: "/#course", label: unit.title, unit: index }))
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

/** One note per letter. The A and G keys play the notes they are named after. */
const NOTES: Record<string, number> = { A: 440, G: 392, J: 330, L: 523 };
const LETTERS = [...SITE_NAME.toUpperCase()].map((letter, index) => ({
  letter,
  note: NOTES[letter] ?? 262 + index * 44,
  unit: index + 1
}));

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
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        onClick={() => link.unit !== undefined && pickUnit(link.unit)}
                        className="inline-block py-1.5 text-soft transition-colors hover:text-ink"
                      >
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

      <div
        className="footer-keys"
        style={{ "--keys": LETTERS.length } as React.CSSProperties}
        role="group"
        aria-label={`Play the ${SITE_NAME} keys`}
      >
        {LETTERS.map(({ letter, note, unit }, index) => (
          <button
            key={index}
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
