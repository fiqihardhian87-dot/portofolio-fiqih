import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";
import FlowDiagram, { type FlowStep } from "@/components/FlowDiagram";
import {
  BackIcon,
  BellIcon,
  BookIcon,
  BrainIcon,
  CalendarIcon,
  ChatIcon,
  CheckIcon,
  ShieldIcon,
} from "@/components/Icons";
import { clinicProject as p, profile } from "@/data/profile";

export const metadata: Metadata = {
  title: p.title,
  description: p.summary,
  alternates: { canonical: `/proyek/${p.slug}` },
  openGraph: {
    title: `${p.title} — ${profile.name}`,
    description: p.summary,
    url: `/proyek/${p.slug}`,
    images: [{ url: profile.ogImage, width: 1200, height: 630, alt: `${profile.name} — AI Automation & n8n Builder` }],
  },
};

const flow: FlowStep[] = [
  { Icon: ChatIcon, title: "Pasien chat", desc: "Lewat WhatsApp klinik" },
  { Icon: BrainIcon, title: "Kiki memahami", desc: "AI Agent di n8n (Claude Haiku)" },
  { Icon: BookIcon, title: "Cek data klinik", desc: "Knowledge base & data pasien di Supabase" },
  { Icon: CalendarIcon, title: "Atur jadwal", desc: "Slot, booking, reschedule di Cal.com" },
  { Icon: BellIcon, title: "Staf diberi tahu", desc: "Notif & tombol persetujuan di Telegram" },
  { Icon: CheckIcon, title: "Pasien terlayani ✅", desc: "Jawaban, jadwal, dan pengingat terkirim" },
];

const stack = [
  ["n8n", "Menjalankan semua logika dan workflow"],
  ["AI Agent (Claude Haiku)", "Otak Kiki untuk memahami dan membalas chat"],
  ["Supabase", "Data pasien, janji temu, knowledge base, dan log"],
  ["Cal.com", "Kalender dan slot janji temu klinik"],
  ["WhatsApp", "Saluran chat dengan pasien"],
  ["Telegram", "Notifikasi, tombol persetujuan, dan laporan untuk staf & pemilik"],
];

export default function KikiPage() {
  return (
    <article className="mx-auto max-w-4xl px-4 pt-8 sm:px-6 sm:pt-12">
      <Link
        href="/#proyek"
        className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-neon"
      >
        <BackIcon width={18} height={18} /> Kembali ke proyek
      </Link>

      <header className="mt-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-cyan/10 px-3 py-1 font-mono text-xs text-cyan">{p.subtitle}</span>
          <span className="rounded-full border border-line px-3 py-1 font-mono text-xs text-muted">{p.badge}</span>
        </div>
        <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">{p.title}</h1>
        <p className="mt-4 text-base leading-relaxed text-ink/90 sm:text-lg">{p.summary}</p>
      </header>

      <Reveal className="mt-12 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-line bg-surface/70 p-5">
          <p className="font-mono text-xs uppercase tracking-wider text-muted">Masalah</p>
          <p className="mt-2">{p.problem}</p>
        </div>
        <div className="rounded-2xl border border-cyan/30 bg-cyan/5 p-5">
          <p className="font-mono text-xs uppercase tracking-wider text-cyan">Solusi</p>
          <p className="mt-2">{p.solution}</p>
        </div>
      </Reveal>

      {/* Fitur */}
      <section className="pt-20">
        <Reveal>
          <SectionTitle tag="fitur" title="Yang bisa Kiki lakukan" />
        </Reveal>
        <ul className="grid gap-4 sm:grid-cols-2">
          {p.features.map((f, i) => (
            <Reveal
              as="li"
              key={f.title}
              delay={(i % 2) * 0.08}
              className="rounded-2xl border border-line bg-surface/70 p-5 transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-cyan/40"
            >
              <h3 className="font-semibold">{f.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">{f.desc}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* Alur */}
      <section className="pt-20">
        <Reveal>
          <SectionTitle tag="cara kerja" title="Alurnya" />
        </Reveal>
        <FlowDiagram steps={flow} />
      </section>

      {/* Workflow */}
      <section className="pt-20">
        <Reveal>
          <SectionTitle tag="workflow" title="Workflow di n8n" />
          <div className="overflow-hidden rounded-2xl border border-line bg-surface/70">
            <ul className="divide-y divide-line">
              {p.workflows.map(([no, name, desc]) => (
                <li key={name} className="flex gap-4 p-4">
                  <span className="w-[4.5rem] shrink-0 whitespace-nowrap font-mono text-sm font-bold text-neon">{no}</span>
                  <div className="min-w-0">
                    <p className="font-semibold">{name}</p>
                    <p className="text-sm text-muted">{desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      {/* Tech stack */}
      <section className="pt-20">
        <Reveal>
          <SectionTitle tag="tech" title="Tech stack" />
          <ul className="grid gap-3 sm:grid-cols-2">
            {stack.map(([name, desc]) => (
              <li key={name} className="rounded-2xl border border-cyan/25 bg-cyan/5 p-4">
                <p className="font-mono text-sm font-semibold text-cyan">{name}</p>
                <p className="mt-1 text-sm text-muted">{desc}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* Keamanan */}
      <section className="pt-20">
        <Reveal>
          <div className="rounded-2xl border-2 border-neon/40 bg-neon/5 p-5 sm:p-6">
            <p className="flex items-center gap-2 font-bold text-neon">
              <ShieldIcon width={22} height={22} /> Aturan keamanan Kiki
            </p>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-ink/90 sm:text-base">
              {p.safety.map((s) => (
                <li key={s}>• {s}</li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>
    </article>
  );
}
