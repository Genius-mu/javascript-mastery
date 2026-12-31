const COLORS = ["pink", "yellow", "mint", "sky", "orange", "violet"];

/** Little keycaps that fall once. Hidden for people who ask for less motion. */
export function Confetti({ count = 36 }: { count?: number }) {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-20 overflow-hidden motion-reduce:hidden">
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className="confetti"
          style={
            {
              left: `${(i * 61.8) % 100}%`,
              "--k": `var(--color-${COLORS[i % COLORS.length]})`,
              "--drift": `${((i * 37) % 160) - 80}px`,
              "--spin": `${((i * 97) % 720) - 360}deg`,
              animationDelay: `${(i * 53) % 500}ms`,
              animationDuration: `${1700 + ((i * 131) % 1200)}ms`
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
