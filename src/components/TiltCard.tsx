"use client";

import Link from "next/link";
import { useRef, type ReactNode } from "react";

/**
 * Kartu yang miring 3D mengikuti kursor + kilau cahaya (desktop).
 * Di HP cukup terangkat sedikit saat disentuh.
 */
export default function TiltCard({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLAnchorElement>(null);

  const canTilt = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)")
      .matches;

  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || !canTilt()) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty("--ry", `${(px - 0.5) * 10}deg`);
    el.style.setProperty("--rx", `${(0.5 - py) * 10}deg`);
    el.style.setProperty("--mx", `${px * 100}%`);
    el.style.setProperty("--my", `${py * 100}%`);
    el.style.setProperty("--shine", "1");
    el.style.setProperty("--ty", "-6px");
  };

  const reset = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--shine", "0");
    el.style.setProperty("--ty", "0px");
  };

  return (
    <Link
      ref={ref}
      href={href}
      onPointerMove={onMove}
      onPointerLeave={reset}
      className={`tilt group relative flex h-full flex-col rounded-3xl border border-line bg-surface/80 p-6 hover:border-neon/50 hover:shadow-[0_20px_50px_-20px_rgb(255_122_47/0.5)] active:[--ty:-4px] ${className}`}
    >
      {children}
    </Link>
  );
}
