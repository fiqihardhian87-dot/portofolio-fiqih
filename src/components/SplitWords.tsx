"use client";

import { motion } from "framer-motion";

/** Teks yang muncul per kata, naik dari bawah seperti tirai dibuka. */
export default function SplitWords({
  text,
  delay = 0,
  stagger = 0.08,
  className = "",
  wordClassName = "",
  play = true,
}: {
  text: string;
  delay?: number;
  stagger?: number;
  className?: string;
  wordClassName?: string;
  play?: boolean;
}) {
  const words = text.split(" ");
  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {words.map((w, i) => (
          <span key={i}>
            <span className="inline-block overflow-hidden pb-[0.08em] align-bottom">
              <motion.span
                className={`inline-block ${wordClassName}`}
                initial={{ y: "110%" }}
                animate={{ y: play ? "0%" : "110%" }}
                transition={{ duration: 0.8, delay: delay + i * stagger, ease: [0.22, 1, 0.36, 1] }}
              >
                {w}
              </motion.span>
            </span>
            {i < words.length - 1 ? " " : ""}
          </span>
        ))}
      </span>
    </span>
  );
}
