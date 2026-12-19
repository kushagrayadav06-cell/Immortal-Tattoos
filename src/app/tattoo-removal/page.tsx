import type { Metadata } from "next";
import { REMOVAL_CONFIG } from "@/data/removal";
import { generateRemovalJsonLd } from "@/lib/seo";
import { RemovalLandingClient } from "@/components/removal/RemovalLandingClient";

export const metadata: Metadata = {
  title: REMOVAL_CONFIG.pageTitle,
  description:
    "Safe, precise laser tattoo removal and cover-up lightening at Immortal Tattoos, SCO 8, Sector 27D, Chandigarh. Transparent INR session pricing and cryo-cooled comfort.",
  alternates: {
    canonical: "/tattoo-removal",
  },
  keywords: [
    "Tattoo Removal Chandigarh",
    "Laser Tattoo Removal Sector 27 Chandigarh",
    "Cover Up Tattoo Lightening Chandigarh",
    "Tattoo Removal Cost Chandigarh",
    "Immortal Tattoos Removal",
    "Pico Laser Tattoo Removal Chandigarh Mohali Panchkula",
  ],
  openGraph: {
    title: `${REMOVAL_CONFIG.pageTitle} | Immortal Tattoos Chandigarh`,
    description:
      "Drop the ink, be free. Safe laser tattoo clearance and cover-up fading at SCO 8, Sector 27D, Chandigarh.",
    url: "/tattoo-removal",
    type: "website",
    images: [
      {
        url: "/images/brand/og-immortal.png",
        width: 1200,
        height: 630,
        alt: "Immortal Tattoos Chandigarh — Laser Tattoo Removal & Cover-Up Lightening",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${REMOVAL_CONFIG.pageTitle} | Immortal Tattoos Chandigarh`,
    description:
      "Safe, precise laser tattoo removal & cover-up lightening in Sector 27D, Chandigarh.",
    images: ["/images/brand/og-immortal.png"],
  },
};

export default function TattooRemovalPage() {
  const removalJsonLd = generateRemovalJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(removalJsonLd) }}
      />
      <RemovalLandingClient />
    </>
  );
}
