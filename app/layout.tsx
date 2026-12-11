import type React from "react";
import "../styles/globals.css";
import type { Metadata } from "next";
import { Bodoni_Moda, DM_Sans, Parisienne, Patrick_Hand, Vazirmatn } from "next/font/google";
import { getAppOrigin } from "@/lib/app-origin";
import { siteDescription, siteTitle } from "@/lib/site-metadata";
import { getLang } from "@/lib/lang";
import { LanguageProvider } from "@/context/LanguageContext";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { S, tr } from "@/lib/i18n";

const display = Bodoni_Moda({ subsets: ["latin"], weight: ["400", "500"], style: ["normal", "italic"], variable: "--font-display", display: "swap" });
const sans = DM_Sans({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const handwritten = Parisienne({ subsets: ["latin"], weight: "400", variable: "--font-handwritten", display: "swap" });
const note = Patrick_Hand({ subsets: ["latin"], weight: "400", variable: "--font-note", display: "swap" });
const persian = Vazirmatn({ subsets: ["arabic"], variable: "--font-persian", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(getAppOrigin()),
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: "/favicon.ico",
  },
  title: { default: siteTitle, template: "%s | Love Garden" },
  description: siteDescription,
  applicationName: "Love Garden",
  manifest: "/manifest.webmanifest",
  openGraph: {
    type: "website",
    siteName: "Love Garden",
    locale: "en_US",
    title: siteTitle,
    description: siteDescription,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Love Garden — Say it with flowers" }],
  },
  twitter: { card: "summary_large_image", title: siteTitle, description: siteDescription, images: ["/opengraph-image"] },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const lang = await getLang();
  return (
    <html
      lang={lang}
      dir={lang === "fa" ? "rtl" : "ltr"}
      data-lang={lang}
      className={`${display.variable} ${sans.variable} ${handwritten.variable} ${note.variable} ${persian.variable}`}
    >
      <body>
        <a href="#main-content" className="skip-link">{tr(S.skip, lang)}</a>
        <LanguageProvider initialLang={lang}>
          <LanguageSwitcher />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
