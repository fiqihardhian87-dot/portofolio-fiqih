"use client";

import { useEffect } from "react";

/**
 * Scroll halus ala website agensi (Lenis) — hanya di desktop dengan mouse.
 * Di HP tetap scroll bawaan supaya terasa natural dan ringan.
 */
export default function SmoothScroll() {
  useEffect(() => {
    const mq = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
    );
    if (!mq.matches) return;

    let raf = 0;
    let destroyed = false;
    let lenis: import("lenis").default | null = null;

    import("lenis").then(({ default: Lenis }) => {
      if (destroyed) return;
      lenis = new Lenis({ duration: 1.1, anchors: { offset: -72 }, smoothWheel: true });
      const loop = (t: number) => {
        lenis?.raf(t);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    });

    return () => {
      destroyed = true;
      cancelAnimationFrame(raf);
      lenis?.destroy();
    };
  }, []);

  return null;
}
