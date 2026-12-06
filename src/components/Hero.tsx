"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { profile } from "@/data/profile";
import Typewriter from "./Typewriter";
import RotatingText from "./RotatingText";
import SocialLinks from "./SocialLinks";
import { ArrowIcon } from "./Icons";

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
});

export default function Hero() {
  return (
    <section className="mx-auto flex max-w-5xl flex-col items-center px-4 pb-16 pt-12 text-center sm:px-6 sm:pt-20 md:flex-row md:items-center md:gap-12 md:text-left">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative shrink-0"
      >
        <div className="avatar-glow relative h-40 w-40 overflow-hidden rounded-full sm:h-48 sm:w-48 md:h-60 md:w-60">
          <Image
            src={profile.photo}
            alt={`Foto ${profile.name}`}
            fill
            priority
            sizes="(min-width: 768px) 240px, (min-width: 640px) 192px, 160px"
            className="object-cover"
            style={{ objectPosition: "50% 22%" }}
          />
        </div>
        <span className="absolute bottom-2 right-2 flex items-center gap-1.5 rounded-full border border-line bg-surface px-2.5 py-1 font-mono text-[11px] text-neon sm:bottom-3 sm:right-3">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-neon opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-neon" />
          </span>
          online
        </span>
      </motion.div>

      <div className="mt-8 md:mt-0">
        <motion.p {...fade(0.1)} className="font-mono text-xs uppercase tracking-[0.25em] text-muted">
          Halo, saya
        </motion.p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
          <Typewriter text={profile.name} />
        </h1>
        <motion.p
          {...fade(0.3)}
          className="mt-3 flex items-center justify-center gap-2 font-mono text-lg text-ink sm:text-xl md:justify-start"
        >
          <span className="text-muted" aria-hidden>&gt;</span>
          <RotatingText words={profile.roles} className="text-neon" />
        </motion.p>
        <motion.p {...fade(0.45)} className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg md:mx-0">
          {profile.shortBio}
        </motion.p>

        <motion.div
          {...fade(0.6)}
          className="mt-8 flex flex-col items-center gap-5 sm:flex-row md:items-center"
        >
          <Link
            href="/#proyek"
            className="group inline-flex items-center gap-2 rounded-full bg-neon px-6 py-3 font-semibold text-bg shadow-[0_0_24px_rgb(57_255_159/0.35)] transition-shadow hover:shadow-[0_0_36px_rgb(57_255_159/0.55)]"
          >
            Lihat Proyek
            <ArrowIcon className="transition-transform group-hover:translate-x-1" />
          </Link>
          <SocialLinks />
        </motion.div>
      </div>
    </section>
  );
}
