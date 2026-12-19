import { SITE_CONFIG } from "@/data/site";
import { SERVICES_DATA } from "@/data/services";
import { TESTIMONIALS_DATA } from "@/data/testimonials";
import { REMOVAL_CONFIG } from "@/data/removal";

export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  return raw.replace(/\/+$/, "");
}

export interface StudioFaqItem {
  question: string;
  answer: string;
}

export const STUDIO_FAQS: StudioFaqItem[] = [
  {
    question: "Where is Immortal Tattoos located in Chandigarh and what are your studio timings?",
    answer:
      "Immortal Tattoos is located at SCO 8 (First Floor), Sector 27D, Sector 27, Chandigarh 160019 (Plus Code: PQFW+FV Chandigarh). We are open daily from 11:00 AM to 8:00 PM.",
  },
  {
    question: "Is Immortal Tattoos Chandigarh good for getting a first tattoo?",
    answer:
      "Yes. First-timers are welcomed with patient, unhurried consultations, custom stencil size previews on skin, calm workstations, and extra session buffer time with zero rushing.",
  },
  {
    question: "Do I need an appointment or are walk-ins accepted?",
    answer:
      "We welcome both prior appointments and walk-in consultations at Sector 27D. To lock your preferred artist slot, submit the booking form on this page or message +91 97800 83856 on WhatsApp.",
  },
  {
    question: "What tattoo styles and piercing services do your Chandigarh artists specialize in?",
    answer:
      "Founded in 2010, our team specializes in black-and-grey Realism, Blackwork, Fine Line tattoos, Old School Flash, Spiritual & Custom designs, Japanese & Color sleeves, Cover-ups, and Curated Ear & Body Piercings with Rishabh, Akshay Kashyap, and Manav.",
  },
  {
    question: "Does Immortal Tattoos offer cover-up lightening or laser tattoo removal in Chandigarh?",
    answer:
      "Yes. Alongside full custom cover-up artistry, our Chandigarh studio offers precision laser tattoo removal and 2–3 session cover-up lightening plans detailed on our /tattoo-removal page.",
  },
  {
    question: "What hygiene and sterilization protocols does the studio maintain?",
    answer:
      "Every client session uses 100% single-use sterile needle cartridges unsealed right before your eyes, barrier-wrapped ring-lit stations, medical-grade surface disinfection, and a step-by-step healing guide.",
  },
];

export function generateLocalBusinessJsonLd() {
  const siteUrl = getSiteUrl();
  const studioId = `${siteUrl}/#studio`;
  const websiteId = `${siteUrl}/#website`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: siteUrl,
        name: SITE_CONFIG.name,
        description: SITE_CONFIG.description,
        inLanguage: "en-IN",
        publisher: { "@id": studioId },
      },
      {
        "@type": ["TattooParlor", "LocalBusiness"],
        "@id": studioId,
        name: SITE_CONFIG.name,
        alternateName: ["Immortal Tattoos Chandigarh", "@immortal_tattoos"],
        description: SITE_CONFIG.description,
        url: siteUrl,
        foundingDate: "2010",
        logo: {
          "@type": "ImageObject",
          url: `${siteUrl}${SITE_CONFIG.logoUrl}`,
          width: 384,
          height: 384,
        },
        image: [
          `${siteUrl}/images/brand/og-immortal.png`,
          `${siteUrl}/images/studio/studio-philosophy.jpg`,
          `${siteUrl}${SITE_CONFIG.logoUrl}`,
        ],
        sameAs: [
          SITE_CONFIG.contact.instagramUrl,
          SITE_CONFIG.contact.instagramReelsUrl,
          SITE_CONFIG.contact.youtubeFilmUrl,
        ],
        telephone: "+91-97800-83856",
        priceRange: "₹₹",
        currenciesAccepted: "INR",
        areaServed: [
          { "@type": "City", name: "Chandigarh" },
          { "@type": "City", name: "Mohali" },
          { "@type": "City", name: "Panchkula" },
          { "@type": "AdministrativeArea", name: "Chandigarh Tricity" },
        ],
        address: {
          "@type": "PostalAddress",
          streetAddress: SITE_CONFIG.address.line1,
          addressLocality: "Sector 27, Chandigarh",
          addressRegion: "Chandigarh",
          postalCode: "160019",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: SITE_CONFIG.address.coordinates.lat,
          longitude: SITE_CONFIG.address.coordinates.lng,
        },
        hasMap: SITE_CONFIG.address.googleMapsUrl,
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ],
            opens: `${String(SITE_CONFIG.hours.openHour).padStart(2, "0")}:${String(
              SITE_CONFIG.hours.openMinute
            ).padStart(2, "0")}`,
            closes: `${String(SITE_CONFIG.hours.closeHour).padStart(2, "0")}:${String(
              SITE_CONFIG.hours.closeMinute
            ).padStart(2, "0")}`,
          },
        ],
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: SITE_CONFIG.reviews.rating,
          reviewCount: SITE_CONFIG.reviews.count,
          bestRating: 5,
          worstRating: 1,
        },
        knowsAbout: [
          "Custom Tattooing Chandigarh",
          "Realism Tattoos",
          "Blackwork Tattoos",
          "Fine Line Tattoos",
          "Old School Flash Tattoos",
          "Cover-up Tattoos",
          "Body & Ear Piercings",
          "Laser Tattoo Removal",
        ],
        employee: SITE_CONFIG.artists.map((artist) => ({
          "@type": "Person",
          name: artist.name,
          jobTitle: artist.role,
          knowsAbout: artist.specialty,
        })),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Custom Tattoo & Piercing Services in Chandigarh",
          itemListElement: SERVICES_DATA.map((service, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: {
              "@type": "Service",
              name: `${service.title} Tattoo in Chandigarh`,
              description: service.description,
              provider: { "@id": studioId },
              areaServed: "Chandigarh Tricity",
            },
          })),
        },
        review: TESTIMONIALS_DATA.map((rev) => ({
          "@type": "Review",
          author: {
            "@type": "Person",
            name: rev.sourceLabel,
          },
          reviewRating: {
            "@type": "Rating",
            ratingValue: rev.rating,
            bestRating: 5,
            worstRating: 1,
          },
          reviewBody: rev.quote,
        })),
      },
    ],
  };
}

export function generateHomeFaqJsonLd() {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${siteUrl}/#webpage`,
        url: siteUrl,
        name: `${SITE_CONFIG.name} Chandigarh | Custom Tattoo & Piercing Studio in Sector 27D`,
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: { "@id": `${siteUrl}/#studio` },
        inLanguage: "en-IN",
      },
      {
        "@type": "FAQPage",
        mainEntity: STUDIO_FAQS.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };
}

export function generateRemovalJsonLd() {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${siteUrl}/tattoo-removal#webpage`,
        url: `${siteUrl}/tattoo-removal`,
        name: `${REMOVAL_CONFIG.pageTitle} | Immortal Tattoos Chandigarh`,
        isPartOf: { "@id": `${siteUrl}/#website` },
        inLanguage: "en-IN",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: SITE_CONFIG.name,
            item: siteUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: REMOVAL_CONFIG.pageTitle,
            item: `${siteUrl}/tattoo-removal`,
          },
        ],
      },
      {
        "@type": "Service",
        serviceType: "Laser Tattoo Removal & Cover-Up Lightening",
        name: "Safe Laser Tattoo Removal in Chandigarh",
        description: REMOVAL_CONFIG.hero.subCopy,
        provider: { "@id": `${siteUrl}/#studio` },
        areaServed: "Chandigarh, Mohali, Panchkula",
        offers: REMOVAL_CONFIG.services.map((srv) => ({
          "@type": "Offer",
          name: srv.title,
          description: srv.description,
        })),
      },
    ],
  };
}
