"use client";

import { useEffect, useRef } from "react";

interface InViewProps {
  children: React.ReactNode;
  className?: string;
  /** How much of the block must be on screen before it plays, from 0 to 1. */
  amount?: number;
}

/**
 * Plays CSS animations the first time a block scrolls into view.
 * Content is visible by default. It is only held back ("waiting") when it is
 * still below the screen, so nothing stays hidden if scripts fail.
 */
export function InView({ children, className, amount = 0.25 }: InViewProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (element.getBoundingClientRect().top < window.innerHeight) return;

    element.dataset.view = "waiting";
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Jumping past a block with a link must not leave it hidden.
        if (!entry.isIntersecting && entry.boundingClientRect.top > 0) return;
        element.dataset.view = "seen";
        observer.disconnect();
      },
      { threshold: amount }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [amount]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
