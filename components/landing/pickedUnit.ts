import { useSyncExternalStore } from "react";

/** Which unit the lessons section shows. The header and footer can set it from any page. */
let picked = 0;
const listeners = new Set<() => void>();

export function showUnit(index: number): void {
  picked = index;
  for (const listener of listeners) listener();
}

/** Show a unit and go to it. */
export function pickUnit(index: number): void {
  showUnit(index);
  // A link to the address you are already on does not scroll, so do it here.
  document.getElementById("course")?.scrollIntoView();
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => void listeners.delete(listener);
};

export function usePickedUnit(): number {
  return useSyncExternalStore(
    subscribe,
    () => picked,
    () => 0
  );
}
