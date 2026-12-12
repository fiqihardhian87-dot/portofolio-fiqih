import Hero from "@/components/Hero";
import Reveal from "@/components/Reveal";
import Counter from "@/components/Counter";
import SectionTitle from "@/components/SectionTitle";
import Marquee from "@/components/Marquee";
import N8nFlow from "@/components/N8nFlow";
import TiltCard from "@/components/TiltCard";
import { ArrowIcon } from "@/components/Icons";
import {
  clinicProject,
  experiences,
  igProject,
  profile,
  project,
  skills,
  stats,
  studioProject,
} from "@/data/profile";

const projectCards = [
  {
    href: `/proyek/${clinicProject.slug}`,
    no: "01",
    title: clinicProject.title,
    subtitle: clinicProject.subtitle,
    badge: clinicProject.badge,
    summary: clinicProject.summary,
    tags: clinicProject.tech,
  },
  {
    href: `/proyek/${studioProject.slug}`,
    no: "02",
    title: studioProject.title,
    subtitle: studioProject.subtitle,
    badge: studioProject.badge,
    summary: studioProject.summary,
    tags: studioProject.tech,
  },
  {
    href: `/proyek/${igProject.slug}`,
    no: "03",
    title: igProject.title,
    subtitle: igProject.subtitle,
    badge: igProject.badge,
    summary: igProject.summary,
    tags: igProject.tech,
  },
  {
    href: `/proyek/${project.slug}`,
    no: "04",
    title: project.title,
    subtitle: project.subtitle,
    badge: "teruji ✅",
    summary: project.summary,
    tags: ["n8n", "Telegram Bot API", "Moodle Attendance"],
  },
];

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Pita skill berjalan */}
      <section aria-label="Skill utama" className="relative -rotate-2 border-y border-neon/30 bg-neon/[0.06] py-4 sm:py-5">
        <Marquee
          items={["n8n", "AI Agent", "Telegram Bot", "WhatsApp", "Supabase", "Cal.com", "Prompting AI"]}
          className="font-sans text-2xl font-bold uppercase tracking-tight sm:text-4xl"
        />
      </section>

      {/* Statistik */}
      <section aria-label="Statistik" className="mx-auto max-w-6xl px-4 pt-20 sm:px-6">
        <Reveal>
          <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-4">
            {stats.map((s) => (
              <li key={s.label} className="bg-bg/90 p-5 text-center sm:p-7">
                <p className="text-fire font-sans text-4xl font-bold sm:text-5xl">
                  <Counter value={s.value} suffix={s.suffix} />
                </p>
                <p className="mt-2 text-xs leading-snug text-muted sm:text-sm">{s.label}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* Tentang */}
      <section id="tentang" className="mx-auto max-w-6xl scroll-mt-20 px-4 pt-28 sm:px-6">
        <Reveal>
          <SectionTitle tag="tentang" title="Tentang saya" />
          <div className="grid gap-8 md:grid-cols-[1.6fr_1fr]">
            <p className="text-xl leading-relaxed text-ink/90 sm:text-2xl">
              {profile.about.split("AI automation")[0]}
              <span className="font-serif text-[1.15em] italic text-neon">AI automation</span>
              {profile.about.split("AI automation").slice(1).join("AI automation")}
            </p>
            <dl className="space-y-5 rounded-3xl border border-line bg-surface/70 p-6 text-sm backdrop-blur">
              <div>
                <dt className="font-mono text-xs uppercase tracking-wider text-muted">Status</dt>
                <dd className="mt-1">{profile.status}</dd>
              </div>
              <div>
                <dt className="font-mono text-xs uppercase tracking-wider text-muted">Fokus sekarang</dt>
                <dd className="mt-1">{profile.focus}</dd>
              </div>
            </dl>
          </div>
        </Reveal>
      </section>

      {/* Cara saya membangun otomasi */}
      <section className="mx-auto max-w-6xl px-4 pt-28 sm:px-6">
        <Reveal>
          <SectionTitle tag="cara kerja" title="Pola yang saya pakai di setiap otomasi" />
          <div className="rounded-3xl border border-line bg-surface/50 p-4 backdrop-blur sm:p-8">
            <N8nFlow />
            <p className="mx-auto mt-6 max-w-2xl text-center text-sm text-muted sm:text-base">
              Ada pemicu, AI yang berpikir, data yang tersimpan rapi, lalu aksi nyata — dan untuk hal
              penting, selalu ada tombol persetujuan untuk manusia.
            </p>
          </div>
        </Reveal>
      </section>

      {/* Skill */}
      <section id="skill" className="mx-auto max-w-6xl scroll-mt-20 px-4 pt-28 sm:px-6">
        <Reveal>
          <SectionTitle tag="skill" title="Yang saya kuasai" />
          <ul className="flex flex-wrap gap-2.5">
            {skills.map((s) => (
              <li
                key={s}
                className="rounded-full border border-neon/25 bg-neon/5 px-4 py-2 font-mono text-sm text-ink transition-colors hover:border-neon/60 hover:text-neon"
              >
                {s}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* Proyek */}
      <section id="proyek" className="mx-auto max-w-6xl scroll-mt-20 px-4 pt-28 sm:px-6">
        <Reveal>
          <SectionTitle tag="proyek" title="Proyek pilihan" />
        </Reveal>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projectCards.map((c, i) => (
            <Reveal key={c.href} delay={i * 0.1}>
              <TiltCard href={c.href}>
                <div className="flex items-center justify-between">
                  <span className="font-serif text-4xl italic text-neon/80">{c.no}</span>
                  <span className="rounded-full border border-line px-3 py-1 font-mono text-[11px] text-muted">
                    {c.badge}
                  </span>
                </div>
                <p className="mt-6 font-mono text-xs uppercase tracking-wider text-cyan">{c.subtitle}</p>
                <h3 className="mt-1 text-xl font-bold leading-snug">{c.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{c.summary}</p>
                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {c.tags.map((t) => (
                    <li key={t} className="rounded-md border border-line px-2 py-0.5 font-mono text-[11px] text-muted">
                      {t}
                    </li>
                  ))}
                </ul>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-neon">
                  Lihat detail
                  <ArrowIcon width={18} height={18} className="transition-transform group-hover:translate-x-1" />
                </span>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Pengalaman */}
      <section id="pengalaman" className="mx-auto max-w-6xl scroll-mt-20 px-4 pt-28 sm:px-6">
        <Reveal>
          <SectionTitle tag="pengalaman" title="Pengalaman organisasi" />
        </Reveal>
        <ol className="relative ml-2 border-l border-line">
          {experiences.map((e, i) => (
            <Reveal as="li" key={e.org + e.period} delay={i * 0.1} className="relative pb-8 pl-7 last:pb-0">
              <span className="absolute -left-[7px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-neon bg-bg shadow-[0_0_12px_rgb(255_122_47/0.6)]" />
              <p className="font-mono text-xs text-neon">{e.period}</p>
              <h3 className="mt-1 text-lg font-semibold">{e.org}</h3>
              {e.role && <p className="text-sm text-muted">{e.role}</p>}
              {e.points.length > 0 && (
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-ink/85">
                  {e.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              )}
            </Reveal>
          ))}
        </ol>
      </section>
    </>
  );
}
