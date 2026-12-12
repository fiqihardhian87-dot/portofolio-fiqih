import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";
import FlowDiagram, { type FlowStep } from "@/components/FlowDiagram";
import {
  BackIcon,
  BrainIcon,
  CalendarIcon,
  ChatIcon,
  CheckIcon,
  SendIcon,
  TapIcon,
} from "@/components/Icons";
import { studioProject as p, profile } from "@/data/profile";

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
  { Icon: ChatIcon, title: "Customer chat WA", desc: "Tanya harga, paket, atau jam kosong" },
  { Icon: BrainIcon, title: "AI menjawab", desc: "Hanya dari info studio, tidak mengarang" },
  { Icon: CalendarIcon, title: "Cek jadwal kosong", desc: "Dibaca langsung dari database" },
  { Icon: TapIcon, title: "Customer konfirmasi", desc: "Pilih studio, tanggal, jam, dan nama" },
  { Icon: SendIcon, title: "QRIS DP dikirim", desc: "Slot ditahan 15 menit" },
  { Icon: CheckIcon, title: "Booking terkunci ✅", desc: "Otomatis setelah DP lunas" },
]

export default function BookingStudioPage() {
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
          <span className="rounded-full bg-neon/10 px-3 py-1 font-mono text-xs text-neon">{p.subtitle}</span>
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
        <div className="rounded-2xl border border-neon/30 bg-neon/5 p-5">
          <p className="font-mono text-xs uppercase tracking-wider text-neon">Solusi</p>
          <p className="mt-2">{p.solution}</p>
        </div>
      </Reveal>

      <section className="pt-20">
        <Reveal>
          <SectionTitle tag="fitur" title="Yang dikerjakan sistem ini" />
        </Reveal>
        <ul className="grid gap-4 sm:grid-cols-2">
          {p.features.map((f, i) => (
            <Reveal
              as="li"
              key={f.title}
              delay={(i % 2) * 0.08}
              className="rounded-2xl border border-line bg-surface/70 p-5 transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-neon/40"
            >
              <h3 className="font-semibold">{f.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">{f.desc}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      <section className="pt-20">
        <Reveal>
          <SectionTitle tag="cara kerja" title="Alurnya" />
        </Reveal>
        <FlowDiagram steps={flow} />
      </section>

      <section className="pt-20">
        <Reveal>
          <SectionTitle tag="tech" title="Tech stack" />
          <ul className="grid gap-3 sm:grid-cols-2">
            {p.stack.map(([name, desc]) => (
              <li key={name} className="rounded-2xl border border-cyan/25 bg-cyan/5 p-4">
                <p className="font-mono text-sm font-semibold text-cyan">{name}</p>
                <p className="mt-1 text-sm text-muted">{desc}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <section className="pt-12">
        <Reveal>
          <div className="rounded-2xl border-2 border-neon/40 bg-neon/5 p-5 sm:p-6">
            <p className="font-bold text-neon">Hal sensitif tetap ke admin</p>
            <p className="mt-2 text-sm leading-relaxed text-ink/90 sm:text-base">
              Bot hanya menjawab dari info studio dan data jadwal. Reschedule, pembatalan, refund,
              dan komplain tidak diproses bot, melainkan langsung diteruskan ke admin, yang bisa
              mengambil alih chat kapan saja.
            </p>
          </div>
        </Reveal>
      </section>
    </article>
  );
}
