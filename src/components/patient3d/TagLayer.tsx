"use client";

import { createContext, useContext, useRef, type ComponentProps, type ReactNode, type RefObject } from "react";
import { Html } from "@react-three/drei";

/**
 * Labels in a 3D view are HTML placed over the canvas. By default drei puts them
 * inside the canvas's own wrapper, which React also owns, and unmounting the view
 * in a production build can then fail ("removeChild"). Here they go into a layer
 * of our own beside the canvas instead.
 */
const TagPortal = createContext<RefObject<HTMLDivElement | null> | null>(null);

export function TagStage({ children }: { children: ReactNode }) {
  const layer = useRef<HTMLDivElement>(null);
  return (
    <div style={{ position: "relative", width: "100%", height: "100%" }}>
      <TagPortal.Provider value={layer}>{children}</TagPortal.Provider>
      <div ref={layer} style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" }} />
    </div>
  );
}

export function Tag3D(props: ComponentProps<typeof Html>) {
  const layer = useContext(TagPortal);
  return <Html {...props} portal={(layer ?? undefined) as RefObject<HTMLElement> | undefined} />;
}
