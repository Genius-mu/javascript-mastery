"use client";

import { useEffect, useRef } from "react";

interface FloatingBarProps extends React.ComponentProps<"header"> {
  children: React.ReactNode;
}

/** The shared header. Open and wide at the top of a page, then it draws in and lifts once you scroll. */
export function FloatingBar({ children, className = "", ...props }: FloatingBarProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const update = () => {
      if (ref.current) ref.current.dataset.scrolled = String(window.scrollY > 24);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header ref={ref} className={`floating-bar ${className}`} {...props}>
      {children}
    </header>
  );
}
