import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";
import FlowDiagram from "@/components/FlowDiagram";
import TelegramMock from "@/components/TelegramMock";
import { AlertIcon, BackIcon, DownloadIcon } from "@/components/Icons";
import { profile, project } from "@/data/profile";

export const metadata: Metadata = {
  title: project.title,
  description: project.summary,
  alternates: { canonical: `/proyek/${project.slug}` },
  openGraph: {
    title: `${project.title} — ${profile.name}`,
    description: project.summary,
    url: `/proyek/${project.slug}`,
    images: [{ url: profile.ogImage, width: 1200, height: 630, alt: `${profile.name} — AI Automation & n8n Builder` }],
  },
};

// Dicek saat build: kalau public/demo-presensi.mp4 ada, video ditampilkan.
const hasDemo = fs.existsSync(path.join(process.cwd(), "public", project.demoVideo));

const code = "rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[0.85em] text-neon";

const setupSteps: React.ReactNode[] = [
  <>Siapkan n8n (self-host atau n8n cloud).</>,
  <>
    Buat bot Telegram lewat <b>@BotFather</b>, simpan token sebagai credential Telegram di n8n.
  </>,
  <>
    Import <code className={code}>presensi-spada.json</code> (menu ⋯ → Import from file).
  </>,
  <>Pilih credential Telegram di 4 node Telegram.</>,
  <>
    Isi node <b>Config</b>: username &amp; password SIMEKAR, chat ID (cek lewat <b>@userinfobot</b>).
  </>,
  <>
    Isi jadwal di node <b>Ada kuliah sekarang?</b> — <code className={code}>cmid</code> diambil dari
    URL halaman PRESENSI MAHASISWA (
    <code className={`${code} break-all`}>.../mod/attendance/view.php?id=XXXXXX</code>), hari (1 =
    Senin ... 6 = Sabtu), dan jam mulai dari SIA.
  </>,
  <>Buka chat dengan bot kamu dan tap Start.</>,
  <>Tes dengan Execute, lalu Publish.</>,
];

export default function PresensiSpadaPage() {
  return (
    <article className="mx-auto max-w-4xl px-4 pt-8 sm:px-6 sm:pt-12">
      <Link
        href="/#proyek"
        className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-neon"
      >
        <BackIcon width={18} height={18} /> Kembali ke proyek
      </Link>

      {/* Judul & ringkasan */}
      <header className="mt-6">
        <span className="rounded-full bg-neon/10 px-3 py-1 font-mono text-xs text-neon">
          {project.subtitle}
        </span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">{project.title}</h1>
        <p className="mt-4 text-base leading-relaxed text-ink/90 sm:text-lg">{project.summary}</p>
        <a
          href={project.workflowFile}
          download="presensi-spada.json"
          className="mt-6 inline-flex items-center gap-2 rounded-full border border-neon/50 px-5 py-2.5 text-sm font-semibold text-neon transition-colors hover:bg-neon/10"
        >
          <DownloadIcon width={18} height={18} /> Download workflow
        </a>
      </header>

      {/* Masalah */}
      <Reveal className="mt-12 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-line bg-surface/70 p-5">
          <p className="font-mono text-xs uppercase tracking-wider text-muted">Masalah</p>
          <p className="mt-2">{project.problem}</p>
        </div>
        <div className="rounded-2xl border border-neon/30 bg-neon/5 p-5">
          <p className="font-mono text-xs uppercase tracking-wider text-neon">Hasil</p>
          <p className="mt-2">{project.result}</p>
        </div>
      </Reveal>

      {/* Demo */}
      <section className="pt-20">
        <Reveal>
          <SectionTitle tag="demo" title={hasDemo ? "Video demo" : "Seperti ini di Telegram"} />
          {hasDemo ? (
            <video
              src={project.demoVideo}
              controls
              playsInline
              preload="metadata"
              className="mx-auto max-h-[80vh] w-full max-w-sm rounded-3xl border border-line bg-black"
            >
              Browser kamu belum mendukung video.
            </video>
          ) : (
            <TelegramMock />
          )}
        </Reveal>
      </section>

      {/* Cara kerja */}
      <section className="pt-20">
        <Reveal>
          <SectionTitle tag="cara kerja" title="Alurnya" />
        </Reveal>
        <FlowDiagram />
        <Reveal className="mt-6 rounded-2xl border border-line bg-surface/50 p-5">
          <ol className="list-decimal space-y-2 pl-5 text-sm leading-relaxed text-ink/90">
            {project.howItWorks.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </Reveal>
      </section>

      {/* Tech stack */}
      <section className="pt-20">
        <Reveal>
          <SectionTitle tag="tech" title="Tech stack" />
          <ul className="flex flex-wrap gap-2.5">
            {project.tech.map((t) => (
              <li key={t} className="rounded-full border border-cyan/30 bg-cyan/5 px-4 py-2 font-mono text-sm">
                {t}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* Download */}
      <section className="pt-20">
        <Reveal className="rounded-3xl border border-neon/40 bg-gradient-to-br from-neon/10 via-surface to-cyan/10 p-6 text-center sm:p-10">
          <h2 className="text-2xl font-bold sm:text-3xl">Mau pakai sendiri?</h2>
          <p className="mx-auto mt-2 max-w-md text-muted">
            Workflow siap di-import ke n8n. Baca peringatan dan langkah setup di bawah dulu, ya.
          </p>
          <a
            href={project.workflowFile}
            download="presensi-spada.json"
            className="mt-6 inline-flex w-full items-center justify-center gap-2.5 rounded-2xl bg-neon px-5 py-4 text-base font-bold whitespace-nowrap sm:text-lg text-bg shadow-[0_0_30px_rgb(255_122_47/0.4)] transition-shadow hover:shadow-[0_0_44px_rgb(255_122_47/0.6)] sm:w-auto sm:px-10"
          >
            <DownloadIcon width={24} height={24} /> Download Workflow (JSON)
          </a>
        </Reveal>
      </section>

      {/* Peringatan */}
      <section className="pt-12">
        <Reveal>
          <div role="note" className="rounded-2xl border-2 border-amber-400/60 bg-amber-400/10 p-5 sm:p-6">
            <p className="flex items-center gap-2 font-bold text-amber-300">
              <AlertIcon width={22} height={22} /> Baca dulu sebelum pakai
            </p>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-amber-50/90 sm:text-base">
              <li>
                • Khusus <b>SPADA FIP Universitas PGRI Semarang</b>.
              </li>
              <li>
                • Presensi <b>hanya dikirim setelah kamu tap ✅ Hadir</b> — bukan absen otomatis total.
              </li>
              <li>
                • Pakai <b>akun dan n8n milikmu sendiri</b>.
              </li>
              <li>
                • <b>Jangan bagikan password</b> ke siapa pun.
              </li>
            </ul>
          </div>
        </Reveal>
      </section>

      {/* Setup */}
      <section className="pt-20">
        <Reveal>
          <SectionTitle tag="setup" title="Langkah setup" />
        </Reveal>
        <ol className="space-y-3">
          {setupSteps.map((s, i) => (
            <Reveal as="li" key={i} delay={i * 0.04} className="flex gap-4 rounded-2xl border border-line bg-surface/70 p-4">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-neon/15 font-mono text-sm font-bold text-neon">
                {i + 1}
              </span>
              <p className="min-w-0 pt-1 text-sm leading-relaxed sm:text-base">{s}</p>
            </Reveal>
          ))}
        </ol>
      </section>
    </article>
  );
}
