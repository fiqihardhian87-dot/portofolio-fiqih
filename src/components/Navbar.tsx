import Link from "next/link";

const links = [
  { href: "/#tentang", label: "Tentang", mobile: false },
  { href: "/#skill", label: "Skill", mobile: false },
  { href: "/#proyek", label: "Proyek", mobile: true },
  { href: "/#kontak", label: "Kontak", mobile: true },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-line/60 bg-bg/70 backdrop-blur-md">
      <nav className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="font-mono text-sm font-semibold tracking-tight text-ink"
          aria-label="Beranda"
        >
          <span className="text-neon">~/</span>fiqih
          <span className="text-neon">_</span>
        </Link>
        <ul className="flex items-center gap-1 text-sm">
          {links.map((l) => (
            <li key={l.href} className={l.mobile ? "" : "hidden sm:block"}>
              <Link
                href={l.href}
                className="rounded-md px-2.5 py-2 text-muted transition-colors hover:text-neon"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
