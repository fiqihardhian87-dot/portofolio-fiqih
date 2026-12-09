"use client";

import { AnimatePresence, animate, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const KEY = "intro-seen";

/**
 * Intro pembuka singkat: hitungan 0→100 lalu tirai terangkat.
 * Hanya sekali per sesi, dan dilewati kalau pengguna memilih kurangi gerakan.
 * Kalau JavaScript gagal, CSS menyembunyikannya otomatis setelah beberapa detik.
 */
export default function Intro({ onDone }: { onDone: () => void }) {
  const [show, setShow] = useState(true);
  const countRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const doneRef = useRef(onDone);
  doneRef.current = onDone;

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(KEY) === "1";
    } catch {}
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (seen || reduce) {
      setShow(false);
      doneRef.current();
      return;
    }
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {}
    document.documentElement.style.overflow = "hidden";

    const controls = animate(0, 100, {
      duration: 1.1,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => {
        if (countRef.current) countRef.current.textContent = String(Math.round(v)).padStart(3, "0");
        if (barRef.current) barRef.current.style.transform = `scaleX(${v / 100})`;
      },
      onComplete: () => {
        setTimeout(() => {
          setShow(false);
          document.documentElement.style.overflow = "";
          doneRef.current();
        }, 150);
      },
    });
    return () => {
      controls.stop();
      document.documentElement.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="intro"
          aria-hidden
          className="intro fixed inset-0 z-[200] flex flex-col items-center justify-center bg-bg"
          exit={{ y: "-100%", borderBottomLeftRadius: "50% 12%", borderBottomRightRadius: "50% 12%" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(500px_300px_at_50%_60%,rgb(255_110_40/0.25),transparent_70%)]"
          />
          <p className="relative font-mono text-lg font-semibold text-ink sm:text-xl">
            <span className="text-neon">~/</span>fiqih<span className="caret" />
          </p>
          <p className="relative mt-3 font-serif text-2xl italic text-muted sm:text-3xl">
            membangun otomasi…
          </p>
          <div className="absolute bottom-10 left-1/2 w-[min(320px,70vw)] -translate-x-1/2">
            <div className="flex items-end justify-between font-mono text-xs text-muted">
              <span>loading</span>
              <span ref={countRef} className="text-fire text-4xl font-bold tabular-nums">
                000
              </span>
            </div>
            <span className="mt-2 block h-px w-full bg-line">
              <span ref={barRef} className="block h-px w-full origin-left scale-x-0 bg-neon" />
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
