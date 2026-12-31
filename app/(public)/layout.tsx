import Link from "next/link";
import { StartButton } from "@/components/landing/StartButton";
import { Logo } from "@/components/ui/Logo";

const COURSE_LINKS = [
  { href: "/learn", label: "Your path" },
  { href: "/practice", label: "Practice" },
  { href: "/certificate", label: "Certificate" }
];
const SITE_LINKS = [
  { href: "/terms", label: "Terms" },
  { href: "/privacy", label: "Privacy" },
  { href: "https://github.com/Genius-mu/javascript-mastery", label: "Source on GitHub" }
];

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col bg-night text-ink">
      <header className="sticky top-0 z-20 border-b-2 border-line bg-night">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Logo />
          <nav aria-label="Main" className="hidden gap-8 font-semibold md:flex">
            <Link href="/#lesson" className="text-soft hover:text-ink">
              How it works
            </Link>
            <Link href="/#course" className="text-soft hover:text-ink">
              Lessons
            </Link>
            <Link href="/#faq" className="text-soft hover:text-ink">
              Questions
            </Link>
          </nav>
          <StartButton className="min-h-11! py-2!" />
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t-2 border-line">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-10 px-4 py-12 sm:px-6">
          <div className="grid content-start gap-4">
            <Logo />
            <p className="text-soft">
              Built by{" "}
              <a href="https://github.com/Genius-mu" className="text-ink underline underline-offset-4">
                Mustapha Adegbite
              </a>
            </p>
          </div>
          <div className="flex gap-12 sm:gap-20">
            {[COURSE_LINKS, SITE_LINKS].map((links, index) => (
              <ul key={index} className="grid content-start gap-1">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="inline-block py-1.5 text-soft hover:text-ink">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
