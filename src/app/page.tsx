import type { Metadata } from "next";
import { generateHomeFaqJsonLd } from "@/lib/seo";
import { HeroSection } from "@/sections/HeroSection";
import { MarqueeSection } from "@/sections/MarqueeSection";
import { PhilosophySection } from "@/sections/PhilosophySection";
import { ServicesSection } from "@/sections/ServicesSection";
import { RemovalConceptSection } from "@/sections/RemovalConceptSection";
import { PortfolioSection } from "@/sections/PortfolioSection";
import { ArtistsSection } from "@/sections/ArtistsSection";
import { ProcessSection } from "@/sections/ProcessSection";
import { HygieneSection } from "@/sections/HygieneSection";
import { TestimonialsSection } from "@/sections/TestimonialsSection";
import { BookingSection } from "@/sections/BookingSection";
import { FaqSection } from "@/sections/FaqSection";
import { LocationSection } from "@/sections/LocationSection";
import { FooterSection } from "@/sections/FooterSection";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  const faqJsonLd = generateHomeFaqJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <main id="main-content" className="relative overflow-x-clip">
        {/* 1. Hero (WebGL Ink Particles + 3D Relic + Glass Droplets) */}
        <HeroSection />

        {/* 2. Marquee Strip (Scroll-velocity reactive) */}
        <MarqueeSection />

        {/* 3. About / Philosophy (Pinned line-by-line + LGBTQ+ Friendly Badge) */}
        <PhilosophySection />

        {/* 4. Services & Styles (Horizontal pinned scroll + 3D tilt cards) */}
        <ServicesSection />

        {/* 4b. Tattoo Removal Landing Page Concept Showcase */}
        <RemovalConceptSection />

        {/* 5. Portfolio Gallery (Masonry + Category Filter + Shared-Element Lightbox) */}
        <PortfolioSection />

        {/* 6. Meet the Artists (Rishabh, Akshay Kashyap, Manav — Parallax & Expandable Detail) */}
        <ArtistsSection />

        {/* 7. The Process (Self-drawing SVG vertical timeline) */}
        <ProcessSection />

        {/* 8. Hygiene & Aftercare (Glass Cards + Interactive Downloadable Checklist) */}
        <HygieneSection />

        {/* 9. Testimonials (Continuous Infinite Glass Review Stream) */}
        <TestimonialsSection />

        {/* 10. Booking (Split multi-step Zod form + Live Chandigarh Concierge Panel) */}
        <BookingSection />

        {/* 11. Frequently Asked Questions (Rich-Result FAQ Schema Match) */}
        <FaqSection />

        {/* 12. Location (Sector 27D map + Live Google Maps toggle) */}
        <LocationSection />

        {/* 13. Footer (Giant scroll-filled IMMORTAL wordmark + Links) */}
        <FooterSection />
      </main>
    </>
  );
}
