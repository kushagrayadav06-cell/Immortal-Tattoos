/**
 * Central Studio Configuration — Immortal Tattoos (Chandigarh)
 * Grounded in @immortal_tattoos (Instagram) & studio records.
 */

export interface ArtistSummary {
  id: string;
  name: string;
  handle: string;
  role: string;
  specialty: string;
}

export interface InstagramReelSpotlight {
  id: string;
  title: string;
  caption: string;
  stats: string;
  tag: string;
  url: string;
}

export const SITE_CONFIG = {
  name: "Immortal Tattoos",
  established: "Since 2010",
  logoUrl: "/images/brand/immortal-logo.png",
  tagline: "Chandigarh's most trusted & one of India's finest.",
  subTagline: "Transforming pain into art · Custom Tattooing & Piercings since 2010.",
  bookingPolicy: "Taking appointments | Walk-ins welcome",
  description:
    "Immortal Tattoos (@immortal_tattoos) — Chandigarh's most trusted custom tattoo & piercing studio since 2010 at SCO 8 (First Floor), Sector 27D. Realism, heavy blackwork, fine line, old school flash, Japanese color, and spiritual custom compositions.",
  city: "Chandigarh",
  address: {
    line1: "SCO 8 (First Floor), Sector 27D",
    line2: "Sector 27, Chandigarh 160019",
    full: "SCO 8 (First Floor), Sector 27D, Sector 27, Chandigarh 160019",
    plusCode: "PQFW+FV Chandigarh",
    coordinates: {
      lat: 30.72368,
      lng: 76.79721,
    },
    googleMapsUrl: "https://maps.app.goo.gl/vnepxrtBVS4bmTdx6",
    googleMapsDirectionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=PQFW%2BFV+Chandigarh",
  },
  contact: {
    phoneDisplay: "097800 83856",
    phoneHref: "tel:+919780083856",
    whatsappNumber: "919780083856",
    whatsappBaseUrl: "https://wa.me/919780083856",
    instagramHandle: "@immortal_tattoos",
    instagramUrl: "https://www.instagram.com/immortal_tattoos/",
    instagramReelsUrl: "https://www.instagram.com/immortal_tattoos/reels/",
    youtubeFilmUrl: "https://youtu.be/heahQinmRZs",
    email: "studio@immortaltattoos.in",
  },
  hours: {
    timezone: "Asia/Kolkata",
    openHour: 11,
    openMinute: 0,
    closeHour: 20,
    closeMinute: 0,
    display: "Open daily · 11:00 AM – 8:00 PM",
    shortDisplay: "Open daily · Closes 8 PM",
    closesAtLabel: "Closes 8 PM",
    opensAtLabel: "Opens 11 AM",
    schemaOpeningHours: "Mo-Su 11:00-20:00",
  },
  reviews: {
    rating: 4.8,
    count: 692,
    badgeLabel: "4.8 ★ | 692 Google reviews",
    instagramFollowers: "32.6K+",
    instagramPosts: "1,495+",
    themes: [
      "Great for first tattoos",
      "Clean and hygienic",
      "Friendly and humble artists",
      "Professional team",
      "Patient artists",
      "Positive vibe",
    ],
  },
  inclusivity: {
    badgeTitle: "LGBTQ+ Friendly Studio",
    badgeSubtitle: "Warm, walk-in friendly & judgment-free creative sanctuary since 2010",
  },
  storyHighlights: [
    "Studio",
    "Flash Designs",
    "Piercings",
    "Client Stories",
    "Tattoo weekend",
    "TravelingArtist",
    "Rishabh",
    "Manav",
    "Sakshi",
  ],
  // Resident artists & piercer/collaborator roster from @immortal_tattoos
  artists: [
    {
      id: "rishabh",
      name: "Rishabh",
      handle: "@immortal.rishabh_chandigarh",
      role: "Founder & Lead Artist",
      specialty: "Custom Narrative Pieces, Realism & Collaborations",
    },
    {
      id: "akshay",
      name: "Akshay Kashyap",
      handle: "@akshay.immortals",
      role: "Senior Tattoo Artist",
      specialty: "Blackwork Surrealism, Micro-Realism & Tributes",
    },
    {
      id: "manav",
      name: "Manav",
      handle: "@manavdamir",
      role: "Tattoo & Piercing Artist",
      specialty: "Ornamental Fine Line, Neo-Tribal & Curated Piercings",
    },
  ] satisfies ArtistSummary[],
  studioCollectiveNote:
    "Plus studio collaborators @i__am__froot (Custom Shiva & Chakra art + Acoustic Jam Sessions) & Sakshi (Piercings & Studio).",
  instagramReels: [
    {
      id: "seedhe-maut-collab",
      title: "Seedhe Maut × Immortal Tattoos",
      caption: "Pinned studio collaboration session captured inside Sector 27D.",
      stats: "180K+ views · 8.4K likes",
      tag: "Pinned Collab Reel",
      url: "https://www.instagram.com/reel/DCMc9bJOD9r/",
    },
    {
      id: "shiva-chakra-back",
      title: "Shiva, Trishul & Chakra Spine",
      caption: "From the first conversation to the final piece — custom back composition by @i__am__froot.",
      stats: "3.3K+ views · Custom Spiritual",
      tag: "Process Reel",
      url: "https://www.instagram.com/reel/Dfrv47_uwKz/",
    },
    {
      id: "person-story-eyes",
      title: "More Than a Portrait, A Person Story",
      caption: "Micro-realism framed eyes tribute crafted with delicate tonal gradients.",
      stats: "4.6K+ views · Micro-Realism",
      tag: "Tribute Reel",
      url: "https://www.instagram.com/reel/DgKbcmFuDBQ/",
    },
    {
      id: "random-live-acoustic",
      title: "Random Live & Acoustic Jam Sessions",
      caption: "Unfiltered Sector 27D studio floor moments, ring lights, and classical guitar sessions.",
      stats: "Behind the Scenes · @retrofi_live",
      tag: "Studio Culture",
      url: "https://www.instagram.com/reel/Dfpe0zDDpqK/",
    },
  ] satisfies InstagramReelSpotlight[],
  socials: [
    {
      label: "Instagram",
      handle: "@immortal_tattoos",
      href: "https://www.instagram.com/immortal_tattoos/",
    },
    {
      label: "IG Reels",
      handle: "@immortal_tattoos/reels",
      href: "https://www.instagram.com/immortal_tattoos/reels/",
    },
    {
      label: "YouTube Film",
      handle: "Transforming Pain Into Art",
      href: "https://youtu.be/heahQinmRZs",
    },
    {
      label: "Google Maps",
      handle: "4.8 ★ (692)",
      href: "https://maps.app.goo.gl/vnepxrtBVS4bmTdx6",
    },
  ],
  media: {
    // TODO: Replace /public/audio/ambient-loop.wav with your studio ambient loop if desired
    ambientAudioSrc: "/audio/ambient-loop.wav",
    logoAlt: "Immortal Tattoos — Since 2010 Chandigarh Crest",
  },
  navLinks: [
    { label: "Philosophy", href: "#philosophy" },
    { label: "Styles", href: "#services" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "Artists", href: "#artists" },
    { label: "Process", href: "#process" },
    { label: "Book", href: "#booking" },
  ],
} as const;

export function buildWhatsAppLink(message: string): string {
  const encoded = encodeURIComponent(message);
  return `${SITE_CONFIG.contact.whatsappBaseUrl}?text=${encoded}`;
}
