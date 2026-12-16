"use client";

import { useSyncExternalStore } from "react";

const webglOk = () => {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
};
const noop = () => () => {};
/** True when the browser can draw WebGL. False during server rendering. */
export const useWebgl = () => useSyncExternalStore(noop, webglOk, () => false);

const reducedQuery = "(prefers-reduced-motion: reduce)";
const subscribeReduced = (cb: () => void) => {
  const m = window.matchMedia(reducedQuery);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};
/** True when the reader prefers reduced motion (assumed true on the server). */
export const useReduced = () =>
  useSyncExternalStore(subscribeReduced, () => window.matchMedia(reducedQuery).matches, () => true);
