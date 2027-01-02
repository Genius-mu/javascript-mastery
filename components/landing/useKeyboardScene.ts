"use client";

import { useEffect, useRef } from "react";
import type { Floater, KeyboardScene, SceneKey, SceneState } from "@/lib/three/keyboard";

interface KeyboardSceneOptions {
  /** Rows for wide screens and for phones. */
  wide: SceneKey[][];
  narrow: SceneKey[][];
  floaters: Floater[];
  state: SceneState;
}

const WIDE = "(min-width: 48rem)";

/** People on data saver keep the flat board, which needs no extra download. */
function savesData(): boolean {
  return Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData);
}

function whenIdle(run: () => void): () => void {
  if (!("requestIdleCallback" in window)) {
    const timer = setTimeout(run, 300);
    return () => clearTimeout(timer);
  }
  const handle = requestIdleCallback(run, { timeout: 1500 });
  return () => cancelIdleCallback(handle);
}

/**
 * Swaps the flat keyboard for a 3D one once the page is idle. The same buttons stay in
 * place on top of it, so if 3D cannot run, nothing is lost.
 */
export function useKeyboardScene({ wide, narrow, floaters, state }: KeyboardSceneOptions) {
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<KeyboardScene | null>(null);
  const latest = useRef(state);

  useEffect(() => {
    latest.current = state;
    scene.current?.update(state);
  }, [state]);

  useEffect(() => {
    const box = stage.current;
    const surface = canvas.current;
    if (!box || !surface) return;
    if (savesData()) {
      box.dataset.scene = "flat";
      return;
    }
    const media = window.matchMedia(WIDE);
    let run = 0;

    const clear = () => {
      scene.current?.dispose();
      scene.current = null;
    };
    const build = async () => {
      const mine = ++run;
      clear();
      try {
        const { createKeyboard } = await import("@/lib/three/keyboard");
        if (mine !== run) return;
        const next = await createKeyboard({
          canvas: surface,
          stage: box,
          rows: media.matches ? wide : narrow,
          floaters: window.matchMedia("(min-width: 64rem)").matches ? floaters : [],
          elementFor: (id) =>
            box.querySelector<HTMLElement>(id === "space" ? ".space-slot > *" : `[data-lesson="${id}"]`),
          state: latest.current,
          still: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        });
        if (mine !== run) return next.dispose();
        scene.current = next;
        next.update(latest.current);
        box.dataset.scene = surface.dataset.scene = "ready";
      } catch {
        // No WebGL here. The flat board is already on the page and works.
        if (mine === run) box.dataset.scene = "flat";
      }
    };

    const cancel = whenIdle(() => void build());
    media.addEventListener("change", build);
    return () => {
      run++;
      cancel();
      media.removeEventListener("change", build);
      clear();
      delete box.dataset.scene;
      delete surface.dataset.scene;
    };
  }, [wide, narrow, floaters]);

  return { stage, canvas };
}
