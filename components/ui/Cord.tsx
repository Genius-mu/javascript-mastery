export type CordTurn = "right" | "left" | "down-right" | "down-left" | "down" | "none";

/** Each shape is stretched to fit, while the cord itself keeps its thickness. */
const SHAPES = {
  across: { viewBox: "0 0 100 10", path: "M0 0 Q50 20 100 0" },
  loop: { viewBox: "0 0 100 100", path: "M0 0 C133 0 133 100 0 100" },
  drop: { viewBox: "0 0 10 100", path: "M5 0 C13 30 -3 70 5 100" }
};

/** A length of cord from the hole in one key to the hole in the next. It is drawn over both keys. */
export function Cord({ turn, className = "" }: { turn: CordTurn; className?: string }) {
  if (turn === "none") return null;
  const shape = turn === "down" ? SHAPES.drop : turn.startsWith("down") ? SHAPES.loop : SHAPES.across;
  return (
    <svg
      viewBox={shape.viewBox}
      preserveAspectRatio="none"
      data-turn={turn}
      className={`cord ${className}`}
      fill="none"
      aria-hidden="true"
    >
      {/* Edge, body and shine, which together read as a round cord. */}
      <path d={shape.path} className="cord-edge" />
      <path d={shape.path} className="cord-body" />
      <path d={shape.path} className="cord-shine" />
    </svg>
  );
}

/**
 * The hole a cord goes into. The dark base sits under the cord and the shade
 * sits over its tip, so the cord looks like it carries on inside the key.
 */
export function Eyelet({ side, className = "" }: { side: "left" | "right" | "top" | "bottom"; className?: string }) {
  return (
    <>
      <span aria-hidden="true" data-side={side} className={`eyelet ${className}`} />
      <span aria-hidden="true" data-side={side} className={`eyelet eyelet-shade ${className}`} />
    </>
  );
}
