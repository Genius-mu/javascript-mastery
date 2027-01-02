import Link from "next/link";
import { CourseExplorer } from "@/components/landing/CourseExplorer";
import { Faq } from "@/components/landing/Faq";
import { HeroKeyboard } from "@/components/landing/HeroKeyboard";
import { LessonFlow } from "@/components/landing/LessonFlow";
import { StartButton } from "@/components/landing/StartButton";
import { UnitCables } from "@/components/landing/UnitCables";
import { TOTAL_LESSONS } from "@/lib/content";

const HEADING = "text-3xl font-bold tracking-[-0.03em] text-balance sm:text-[2.75rem] sm:leading-[1.1]";

export default function LandingPage() {
  return (
    <>
      <section className="hero">
        <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 sm:pt-14">
          <div className="mx-auto mb-10 grid max-w-3xl justify-items-center text-center sm:mb-12">
            <h1 className="text-[clamp(1.9rem,9.6vw,4.5rem)] leading-[1.04] font-bold tracking-[-0.04em]">
              Learn JavaScript <span className="block">one key at a time</span>
            </h1>
            <p className="mt-5 max-w-[34rem] text-lg leading-relaxed text-balance text-soft sm:text-xl">
              {TOTAL_LESSONS} short lessons that play like a game. You write real code from day one, and it is free.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <StartButton className="px-7" />
              <Link href="/#course" className="key px-7" data-tone="quiet">
                See the lessons
              </Link>
            </div>
          </div>
          <HeroKeyboard />
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] gap-24 px-4 pt-24 pb-24 sm:gap-36 sm:px-6 sm:pt-36">
        <section id="lesson" className="scroll-mt-32">
          <h2 className={`${HEADING} mb-12`}>Every lesson follows the same path</h2>
          <LessonFlow />
        </section>

        <section aria-labelledby="units">
          <h2 id="units" className={`${HEADING} mb-12 text-center`}>
            Six units, wired together
          </h2>
          <UnitCables />
        </section>

        <section id="course" className="scroll-mt-32">
          <h2 className={HEADING}>Unlock the whole keyboard</h2>
          <p className="mt-3 mb-10 max-w-prose text-lg leading-relaxed text-soft">
            Every key is a lesson. Finish one and it lights up for good.
          </p>
          <CourseExplorer />
        </section>

        <section id="faq" className="grid scroll-mt-32 gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <h2 className={HEADING}>Before you start</h2>
          <Faq />
        </section>
      </div>
    </>
  );
}
