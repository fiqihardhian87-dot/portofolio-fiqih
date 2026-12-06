import { profile, socials } from "@/data/profile";
import SocialLinks, { hasSocials } from "./SocialLinks";
import { HeartIcon, MailIcon } from "./Icons";

export default function Footer() {
  return (
    <footer id="kontak" className="mt-24 border-t border-line/70 bg-surface/40">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-neon">// kontak</p>
        <h2 className="mt-2 text-2xl font-bold sm:text-3xl">Mau ngobrol soal otomasi?</h2>
        <p className="mt-2 max-w-xl text-muted">
          Punya tugas berulang yang ingin dijadikan bot, atau sekadar mau diskusi n8n? Sapa saya
          {hasSocials ? " lewat salah satu kanal di bawah." : "."}
        </p>

        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
          {socials.email && (
            <a
              href={`mailto:${socials.email}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-2 rounded-full border border-line bg-surface px-4 py-2.5 text-sm transition-colors hover:border-neon/60 hover:text-neon"
            >
              <MailIcon width={18} height={18} /> {socials.email}
            </a>
          )}
          <SocialLinks />
          {socials.support && (
            <a
              href={socials.support}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-2 rounded-full border border-pink-400/40 bg-pink-400/10 px-4 py-2.5 text-sm text-pink-200 transition-colors hover:bg-pink-400/20"
            >
              <HeartIcon width={18} height={18} /> Dukung saya
            </a>
          )}
        </div>

        <p className="mt-10 font-mono text-xs text-muted">© 2026 {profile.name}</p>
      </div>
    </footer>
  );
}
