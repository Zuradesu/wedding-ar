import type { Metadata, Viewport } from "next";
import { Gochi_Hand, Handlee } from "next/font/google";
import { wedding } from "@/data/wedding";
import "./globals.css";

const gochi = Gochi_Hand({ subsets: ["latin"], weight: "400", variable: "--font-gochi" });
const handlee = Handlee({ subsets: ["latin"], weight: "400", variable: "--font-handlee" });

export const metadata: Metadata = {
  title: `${wedding.groom.name} & ${wedding.bride.name} · ${wedding.dateShort}`,
  description: "Undangan pernikahan.",
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#efeceb" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${gochi.variable} ${handlee.variable}`}>
      <body className="lock">{children}</body>
    </html>
  );
}
