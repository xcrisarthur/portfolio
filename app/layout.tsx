import type { Metadata } from "next";
import { Outfit, Inter } from "next/font/google";
import { siteConfig } from "@/data/content";
import { getSiteUrl } from "@/lib/site";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = getSiteUrl();
const ogDescription =
  "Portofolio Cristianto Tri Arthurito - Staff IT, ultra marathon & marathon, trail run, keamanan siber, dan pengembangan web.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Cristianto Tri Arthurito | Staff IT & Runner",
  description:
    "Portofolio Cristianto Tri Arthurito — Staff IT (Programmer, Network Engineer, Technical Support) di PT Massindo Karya Prima. Full Stack Developer, cybersecurity enthusiast, MikroTik certified. Pengalaman kerja, prestasi web development, sertifikasi, hobi ultra marathon, trail run, dan hiking. Lulusan cumlaude Universitas Kristen Maranatha.",
  keywords: [
    "Cristianto Tri Arthurito",
    "Staff IT",
    "PT Massindo Karya Prima",
    "web developer Indonesia",
    "full stack developer",
    "Laravel developer",
    "Next.js developer",
    "network engineer",
    "technical support",
    "penetration testing",
    "cybersecurity",
    "red team",
    "MikroTik certified",
    "IT support",
    "portofolio IT",
    "ultra marathon",
    "trail run",
    "hiking Indonesia",
    "Universitas Kristen Maranatha",
    "cumlaude informatika",
  ],
  authors: [{ name: siteConfig.name, url: siteUrl }],
  creator: siteConfig.name,
  openGraph: {
    title: "Cristianto Tri Arthurito | Staff IT & Runner",
    description: ogDescription,
    type: "website",
    url: siteUrl,
    locale: "id_ID",
    siteName: `${siteConfig.name} — Portofolio`,
    images: [
      {
        url: siteConfig.profileImage.startsWith("http")
          ? siteConfig.profileImage
          : `${siteUrl}${siteConfig.profileImage.startsWith("/") ? "" : "/"}${siteConfig.profileImage}`,
        width: 400,
        height: 400,
        alt: `Foto profil ${siteConfig.name}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cristianto Tri Arthurito | Staff IT & Runner",
    description: ogDescription,
    images: [
      siteConfig.profileImage.startsWith("http")
        ? siteConfig.profileImage
        : `${siteUrl}${siteConfig.profileImage.startsWith("/") ? "" : "/"}${siteConfig.profileImage}`,
    ],
  },
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  category: "technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${outfit.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-tech-dark font-body">{children}</body>
    </html>
  );
}
