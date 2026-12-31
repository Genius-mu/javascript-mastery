import { CourseBoard } from "@/components/landing/CourseBoard";
import { Faq } from "@/components/landing/Faq";
import { LessonFlow } from "@/components/landing/LessonFlow";
import { OperatorGame } from "@/components/landing/OperatorGame";
import { StartButton } from "@/components/landing/StartButton";
import { TOTAL_LESSONS } from "@/lib/content";

const HEADING = "text-3xl font-extrabold tracking-tight text-balance sm:text-4xl";

export default function LandingPage() {
  return (
    <div className="mx-auto grid max-w-6xl gap-24 px-4 pt-10 pb-24 sm:gap-32 sm:px-6 sm:pt-16">
      <section className="grid items-center gap-10 lg:grid-cols-[1fr_27rem] lg:gap-16">
        <div>
          <h1 className="text-[clamp(2.75rem,1.75rem+4.5vw,5rem)] leading-[1.02] font-black tracking-[-0.03em] text-balance">
            Learn JavaScript one key at a time
          </h1>
          <p className="mt-6 max-w-md text-xl leading-relaxed text-soft">
            {TOTAL_LESSONS} short lessons that play like a game. You write real code from day one, and it is free.
          </p>
          <StartButton className="mt-8 px-8 text-lg" />
        </div>
        <OperatorGame />
      </section>

      <section id="lesson" className="scroll-mt-28">
        <h2 className={`${HEADING} mb-12`}>Every lesson follows the same path</h2>
        <LessonFlow />
      </section>

      <section id="course" className="scroll-mt-28">
        <h2 className={HEADING}>Unlock the whole keyboard</h2>
        <p className="mt-3 mb-12 max-w-prose text-lg leading-relaxed text-soft">
          Each key is one lesson, and shows the piece of JavaScript you will learn to use.
        </p>
        <CourseBoard />
      </section>

      <section id="faq" className="grid scroll-mt-28 gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <div className="grid content-start justify-items-start gap-6">
          <h2 className={HEADING}>Before you start</h2>
          <StartButton />
        </div>
        <Faq />
      </section>
    </div>
  );
}
