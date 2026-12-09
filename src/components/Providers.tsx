"use client";

import { MotionConfig } from "framer-motion";
import { createContext, useContext, useState, type ReactNode } from "react";
import Intro from "./Intro";
import SmoothScroll from "./SmoothScroll";

const IntroCtx = createContext(true);

/** true setelah intro pembuka selesai (atau dilewati). */
export const useIntroDone = () => useContext(IntroCtx);

/** reducedMotion="user" → Framer Motion ikut setelan prefers-reduced-motion. */
export default function Providers({ children }: { children: ReactNode }) {
  const [introDone, setIntroDone] = useState(false);
  return (
    <MotionConfig reducedMotion="user">
      <IntroCtx.Provider value={introDone}>
        <Intro onDone={() => setIntroDone(true)} />
        <SmoothScroll />
        {children}
      </IntroCtx.Provider>
    </MotionConfig>
  );
}
