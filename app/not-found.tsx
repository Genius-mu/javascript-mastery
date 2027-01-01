import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-content-center justify-items-center gap-6 bg-page px-4 text-center text-ink">
      <span data-tone="brand" className="keycap [--size:7rem] text-base!">
        undefined
      </span>
      <div>
        <h1 className="step-title">This page is undefined</h1>
        <p className="mt-3 text-soft">The link may be old, or the address may have a typo.</p>
      </div>
      <Link href="/learn" className="key">
        Go to your path
      </Link>
    </main>
  );
}
