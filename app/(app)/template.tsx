/** Fades each page in when you move between Learn, Practice and Profile. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-in">{children}</div>;
}
