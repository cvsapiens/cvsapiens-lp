import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import type { ReactNode } from "react";
import { Analytics } from "@vercel/analytics/next";
import { getContent } from "../content";
import {
  LOCALES,
  LOCALE_HTML_LANG,
  LOCALE_OG,
  SITE_URL,
  absoluteUrl,
  buildAllLocalePaths,
  buildAlternates,
  homePath,
  type Locale,
} from "../lib/i18n/config";
import "../globals.css";

const GOOGLE_TAG_ID = process.env.NEXT_PUBLIC_GOOGLE_TAG_ID?.trim() || undefined;

const sans = localFont({
  src: [
    { path: "../fonts/google-sans-flex-400.ttf", weight: "400" },
    { path: "../fonts/google-sans-flex-500.ttf", weight: "500" },
    { path: "../fonts/google-sans-flex-600.ttf", weight: "600" },
  ],
  variable: "--font-sans",
  display: "swap",
  fallback: ["Arial", "sans-serif"],
});

const slab = localFont({
  src: [
    { path: "../fonts/zilla-slab-500.ttf", weight: "500" },
    { path: "../fonts/zilla-slab-600.ttf", weight: "600" },
  ],
  variable: "--font-slab",
  display: "swap",
  fallback: ["Georgia", "serif"],
});

const HOME_PATHS = buildAllLocalePaths(homePath);

export const ROOT_VIEWPORT: Viewport = {
  themeColor: "#fbf8f5",
  colorScheme: "light",
};

export function buildRootMetadata(locale: Locale): Metadata {
  const content = getContent(locale);
  const url = absoluteUrl(homePath(locale));

  return {
    metadataBase: new URL(SITE_URL),
    applicationName: "CV Sapiens",
    title: content.meta.title,
    description: content.meta.description,
    alternates: buildAlternates(HOME_PATHS, locale),
    icons: {
      icon: [
        { url: "/brand/favicon.svg", sizes: "any", type: "image/svg+xml" },
        { url: "/favicon.ico", type: "image/x-icon" },
        { url: "/brand/icon-192.png", sizes: "192x192", type: "image/png" },
        { url: "/brand/icon-512.png", sizes: "512x512", type: "image/png" },
      ],
      apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
      shortcut: "/favicon.ico",
    },
    manifest: "/site.webmanifest",
    openGraph: {
      title: content.meta.title,
      description: content.meta.description,
      url,
      siteName: "CV Sapiens",
      locale: LOCALE_OG[locale],
      alternateLocale: LOCALES.filter((item) => item !== locale).map((item) => LOCALE_OG[item]),
      type: "website",
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: content.meta.ogImageAlt,
          type: "image/png",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: content.meta.title,
      description: content.meta.description,
      images: ["/opengraph-image"],
    },
  };
}

export function RootDocument({
  locale,
  children,
}: Readonly<{
  locale: Locale;
  children: ReactNode;
}>) {
  return (
    <html lang={LOCALE_HTML_LANG[locale]} className={`${sans.variable} ${slab.variable}`}>
      <body>
        {children}
        <Analytics />
        {GOOGLE_TAG_ID ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtm.js?id=${GOOGLE_TAG_ID}`}
              strategy="afterInteractive"
            />
            <Script id="google-tag-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
function gtag(){window.dataLayer.push(arguments);}
window.gtag = gtag;
gtag('js', new Date());`}
            </Script>
          </>
        ) : null}
      </body>
    </html>
  );
}
