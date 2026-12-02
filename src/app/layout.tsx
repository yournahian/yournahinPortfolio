import type { Metadata } from "next";
import { Host_Grotesk, Inter_Tight } from "next/font/google";
import "./globals.css";

const hostGrotesk = Host_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700", "800"],
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Nahin (@yournahin) — Cinematic Visuals & Video Production",
  description:
    "Portfolio of Nahin (yournahin). High-retention short-form reels, AI visual storytelling, and cinematic widescreen video editing.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${hostGrotesk.variable} ${interTight.variable} dark`}
    >
      <body className="font-sans bg-[#040404] text-white antialiased selection:bg-[#f90313] selection:text-white">
        {children}
      </body>
    </html>
  );
}
