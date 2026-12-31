import type { Metadata } from "next";
import { StartForm } from "@/components/start/StartForm";
import { Logo } from "@/components/ui/Logo";

export const metadata: Metadata = { title: "Set up" };

export default function StartPage() {
  return (
    <main className="min-h-dvh bg-night px-4 py-6 text-ink sm:py-10">
      <div className="mx-auto grid max-w-2xl gap-12">
        <Logo />
        <StartForm />
      </div>
    </main>
  );
}
