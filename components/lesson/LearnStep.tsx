import { CodeBlock } from "@/components/CodeEditor";
import { getComprehensiveExplanation } from "@/lib/curriculum";
import type { Lesson } from "@/lib/content";
import { LessonNotes } from "./LessonNotes";
import { StepFooter } from "./StepFooter";

export function LearnStep({ lesson, onNext }: { lesson: Lesson; onNext: () => void }) {
  return (
    <>
      <div className="step-body">
        <div className="flex items-center gap-5">
          <span className="keycap shrink-0 [--size:4.5rem] sm:[--size:6rem]" data-long={lesson.keycap.length > 4 || undefined} style={{ "--k": "var(--unit)" } as React.CSSProperties}>
            {lesson.keycap}
          </span>
          <div>
            <p className="text-soft">Day {lesson.day}</p>
            <h1 className="step-title" tabIndex={-1}>
              {lesson.title}
            </h1>
          </div>
        </div>

        <p className="max-w-prose text-lg leading-relaxed">{lesson.description}</p>

        <ul className="grid max-w-prose gap-3">
          {lesson.summaryNotes.map((note) => (
            <li key={note} className="flex gap-3 leading-relaxed">
              <span className="mt-2 size-2.5 shrink-0 rounded-[3px]" style={{ background: "var(--unit)" }} />
              {note}
            </li>
          ))}
        </ul>

        <CodeBlock code={lesson.codeSnippet} />

        <details className="group max-w-prose">
          <summary className="cursor-pointer py-2 font-semibold underline decoration-line decoration-2 underline-offset-4 hover:decoration-ink">
            Read the longer explanation
          </summary>
          <p className="pt-2 leading-relaxed text-soft">{getComprehensiveExplanation(lesson)}</p>
          <a href={lesson.docsLink} target="_blank" rel="noreferrer" className="mt-3 inline-block py-2 text-link underline underline-offset-4">
            See it on MDN (opens a new tab)
          </a>
        </details>
        <LessonNotes lessonId={lesson.id} />
      </div>
      <StepFooter>
        <span className="text-soft">Next: three examples</span>
        <button type="button" className="key w-full sm:w-auto" onClick={onNext}>
          Try the examples
        </button>
      </StepFooter>
    </>
  );
}
