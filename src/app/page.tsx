import Link from "next/link";
import Hero from "@/components/Hero";
import Reveal from "@/components/Reveal";
import Counter from "@/components/Counter";
import SectionTitle from "@/components/SectionTitle";
import { ArrowIcon } from "@/components/Icons";
import { clinicProject, experiences, profile, project, skills, stats } from "@/data/profile";

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Statistik */}
      <section aria-label="Statistik" className="mx-auto max-w-5xl px-4 sm:px-6">
        <Reveal>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {stats.map((s) => (
              <li
                key={s.label}
                className="rounded-2xl border border-line bg-surface/70 p-4 text-center backdrop-blur-sm"
              >
                <p className="font-mono text-3xl font-bold text-neon sm:text-4xl">
                  <Counter value={s.value} suffix={s.suffix} />
                </p>
                <p className="mt-1 text-xs leading-snug text-muted sm:text-sm">{s.label}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* Tentang */}
      <section id="tentang" className="mx-auto max-w-5xl scroll-mt-20 px-4 pt-24 sm:px-6">
        <Reveal>
          <SectionTitle tag="tentang" title="Tentang saya" />
          <div className="grid gap-6 md:grid-cols-[1.6fr_1fr]">
            <p className="text-base leading-relaxed text-ink/90 sm:text-lg">{profile.about}</p>
            <dl className="space-y-4 rounded-2xl border border-line bg-surface/70 p-5 text-sm">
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

      {/* Skill */}
      <section id="skill" className="mx-auto max-w-5xl scroll-mt-20 px-4 pt-24 sm:px-6">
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

      {/* Pengalaman */}
      <section id="pengalaman" className="mx-auto max-w-5xl scroll-mt-20 px-4 pt-24 sm:px-6">
        <Reveal>
          <SectionTitle tag="pengalaman" title="Pengalaman organisasi" />
        </Reveal>
        <ol className="relative ml-2 border-l border-line">
          {experiences.map((e, i) => (
            <Reveal as="li" key={e.org + e.period} delay={i * 0.1} className="relative pb-8 pl-7 last:pb-0">
              <span className="absolute -left-[7px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-neon bg-bg shadow-[0_0_12px_rgb(57_255_159/0.6)]" />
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

      {/* Proyek */}
      <section id="proyek" className="mx-auto max-w-5xl scroll-mt-20 px-4 pt-24 sm:px-6">
        <Reveal>
          <SectionTitle tag="proyek" title="Proyek" />
        </Reveal>
        <div className="grid gap-5 md:grid-cols-2">
          <Reveal>
            <Link
              href={`/proyek/${project.slug}`}
              className="group flex h-full flex-col rounded-2xl border border-line bg-surface/80 p-6 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1.5 hover:border-neon/50 hover:shadow-[0_12px_40px_-12px_rgb(57_255_159/0.35)] active:-translate-y-1"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-neon/10 px-3 py-1 font-mono text-xs text-neon">
                  {project.subtitle}
                </span>
                <span className="font-mono text-xs text-muted">teruji ✅</span>
              </div>
              <h3 className="mt-4 text-xl font-bold">{project.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{project.summary}</p>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {["n8n", "Telegram Bot API", "Moodle Attendance"].map((t) => (
                  <li key={t} className="rounded-md border border-line px-2 py-0.5 font-mono text-[11px] text-muted">
                    {t}
                  </li>
                ))}
              </ul>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-neon">
                Lihat detail
                <ArrowIcon width={18} height={18} className="transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </Reveal>

          <Reveal delay={0.1}>
            <Link
              href={`/proyek/${clinicProject.slug}`}
              className="group flex h-full flex-col rounded-2xl border border-line bg-surface/80 p-6 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1.5 hover:border-cyan/50 hover:shadow-[0_12px_40px_-12px_rgb(56_189_248/0.35)] active:-translate-y-1">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-cyan/10 px-3 py-1 font-mono text-xs text-cyan">
                  {clinicProject.subtitle}
                </span>
                <span className="font-mono text-xs text-muted">{clinicProject.badge}</span>
              </div>
              <h3 className="mt-4 text-xl font-bold">{clinicProject.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{clinicProject.summary}</p>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {clinicProject.tech.map((t) => (
                  <li key={t} className="rounded-md border border-line px-2 py-0.5 font-mono text-[11px] text-muted">
                    {t}
                  </li>
                ))}
              </ul>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-cyan">
                Lihat detail
                <ArrowIcon width={18} height={18} className="transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
