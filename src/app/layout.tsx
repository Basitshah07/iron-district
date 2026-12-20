import type { Metadata } from "next";
import { Bebas_Neue, Inter } from "next/font/google";
import "./globals.css";
import { gym } from "@/data/gym";

const bebas = Bebas_Neue({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-bebas",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  // Set NEXT_PUBLIC_SITE_URL to the real domain at deployment (Phase I).
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: `${gym.name} | ${gym.tagline}`,
  description: gym.description,
  openGraph: {
    title: `${gym.name} | ${gym.tagline}`,
    description: gym.description,
    type: "website",
    images: [
      {
        url: "/images/hero-deadlift.jpg",
        width: 1920,
        height: 1280,
        alt: "An athlete preparing to deadlift a loaded barbell at IRON DISTRICT FITNESS",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${bebas.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
