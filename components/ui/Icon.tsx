const PATHS = {
  back: <path d="M15 5l-7 7 7 7" />,
  next: <path d="M9 5l7 7-7 7" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  menu: <path d="M4 7.5h16M4 12h16M4 16.5h16" />,
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  play: <path d="M8 5.5v13l10.5-6.5z" fill="currentColor" />,
  reset: <path d="M4 5v5h5M4.6 10A8 8 0 1 1 4 13" />,
  copy: (
    <>
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M15 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h3" />
    </>
  ),
  eye: (
    <>
      <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" />
      <circle cx="12" cy="12" r="2.8" />
    </>
  ),
  bulb: (
    <path d="M9.5 18.5h5M10.5 21.5h3M8.5 15.5c-1.7-1.2-2.8-3-2.8-5.2a6.3 6.3 0 0 1 12.6 0c0 2.2-1.1 4-2.8 5.2z" />
  ),
  lock: (
    <>
      <rect x="5" y="11" width="14" height="9.5" rx="2" fill="currentColor" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </>
  ),
  flame: (
    <path
      d="M12 2.5c.6 3.6 5.8 5.7 5.8 11.2A5.8 5.8 0 0 1 12 20.500a5.800 5.800 0 0 1-5.800-5.800c0-2.400 1.200-3.900 2.300-5.200.5 1.300 1.100 1.900 1.900 2.300C10.200 8.500 10.500 5 12 2.500z"
      fill="currentColor"
    />
  ),
  gem: <path d="M7 4h10l4.500 5.500L12 20.500 2.500 9.500z" fill="currentColor" />,
  star: (
    <path
      d="M12 2.800l2.800 5.900 6.400.8-4.700 4.500 1.200 6.400L12 17.300l-5.700 3.100 1.200-6.400L2.800 9.500l6.400-.8z"
      fill="currentColor"
    />
  ),
  snow: <path d="M12 3v18M4.200 7.500l15.600 9M19.800 7.500l-15.600 9M9.500 4.500L12 7l2.500-2.500M9.500 19.500L12 17l2.500 2.500" />,
  bolt: <path d="M13.500 2.500L5 13.500h6l-1 8 8.500-11h-6z" fill="currentColor" />,
  path: (
    <>
      <rect x="3" y="4" width="6" height="6" rx="1.500" />
      <rect x="15" y="14" width="6" height="6" rx="1.500" />
      <path d="M9 7h5a4 4 0 0 1 4 4v3" />
    </>
  ),
  practice: <path d="M4 9v6M7 6.500v11M17 6.500v11M20 9v6M7 12h10" />,
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4.500 20.500a7.500 7.500 0 0 1 15 0" />
    </>
  ),
  sound: <path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4.500 4.500 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11" />,
  mute: <path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM16 9.500l5 5M21 9.500l-5 5" />,
  chest: (
    <>
      <path d="M4 11V9a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v2M3.500 11h17v8.500h-17z" />
      <path d="M10.500 10h3v4h-3z" fill="currentColor" />
    </>
  )
};

export type IconName = keyof typeof PATHS;

export function Icon({ name, className = "size-5" }: { name: IconName; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`shrink-0 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.200"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {PATHS[name]}
    </svg>
  );
}
