"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

/** Mengetik teks sekali, huruf demi huruf. */
export default function Typewriter({
  text,
  speed = 85,
  startDelay = 300,
  className,
}: {
  text: string;
  speed?: number;
  startDelay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (reduce) {
      setCount(text.length);
      return;
    }
    let i = 0;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      i += 1;
      setCount(i);
      if (i < text.length) timer = setTimeout(tick, speed);
    };
    timer = setTimeout(tick, startDelay);
    return () => clearTimeout(timer);
  }, [text, speed, startDelay, reduce]);

  return (
    <span className={className}>
      {/* teks lengkap untuk screen reader & SEO */}
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {text.slice(0, count)}
        <span className="caret" />
      </span>
    </span>
  );
}
