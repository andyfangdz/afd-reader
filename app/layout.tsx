import type { Metadata } from "next";
import { DM_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";

const dmMono = DM_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-mono",
});

const instrumentSerif = Instrument_Serif({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-serif",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "AFD Reader — NWS Area Forecast Discussion",
  description: "Smart reader for National Weather Service Area Forecast Discussions with interactive glossary and section navigation.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${dmMono.variable} ${instrumentSerif.variable}`}>
      <body className="font-[family-name:var(--font-mono)]">{children}</body>
    </html>
  );
}
