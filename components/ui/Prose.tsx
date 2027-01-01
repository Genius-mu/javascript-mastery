export function Prose({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <article className="mx-auto max-w-2xl px-4 py-16 text-lg leading-relaxed sm:px-6 [&_a]:text-link [&_a]:underline [&_a]:underline-offset-4 [&_h2]:mt-10 [&_h2]:mb-2 [&_h2]:text-xl [&_h2]:font-bold">
      <h1 className="mb-8 text-4xl font-extrabold tracking-tight">{title}</h1>
      {children}
    </article>
  );
}
