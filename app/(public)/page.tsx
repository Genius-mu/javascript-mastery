import { CourseBoard } from "@/components/landing/CourseBoard";
import { Faq } from "@/components/landing/Faq";
import { HeroKeyboard } from "@/components/landing/HeroKeyboard";
import { LessonFlow } from "@/components/landing/LessonFlow";
import { StartButton } from "@/components/landing/StartButton";
import { UnitCables } from "@/components/landing/UnitCables";
import { TOTAL_LESSONS } from "@/lib/content";

const HEADING = "text-3xl font-extrabold tracking-tight text-balance sm:text-4xl";

export default function LandingPage() {
  return (
    <div className="mx-auto grid max-w-6xl gap-24 px-4 pt-8 pb-24 sm:gap-32 sm:px-6 sm:pt-10">
      <section>
        <div className="mb-8 grid items-end gap-x-12 gap-y-6 lg:grid-cols-[1fr_21rem]">
          <h1 className="text-[min(10.2vw,4.75rem)] leading-none font-black tracking-[-0.035em] whitespace-nowrap lg:text-[min(6vw,4.75rem)]">
            Learn JavaScript <span className="block">one key at a time</span>
          </h1>
          <div className="grid justify-items-start gap-5">
            <p className="text-lg leading-relaxed text-soft">
              {TOTAL_LESSONS} short lessons that play like a game. You write real code from day one, and it is free.
            </p>
            <StartButton className="px-8 text-lg" />
          </div>
        </div>
        <HeroKeyboard />
      </section>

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
        <p className="mt-3 mb-12 max-w-prose text-lg leading-relaxed text-soft">
          Each key is one lesson, and shows the piece of JavaScript you will learn to use.
        </p>
        <CourseBoard />
      </section>

      <section id="faq" className="grid scroll-mt-32 gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <div className="grid content-start justify-items-start gap-6">
          <h2 className={HEADING}>Before you start</h2>
          <StartButton />
        </div>
        <Faq />
      </section>
    </div>
  );
}
