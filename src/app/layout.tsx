import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { SITE_CONFIG } from "@/data/site";
import { generateLocalBusinessJsonLd, getSiteUrl } from "@/lib/seo";
import { AppProviders } from "@/components/providers/AppProviders";
import "./globals.css";

const siteUrl = getSiteUrl();

const cormorant = localFont({
  src: [
    {
      path: "./fonts/CormorantGaramond-Variable.woff2",
      weight: "300 700",
      style: "normal",
    },
    {
      path: "./fonts/CormorantGaramond-Italic-Variable.woff2",
      weight: "300 700",
      style: "italic",
    },
  ],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = localFont({
  src: [
    {
      path: "./fonts/Manrope-Variable.woff2",
      weight: "200 800",
      style: "normal",
    },
  ],
  variable: "--font-manrope",
  display: "swap",
});

const permanentMarker = localFont({
  src: [
    {
      path: "./fonts/PermanentMarker.woff2",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-marker",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${SITE_CONFIG.name} Chandigarh | Best Tattoo & Piercing Studio in Sector 27D`,
    template: `%s | ${SITE_CONFIG.name} Chandigarh`,
  },
  description: SITE_CONFIG.description,
  applicationName: SITE_CONFIG.name,
  category: "Tattoo & Body Art Studio",
  authors: [{ name: SITE_CONFIG.name, url: siteUrl }],
  creator: SITE_CONFIG.name,
  publisher: SITE_CONFIG.name,
  keywords: [
    "Immortal Tattoos Chandigarh",
    "Immortal Tattoos Sector 27D",
    "Best Tattoo Studio in Chandigarh",
    "Best Tattoo Artist in Chandigarh",
    "Tattoo Shop Sector 27 Chandigarh",
    "Tattoo Parlor near me Chandigarh",
    "Realism Tattoo Chandigarh",
    "Fine Line Tattoo Chandigarh",
    "Blackwork Tattoo Chandigarh",
    "Cover up Tattoo Chandigarh",
    "Piercing Studio Chandigarh",
    "Laser Tattoo Removal Chandigarh",
    "Tattoo Studio Mohali Panchkula Tricity",
    "First Tattoo Studio Chandigarh",
    "LGBTQ Friendly Tattoo Studio Chandigarh",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
  icons: {
    icon: SITE_CONFIG.logoUrl,
    apple: SITE_CONFIG.logoUrl,
  },
  openGraph: {
    title: `${SITE_CONFIG.name} Chandigarh — ${SITE_CONFIG.tagline}`,
    description: SITE_CONFIG.description,
    url: siteUrl,
    type: "website",
    locale: "en_IN",
    siteName: SITE_CONFIG.name,
    images: [
      {
        url: "/images/brand/og-immortal.png",
        width: 1200,
        height: 630,
        alt: "Immortal Tattoos Chandigarh — Sector 27D Custom Tattoo & Piercing Studio Since 2010",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.name} · Sector 27D, Chandigarh`,
    description: SITE_CONFIG.description,
    images: ["/images/brand/og-immortal.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#F2F2F2",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = generateLocalBusinessJsonLd();

  return (
    <html lang="en" className={`${cormorant.variable} ${manrope.variable} ${permanentMarker.variable}`}>
      <body className="min-h-screen bg-[#F2F2F2] text-[#141414] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:rounded-full focus:bg-[#B37E24] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
        >
          Skip to studio content
        </a>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
