interface StepFooterProps {
  children: React.ReactNode;
  tone?: "plain" | "right" | "wrong";
}

const TONES = {
  plain: "border-line bg-night",
  right: "border-mint bg-[#11302b]",
  wrong: "border-red bg-[#3b1a30]"
};

/** The action bar that stays at the bottom of every lesson step. */
export function StepFooter({ children, tone = "plain" }: StepFooterProps) {
  return (
    <div data-tone={tone} className={`step-footer sticky bottom-0 z-10 mt-auto border-t-2 ${TONES[tone]}`}>
      <div className="mx-auto flex w-full max-w-3xl flex-wrap items-center justify-between gap-4 px-4 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:px-6">
        {children}
      </div>
    </div>
  );
}
