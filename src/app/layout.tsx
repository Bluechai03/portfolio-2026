import type { Metadata } from "next";
import { ViewTransition } from "react";
import { Archivo, Dela_Gothic_One, Instrument_Sans } from "next/font/google";
import { SunDock } from "@/components/sun-dock";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { firstLight } from "@/lib/paper/first-light";
import "./globals.css";

// The stand-ins are in globals.css. They take the same room as the real fonts, so nothing moves when
// the fonts arrive.
const instrument = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
  adjustFontFallback: false,
  fallback: ["Instrument stand-in", "system-ui", "sans-serif"],
  display: "swap",
});

const dela = Dela_Gothic_One({
  variable: "--font-dela",
  subsets: ["latin"],
  weight: "400",
  adjustFontFallback: false,
  fallback: ["Dela stand-in", "Impact", "sans-serif"],
  display: "swap",
});

// Only for the timer digits, so it isn't worth loading before the page.
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  ...pageMetadata({
    title: `${site.name} — ${site.role}`,
    description: `Portfolio of ${site.name}, ${site.role}.`,
    path: "/",
  }),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // The script in the head adds the light to this tag before React starts, so React shouldn't mind it.
    <html
      lang="en"
      className={`${instrument.variable} ${dela.variable} ${archivo.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: firstLight }} />
      </head>
      <body className="flex min-h-full flex-col">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <ViewTransition>{children}</ViewTransition>
        <SunDock />
      </body>
    </html>
  );
}
