import { Icon } from "@/components/ui/Icon";
import { TOTAL_LESSONS } from "@/lib/content";

const QUESTIONS = [
  {
    q: "Do I need to know any code first?",
    a: "No. Day 1 starts with a single line, and each lesson only uses what came before it."
  },
  {
    q: "How long does a lesson take?",
    a: "Plan for 10 to 15 minutes. Do one a day to keep your streak, or more when you have time."
  },
  {
    q: "What happens if I get something wrong?",
    a: "You see why, and the question goes to your practice page so you can fix it later. You never lose lives or get locked out."
  },
  {
    q: "What are gems for?",
    a: "Buying a streak freeze, which saves your streak on a day you miss. You earn gems from lessons, daily goals and unit chests."
  },
  {
    q: "Where is my progress saved?",
    a: "In this browser, on this device. Clearing your browser data removes it, and it does not follow you to another phone or laptop."
  },
  {
    q: "Is there a certificate?",
    a: `Yes. Finish all ${TOTAL_LESSONS} lessons and you can print it or save it as a PDF.`
  }
];

export function Faq() {
  return (
    <div className="border-t-2 border-line">
      {QUESTIONS.map((item) => (
        <details key={item.q} name="faq" className="faq group border-b-2 border-line">
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
            {item.q}
            <Icon name="next" className="size-5 rotate-90 text-soft transition-transform group-open:-rotate-90" />
          </summary>
          <p className="max-w-prose pb-6 leading-relaxed text-soft">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
