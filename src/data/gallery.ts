/**
 * Portfolio Gallery Data — Curated from @immortal_tattoos Instagram Posts & Reels
 * Each entry mirrors real works, captions, artists, and permalinks from @immortal_tattoos.
 * TODO: Swap placeholder raster thumbnails in /public/images/portfolio/ with exported studio RAWs.
 */

export type PortfolioCategory =
  | "All"
  | "Realism"
  | "Blackwork"
  | "Fine Line"
  | "Old School Flash"
  | "Spiritual & Custom"
  | "Japanese & Color"
  | "Cover-ups";

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  "All",
  "Realism",
  "Blackwork",
  "Fine Line",
  "Old School Flash",
  "Spiritual & Custom",
  "Japanese & Color",
  "Cover-ups",
];

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, "All">;
  artist: string;
  artistHandle?: string;
  placement: string;
  duration: string;
  aspect: "portrait" | "square" | "tall";
  /** TODO: Replace with original exported photo from @immortal_tattoos */
  image: string;
  alt: string;
  story: string;
  instagramUrl: string;
  igBadge: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "crawling-beyond-perception",
    title: "Crawling Beyond Perception",
    category: "Blackwork",
    artist: "Akshay Kashyap",
    artistHandle: "@akshay.immortals",
    placement: "Outer Forearm",
    duration: "4.5 hrs",
    aspect: "tall",
    image: "/images/portfolio/blackwork-1.jpg",
    alt: "Surreal eye-spider blackwork tattoo study by Akshay Kashyap at Immortal Tattoos Chandigarh",
    story:
      "Featured on @immortal_tattoos ('Crawling beyond perception.') — surreal spider-eye blackwork showcasing stark matte saturation.",
    instagramUrl: "https://www.instagram.com/p/DgNHA09H8fd/",
    igBadge: "2.2K+ Likes · @akshay.immortals",
  },
  {
    id: "bold-strokes-lion",
    title: "Bold Strokes & Striking Details",
    category: "Realism",
    artist: "Rishabh",
    artistHandle: "@immortal.rishabh_chandigarh",
    placement: "Forearm",
    duration: "5.5 hrs",
    aspect: "portrait",
    image: "/images/portfolio/realism-1.jpg",
    alt: "Black and grey realism lion forearm tattoo by Immortal Tattoos Chandigarh",
    story:
      "Featured black-and-grey lion forearm piece built with crisp light separation and layered wash depth.",
    instagramUrl: "https://www.instagram.com/p/Df63E0lH4-3/",
    igBadge: "463 Likes · Realism",
  },
  {
    id: "shiva-chakra-back",
    title: "Shiva, Trishul & Chakra Spine",
    category: "Spiritual & Custom",
    artist: "@i__am__froot",
    artistHandle: "@i__am__froot",
    placement: "Upper Back & Spine",
    duration: "6 hrs",
    aspect: "tall",
    image: "/images/portfolio/lettering-1.jpg",
    alt: "Custom Lord Shiva, Trishul, Damru, and chakra spine back tattoo at Immortal Tattoos",
    story:
      "\"From the first conversation to the final piece.\" Custom composition uniting Trishul, Damru, Third Eye, and Om along the upper back.",
    instagramUrl: "https://www.instagram.com/reel/Dfrv47_uwKz/",
    igBadge: "3.3K+ Reel Views",
  },
  {
    id: "more-than-a-portrait",
    title: "More Than a Portrait, A Person Story",
    category: "Realism",
    artist: "Rishabh",
    artistHandle: "@immortal.rishabh_chandigarh",
    placement: "Inner Forearm",
    duration: "3.5 hrs",
    aspect: "square",
    image: "/images/portfolio/realism-2.jpg",
    alt: "Micro-realism framed eyes portrait tattoo with date memorial at Immortal Tattoos",
    story:
      "Intimate micro-realism eyes frame commemorating '29th November'—delicate highlights crafted under ring-light precision.",
    instagramUrl: "https://www.instagram.com/reel/DgKbcmFuDBQ/",
    igBadge: "4.6K+ Reel Views",
  },
  {
    id: "tooth-fairy-flash",
    title: "‘The Tooth Fairy’ Wall Flash",
    category: "Old School Flash",
    artist: "Studio Flash × @feverdreams",
    artistHandle: "@immortal_tattoos",
    placement: "Arm / Leg Flash",
    duration: "2 hrs",
    aspect: "portrait",
    image: "/images/portfolio/traditional-1.jpg",
    alt: "Old school brass knuckles flash tattoo design off the Immortal Tattoos wall",
    story:
      "\"Original flash off the wall!\" Bold traditional brass knuckles with a warm orange banner—reflecting the framed flash walls of our Sector 27D room.",
    instagramUrl: "https://www.instagram.com/p/Dfry9S6n7r6/",
    igBadge: "Original Wall Flash",
  },
  {
    id: "ornamental-ear-piercing",
    title: "Ornamental Ear & Piercings",
    category: "Fine Line",
    artist: "Manav",
    artistHandle: "@manavdamir",
    placement: "Ear & Behind-Ear",
    duration: "1.5 hrs",
    aspect: "square",
    image: "/images/portfolio/fineline-1.jpg",
    alt: "Fine line ornamental ear tattoo paired with curated studio piercings by Manav",
    story:
      "Delicate fine-line blackwork wrapping the ear anatomy seamlessly alongside curated piercings by @manavdamir.",
    instagramUrl: "https://www.instagram.com/p/Dft4ww4n0Jf/",
    igBadge: "183 Likes · @manavdamir",
  },
  {
    id: "carrying-a-legends-spirit",
    title: "Carrying a Legend's Spirit",
    category: "Fine Line",
    artist: "Akshay Kashyap",
    artistHandle: "@akshay.immortals",
    placement: "Upper Shoulder",
    duration: "2.5 hrs",
    aspect: "square",
    image: "/images/portfolio/minimal-1.jpg",
    alt: "Circular mountain and NS monogram tribute tattoo on shoulder by Akshay Kashyap",
    story:
      "Personal circular mountain tribute honoring Nirmal 'Nims Dai' Purja ('1983 - 2026'), inked with clean circular balance.",
    instagramUrl: "https://www.instagram.com/p/DgModa2uC-K/",
    igBadge: "Summit Tribute · @akshay.immortals",
  },
  {
    id: "made-to-stand-apart",
    title: "Made to Stand Apart (Since 2010)",
    category: "Japanese & Color",
    artist: "Studio Collective",
    artistHandle: "@immortal_tattoos",
    placement: "Forearm / Torso",
    duration: "3 – 6 hrs",
    aspect: "portrait",
    image: "/images/portfolio/coverup-1.jpg",
    alt: "Illustrative color & serpent peonies tattoo work showcased on @immortal_tattoos",
    story:
      "\"Custom Tattooing since 2010\" — blending illustrative color cocktail stories, chrysanthemums with barbed wire, and bold Japanese serpent compositions.",
    instagramUrl: "https://www.instagram.com/p/DgUpfhDkWcD/",
    igBadge: "Custom Color · Since 2010",
  },
];
