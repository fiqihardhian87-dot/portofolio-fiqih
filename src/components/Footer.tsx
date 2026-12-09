import Link from "next/link";
import { profile, socials, waLink } from "@/data/profile";
import Magnetic from "./Magnetic";
import SocialLinks from "./SocialLinks";
import { ArrowIcon, HeartIcon, MailIcon, WhatsappIcon } from "./Icons";

export default function Footer() {
  return (
    <footer id="kontak" className="relative mt-32 overflow-hidden border-t border-line/70">
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 left-1/2 h-80 w-[120%] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgb(255_110_40/0.35),transparent_65%)]"
      />
      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-neon">// kontak</p>
        <h2 className="mt-4 text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
          Ayo bangun otomasi
          <br />
          yang <span className="font-serif font-normal italic text-fire">luar biasa</span>.
        </h2>
        <p className="mt-5 max-w-xl text-muted sm:text-lg">
          Punya tugas berulang yang ingin dijadikan bot, atau sekadar mau diskusi n8n? Langsung chat saya di WhatsApp atau sapa lewat kanal di bawah.
        </p>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
          {waLink ? (
            <Magnetic>
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex w-fit items-center gap-2.5 rounded-full bg-neon px-7 py-4 text-lg font-semibold text-bg shadow-[0_8px_30px_-6px_rgb(255_122_47/0.7)] transition-shadow hover:shadow-[0_12px_40px_-6px_rgb(255_122_47/0.9)]"
              >
                <WhatsappIcon width={22} height={22} /> Chat via WhatsApp
                <ArrowIcon width={18} height={18} className="transition-transform group-hover:translate-x-1" />
              </a>
            </Magnetic>
          ) : (
            <Link
              href="/#proyek"
              className="group inline-flex w-fit items-center gap-2 rounded-full bg-neon px-6 py-3.5 font-semibold text-bg shadow-[0_8px_30px_-6px_rgb(255_122_47/0.7)]"
            >
              Lihat proyek saya
              <ArrowIcon width={18} height={18} className="transition-transform group-hover:translate-x-1" />
            </Link>
          )}
          {socials.email && (
            <a
              href={`mailto:${socials.email}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-2 rounded-full border border-line bg-surface/70 px-5 py-3.5 text-sm transition-colors hover:border-neon/60 hover:text-neon"
            >
              <MailIcon width={18} height={18} /> {socials.email}
            </a>
          )}
          {socials.support && (
            <a
              href={socials.support}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-2 rounded-full border border-rose/40 bg-rose/10 px-4 py-2.5 text-sm text-ink transition-colors hover:bg-rose/20"
            >
              <HeartIcon width={18} height={18} /> Dukung saya
            </a>
          )}
        </div>
        <SocialLinks className="mt-6" />

        <div className="mt-16 flex flex-col justify-between gap-2 border-t border-line pt-6 font-mono text-xs text-muted sm:flex-row">
          <p>© 2026 {profile.name}</p>
          <p>Dibangun dengan Next.js · di-deploy di Vercel</p>
        </div>
      </div>
    </footer>
  );
}
