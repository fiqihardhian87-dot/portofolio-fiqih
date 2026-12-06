"use client";

import { motion } from "framer-motion";

/** Ilustrasi percakapan bot (dipakai kalau video demo belum ada). */
export default function TelegramMock() {
  const bubble = (delay: number) => ({
    initial: { opacity: 0, y: 12, scale: 0.97 },
    whileInView: { opacity: 1, y: 0, scale: 1 },
    viewport: { once: true },
    transition: { duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <figure className="mx-auto w-full max-w-sm overflow-hidden rounded-3xl border border-line bg-[#0e1621] shadow-2xl">
      <div className="flex items-center gap-3 border-b border-white/5 bg-[#17212b] px-4 py-3">
        <span className="grid h-9 w-9 place-items-center rounded-full bg-neon/20 font-mono text-sm text-neon">
          🤖
        </span>
        <div>
          <p className="text-sm font-semibold">Bot Presensi</p>
          <p className="text-xs text-cyan">bot</p>
        </div>
      </div>

      <div className="space-y-3 px-3 py-5 text-sm">
        <motion.div {...bubble(0.1)} className="max-w-[85%] rounded-2xl rounded-bl-md bg-[#182533] px-3.5 py-2.5">
          <p>📢 Presensi mata kuliah yang sedang berlangsung sudah dibuka.</p>
          <p className="mt-1 text-muted">Tap tombol di bawah kalau kamu hadir.</p>
        </motion.div>
        <motion.div {...bubble(0.4)} className="max-w-[85%]">
          <span className="block rounded-xl bg-[#2b5278]/60 py-2 text-center font-semibold">
            ✅ Hadir
          </span>
        </motion.div>
        <motion.div {...bubble(0.8)} className="ml-auto w-fit rounded-2xl rounded-br-md bg-[#2b5278] px-3.5 py-2">
          ✅ Hadir
        </motion.div>
        <motion.div {...bubble(1.2)} className="max-w-[85%] rounded-2xl rounded-bl-md bg-[#182533] px-3.5 py-2.5">
          <p>
            ✔️ Presensi berhasil — status: <b className="text-neon">Present</b>
          </p>
        </motion.div>
      </div>
      <figcaption className="border-t border-white/5 px-4 py-2.5 text-center text-xs text-muted">
        Ilustrasi alur percakapan bot
      </figcaption>
    </figure>
  );
}
