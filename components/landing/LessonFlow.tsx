import { Icon, type IconName } from "@/components/ui/Icon";
import { InView } from "@/components/ui/InView";

const STEPS: { icon: IconName; color: string; title: string; detail: string }[] = [
  { icon: "bulb", color: "coral", title: "Read the idea", detail: "One small topic, explained in a minute or two." },
  { icon: "play", color: "yellow", title: "Run three examples", detail: "Real code you can change and run again." },
  { icon: "check", color: "mint", title: "Answer three questions", detail: "Each answer tells you why it is right." },
  { icon: "bolt", color: "sky", title: "Write the code", detail: "Your code is checked goal by goal." },
  {
    icon: "star",
    color: "orange",
    title: "Collect your reward",
    detail: "Stars, XP and gems, then the next key unlocks."
  }
];

/** The shape of every lesson, drawn as a flow chart. */
export function LessonFlow() {
  return (
    <InView>
      <ol className="grid gap-0 lg:grid-cols-5">
        {STEPS.map((step, index) => (
          <li
            key={step.title}
            style={{ "--i": index } as React.CSSProperties}
            className="relative flex gap-5 pb-10 last:pb-0 lg:flex-col lg:items-center lg:gap-6 lg:px-3 lg:pb-0 lg:text-center"
          >
            {index < STEPS.length - 1 && (
              <span
                aria-hidden="true"
                className="flow-line absolute top-8 bottom-0 left-[1.8rem] w-1.5 bg-raised lg:top-[2.3rem] lg:right-[-50%] lg:bottom-auto lg:left-1/2 lg:h-1.5 lg:w-auto"
              />
            )}
            <span
              className="keycap step-key relative shrink-0 [--size:4rem] lg:[--size:5rem]"
              style={{ "--k": `var(--color-${step.color})` } as React.CSSProperties}
            >
              <Icon name={step.icon} className="size-7 lg:size-9" />
            </span>
            <div>
              <h3 className="text-lg font-bold">{step.title}</h3>
              <p className="mt-1 leading-relaxed text-soft">{step.detail}</p>
            </div>
          </li>
        ))}
      </ol>
    </InView>
  );
}
