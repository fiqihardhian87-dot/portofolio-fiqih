import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { profile } from "@/data/profile";
import Providers from "@/components/Providers";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";

const grotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-grotesk",
  display: "swap",
});
const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

// Di Vercel URL produksi diisi otomatis; bisa ditimpa lewat NEXT_PUBLIC_SITE_URL
// (misal kalau nanti pakai domain sendiri).
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

const title = `${profile.name} — AI Automation & Calon Guru SD`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s | ${profile.name}` },
  description: profile.shortBio,
  keywords: ["Fiqih Ardhian", "portofolio", "n8n", "AI automation", "bot Telegram", "PGSD", "UPGRIS"],
  authors: [{ name: profile.name }],
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "/",
    siteName: profile.name,
    title,
    description: profile.shortBio,
    images: [{ url: profile.photo, width: 1086, height: 1448, alt: `Foto ${profile.name}` }],
  },
  twitter: {
    card: "summary",
    title,
    description: profile.shortBio,
    images: [profile.photo],
  },
};

export const viewport: Viewport = {
  themeColor: "#05080d",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${grotesk.variable} ${jetbrains.variable}`}>
      <body className="min-h-dvh antialiased">
        <div className="bg-glow" aria-hidden />
        <div className="bg-grid" aria-hidden />
        <Providers>
          <Navbar />
          {children}
          <Footer />
          <CustomCursor />
        </Providers>
      </body>
    </html>
  );
}
