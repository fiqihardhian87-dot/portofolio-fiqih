"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { profile, waLink } from "@/data/profile";
import { useIntroDone } from "./Providers";
import Magnetic from "./Magnetic";
import SplitWords from "./SplitWords";
import RotatingText from "./RotatingText";
import SocialLinks from "./SocialLinks";
import { ArrowIcon, WhatsappIcon } from "./Icons";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  // Animasi masuk baru diputar setelah intro pembuka selesai.
  const ready = useIntroDone();
  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 18 },
    animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 },
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  // Parallax saat scroll: foto mengecil & memudar, teks besar bergeser.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const photoScale = useTransform(scrollYProgress, [0, 1], [1, 0.86]);
  const photoOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.15]);
  const photoY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const bigTextX = useTransform(scrollYProgress, [0, 1], [0, -160]);

  // Parallax mengikuti mouse (desktop saja).
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });
  const photoMX = useTransform(sx, (v) => v * 14);
  const photoMY = useTransform(sy, (v) => v * 10);
  const glowMX = useTransform(sx, (v) => v * -30);
  const glowMY = useTransform(sy, (v) => v * -24);

  useEffect(() => {
    if (reduce) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const onMove = (e: PointerEvent) => {
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [mx, my, reduce]);

  return (
    <section
      ref={ref}
      className="relative mx-auto flex min-h-[calc(100svh-3.5rem)] max-w-6xl flex-col justify-center overflow-hidden px-4 pb-16 pt-8 sm:px-6 md:pt-4"
    >
      {/* Teks raksasa di belakang (efek kedalaman) */}
      <motion.p
        aria-hidden
        style={{ x: reduce ? 0 : bigTextX }}
        className="text-outline pointer-events-none absolute left-0 top-[8%] select-none whitespace-nowrap font-sans text-[22vw] font-bold leading-none tracking-tighter md:top-[14%] md:text-[13vw]"
      >
        AUTOMATION
      </motion.p>

      <div className="relative grid items-center gap-10 md:grid-cols-[1.15fr_1fr] md:gap-8">
        {/* Teks */}
        <div className="order-2 text-center md:order-1 md:text-left">
          <motion.p
            {...fade(0.1)}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-muted backdrop-blur"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-neon shadow-[0_0_10px_rgb(255_122_47)]" />
            PGSD UPGRIS · AI Automation
          </motion.p>

          <h1 className="mt-5 text-[2.9rem] font-bold leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
            <SplitWords text={profile.name} delay={0.2} stagger={0.12} play={ready} />
          </h1>

          <motion.div
            {...fade(0.55)}
            className="mt-3 flex items-baseline justify-center gap-2 font-serif text-3xl italic sm:text-4xl md:justify-start lg:text-5xl"
          >
            <RotatingText words={profile.roles} className="pr-1" wordClassName="shimmer pr-1" />
          </motion.div>

          <motion.p
            {...fade(0.7)}
            className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-muted sm:text-lg md:mx-0"
          >
            {profile.shortBio}
          </motion.p>

          <motion.div {...fade(0.85)} className="mt-8 flex flex-col items-center gap-5 md:items-start">
            <div className="flex flex-col items-center gap-3 sm:flex-row">
              <Magnetic>
                <Link
                  href="/#proyek"
                  className="group inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-neon px-7 py-3.5 font-semibold text-bg shadow-[0_8px_30px_-6px_rgb(255_122_47/0.7)] transition-shadow hover:shadow-[0_12px_40px_-6px_rgb(255_122_47/0.9)]"
                >
                  Lihat Proyek
                  <ArrowIcon className="transition-transform group-hover:translate-x-1" />
                </Link>
              </Magnetic>
              {waLink && (
                <Magnetic>
                  <a
                    href={waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-line bg-surface/50 px-6 py-3.5 font-semibold text-ink backdrop-blur transition-colors hover:border-neon/60 hover:text-neon"
                  >
                    <WhatsappIcon width={20} height={20} /> Chat via WhatsApp
                  </a>
                </Magnetic>
              )}
            </div>
            <SocialLinks />
          </motion.div>
        </div>

        {/* Foto */}
        <motion.div
          style={reduce ? undefined : { scale: photoScale, opacity: photoOpacity, y: photoY }}
          className="relative order-1 mx-auto w-[68%] max-w-[360px] md:order-2 md:w-full md:max-w-[420px]"
        >
          <motion.div
            aria-hidden
            style={reduce ? undefined : { x: glowMX, y: glowMY }}
            className="absolute -inset-10 rounded-full bg-[radial-gradient(circle,rgb(255_110_40/0.55),rgb(255_60_80/0.2)_45%,transparent_70%)]"
          />
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.94 }}
            animate={ready ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 40, scale: 0.94 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            style={reduce ? undefined : { x: photoMX, y: photoMY }}
            className="relative"
          >
            {/* Foto tanpa background, memudar ke bawah supaya menyatu dengan latar */}
            <div className="photo-fade relative aspect-[3/4]">
              {/* Lingkaran cahaya di belakang kepala */}
              <div
                aria-hidden
                className="absolute left-1/2 top-[6%] aspect-square w-[78%] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgb(255_122_47/0.75),rgb(255_70_60/0.35)_45%,transparent_70%)]"
              />
              <Image
                src={profile.cutout}
                alt={`Foto ${profile.name}`}
                fill
                priority
                sizes="(min-width: 768px) 420px, 68vw"
                className="breathe object-contain object-bottom"
              />
            </div>

            <motion.div
              {...fade(1.1)}
              className="absolute -bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-line bg-surface/90 px-4 py-2 font-mono text-xs text-ink backdrop-blur md:-left-6 md:translate-x-0"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-neon opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-neon" />
              </span>
              Membangun bot & AI agent
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Indikator scroll */}
      <motion.a
        href="#tentang"
        {...fade(1.3)}
        aria-label="Scroll ke bawah"
        className="absolute bottom-4 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-muted md:flex"
      >
        scroll
        <span className="h-10 w-px overflow-hidden bg-line">
          <span className="scroll-dot block h-4 w-px bg-neon" />
        </span>
      </motion.a>
    </section>
  );
}
