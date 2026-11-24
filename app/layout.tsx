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

export const metadata: Metadata = {
  title: "The Wedding of Fitri & Vijay",
  description: "Undangan Pernikahan Digital",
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
