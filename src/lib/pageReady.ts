import { useSyncExternalStore } from "react";

/**
 * False while the transition curtain hides the page. Entrances wait for it, so they play
 * when the visitor can see them. Always true on a normal page load.
 */
let ready = true;
const listeners = new Set<() => void>();

export function setPageReady(value: boolean) {
  ready = value;
  listeners.forEach((notify) => notify());
}

export function usePageReady() {
  return useSyncExternalStore(
    (notify) => {
      listeners.add(notify);
      return () => listeners.delete(notify);
    },
    () => ready,
    () => true
  );
}
