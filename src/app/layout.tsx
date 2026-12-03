import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Geist, Geist_Mono, Schibsted_Grotesk } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import AppAnalyticsTracker from "../components/AppAnalyticsTracker";
import AppThemeProvider from "../components/AppThemeProvider";
import JsonLd from "../components/JsonLd";
import { getPersonJsonLd } from "../lib/structured-data";
// NOTE: reactflow/dist/style.css was moved to the architecture page only.
// It was previously imported here (global), loading ~40 KB of CSS on every route.
import "../styles/globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});

// Version A (taste-skill deal: type schibsted). system.css reads --font-display / --font-text.
const schibsted = Schibsted_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-schibsted",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://jrvalerio.dev";
const defaultOgImage = `${siteUrl}/api/og?title=${encodeURIComponent(
  "Amaro Junior"
)}&subtitle=${encodeURIComponent("Portfolio V2")}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Amaro Junior | Portfolio V2",
    template: "%s | Portfolio V2",
  },
  description:
    "Portfolio em arquitetura App Router com design system minimalista e foco em performance.",
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Amaro Junior | Portfolio V2",
    description:
      "Portfolio em arquitetura App Router com design system minimalista e foco em performance.",
    images: [
      {
        url: defaultOgImage,
        alt: "Amaro Junior portfolio preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Amaro Junior | Portfolio V2",
    description:
      "Portfolio em arquitetura App Router com design system minimalista e foco em performance.",
    images: [defaultOgImage],
  },
  icons: {
    icon: "/img/perfil.png",
  },
  other: {
    "site-kind": "other",
    "page-type": "service",
  },
};

// The kit's entrance and moment guards run before the first paint (taste-skill motion.md, moments.md).
const kitGuards =
  "document.documentElement.classList.add('m-enter');setTimeout(function(){document.documentElement.classList.add('m-enter-done')},700);" +
  "document.documentElement.classList.add('mo-js');setTimeout(function(){document.documentElement.classList.add('mo-safe')},2500);";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="pt-BR"
      className={`${geist.variable} ${geistMono.variable} ${schibsted.variable}`}
      data-type="service"
      data-radius="soft"
      data-buttons="block"
      data-motion=""
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: kitGuards }} />
      </head>
      <body>
        <JsonLd data={getPersonJsonLd()} />
        <AppThemeProvider>
          <AppAnalyticsTracker />
          {children}
          <Analytics />
        </AppThemeProvider>
      </body>
    </html>
  );
}
