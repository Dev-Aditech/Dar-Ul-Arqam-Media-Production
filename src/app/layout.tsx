import type { Metadata } from "next";
import { Inter, Amiri } from "next/font/google";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SiteShell from "@/components/SiteShell";
import AnalyticsClient from "@/components/AnalyticsClient";
import { SITE_URL } from "@/lib/site";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", weight: ["300", "400", "500", "600", "700", "800"] });
const amiri = Amiri({ subsets: ["arabic", "latin"], variable: "--font-amiri", weight: ["400", "700"] });

const siteUrl = SITE_URL;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Dar Ul-Arqam Media Production", template: "%s | Dar Ul-Arqam" },
  description: "Islamic lectures, radio programs, written stories and Hadith, plus graphics design and printing.",
  openGraph: {
    type: "website",
    siteName: "Dar Ul-Arqam Media Production",
    title: "Dar Ul-Arqam Media Production",
    description: "Islamic lectures, radio programs, stories and Hadith, graphics design and printing.",
    locale: "en_NG",
  },
  twitter: { card: "summary_large_image" },
  // Paste the code from Google Search Console into NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
  verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${amiri.variable}`} suppressHydrationWarning>
      <body className="font-sans overflow-x-clip bg-slate-50 text-slate-800 antialiased selection:bg-emerald-700 selection:text-white">
        <SiteShell header={<Header />} footer={<Footer />}>{children}</SiteShell>
        <AnalyticsClient />
      </body>
    </html>
  );
}