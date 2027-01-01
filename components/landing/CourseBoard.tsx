import Link from "next/link";
import { InView } from "@/components/ui/InView";
import { UNITS, getLesson } from "@/lib/content";
import { SHORT_TITLES, unitColor } from "@/lib/content/look";

/** Every lesson in the course, laid out as six rows of a keyboard. */
export function CourseBoard() {
  return (
    <div className="grid gap-9">
      {UNITS.map((unit) => (
        <section
          key={unit.id}
          aria-labelledby={`board-${unit.id}`}
          className="grid gap-4 md:grid-cols-[13rem_1fr] md:gap-8"
          style={{ "--k": unitColor(unit.number) } as React.CSSProperties}
        >
          <div>
            <h3 id={`board-${unit.id}`} className="text-lg font-bold">
              {unit.title}
            </h3>
            <p className="text-soft">{unit.lessonIds.length} lessons</p>
          </div>
          <InView>
            <ul className="flex flex-wrap gap-x-3 gap-y-5">
              {unit.lessonIds.map((id, index) => (
                <li key={id} className="board-key" style={{ "--i": index } as React.CSSProperties}>
                  <Link
                    href={`/learn/day/${id}`}
                    data-long={getLesson(id)!.keycap.length > 4 || undefined}
                    title={SHORT_TITLES[id]}
                    aria-label={`Day ${id}: ${getLesson(id)?.title}`}
                    className="keycap [--k:inherit] [--size:3.75rem] transition-transform duration-150 hover:-translate-y-1 active:translate-y-1 sm:[--size:4.25rem]"
                  >
                    {getLesson(id)?.keycap}
                  </Link>
                </li>
              ))}
            </ul>
          </InView>
        </section>
      ))}
    </div>
  );
}
