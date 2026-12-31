"use client";

import { useState } from "react";
import { game, useGame, useHydrated } from "@/lib/game/store";

/** Private notes for one lesson, saved when the learner leaves the box. */
export function LessonNotes({ lessonId }: { lessonId: number }) {
  const saved = useGame().notes[lessonId] ?? "";
  const hydrated = useHydrated();
  const [draft, setDraft] = useState<string | null>(null);
  const [justSaved, setJustSaved] = useState(false);

  return (
    <details className="max-w-prose" open={hydrated && saved ? true : undefined}>
      <summary className="cursor-pointer py-2 font-semibold underline decoration-line decoration-2 underline-offset-4 hover:decoration-ink">
        Your notes
      </summary>
      <textarea
        aria-label="Your notes for this lesson"
        value={draft ?? saved}
        rows={4}
        placeholder="Write it in your own words"
        className="mt-2 w-full rounded-xl border-2 border-line bg-panel p-4 leading-relaxed placeholder:text-soft"
        onChange={(event) => {
          setDraft(event.target.value);
          setJustSaved(false);
        }}
        onBlur={() => {
          if (draft === null || draft === saved) return;
          game.saveNote(lessonId, draft);
          setJustSaved(true);
        }}
      />
      <p role="status" className="min-h-6 text-sm text-soft">
        {justSaved && "Saved in this browser"}
      </p>
    </details>
  );
}
