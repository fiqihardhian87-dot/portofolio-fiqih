import type { Metadata, Viewport } from "next";
import { Instrument_Serif, JetBrains_Mono, Space_Grotesk } from "next/font/google";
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
const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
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
    images: [{ url: profile.ogImage, width: 1200, height: 630, alt: `${profile.name} — AI Automation & n8n Builder` }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: profile.shortBio,
    images: [profile.ogImage],
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0706",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${grotesk.variable} ${jetbrains.variable} ${instrument.variable}`}>
      <body className="min-h-dvh antialiased">
        <div className="aurora" aria-hidden>
          <span className="a1" />
          <span className="a2" />
          <span className="a3" />
        </div>
        <div className="grain" aria-hidden />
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
