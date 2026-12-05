import type { Metadata } from "next";
import { Playfair_Display, Lora, Caveat } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-script",
});

const siteUrl = "https://wedding-fitri-vijay.vercel.app";
const ogImageUrl = "/image/og-image.jpg"; // Replace with the actual path to your OG image

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "The Wedding of Fitri & Vijay",
  description:
    "Undangan Pernikahan Digital Fitri & Vijay — Sabtu, 12.12.2026. Mohon doa restu dan kehadiran Saudara/i.",
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: siteUrl,
    siteName: "The Wedding of Fitri & Vijay",
    title: "The Wedding of Fitri & Vijay",
    description:
      "Undangan Pernikahan Digital Fitri & Vijay — Sabtu, 12.12.2026. Mohon doa restu dan kehadiran Saudara/i.",
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 630,
        alt: "The Wedding of Fitri & Vijay",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Wedding of Fitri & Vijay",
    description:
      "Undangan Pernikahan Digital Fitri & Vijay — Sabtu, 12.12.2026",
    images: [ogImageUrl],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${playfair.variable} ${lora.variable} ${caveat.variable}`}
    >
      <body className="bg-[#5A1B0E] text-[#5A1B0E] font-serif antialiased selection:bg-[#5A1B0E] selection:text-[#F4E3C8]">
        {children}
      </body>
    </html>
  );
}
