/**
 * Tattoo Disciplines & Piercing Services — Aligned with @immortal_tattoos Reels & Flash Highlights
 */

export interface TattooService {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  idealPlacement: string;
  sessionEstimate: string;
  firstTimerFriendly: string;
  tag: string;
  image: string;
}

export const MARQUEE_STYLES: string[] = [
  "Realism",
  "Blackwork",
  "Fine Line",
  "Old School Flash",
  "Spiritual & Custom",
  "Japanese & Color",
  "Cover-ups",
  "Piercings",
];

export const SERVICES_DATA: TattooService[] = [
  {
    id: "realism",
    title: "Realism",
    subtitle: "Bold strokes & striking details",
    description:
      "Lifelike black-and-grey lion portraits, micro-realism eyes, and heartfelt memorial compositions crafted with layered tonal contrast.",
    idealPlacement: "Forearm, upper arm, bicep, chest",
    sessionEstimate: "3 – 8 hours",
    firstTimerFriendly: "Available as compact micro-realism tributes",
    tag: "01 · Depth",
    image: "/images/portfolio/realism-1.jpg",
  },
  {
    id: "blackwork",
    title: "Blackwork",
    subtitle: "Crawling beyond perception",
    description:
      "Heavy neo-tribal, surreal organic sleeves, sacred geometry, and crisp stencil mandalas built for bold contrast on skin.",
    idealPlacement: "Full sleeve, forearm, shoulder, leg",
    sessionEstimate: "3 – 6 hours",
    firstTimerFriendly: "Scalable from minimalist geometric bands",
    tag: "02 · Contrast",
    image: "/images/portfolio/blackwork-1.jpg",
  },
  {
    id: "fine-line",
    title: "Fine Line",
    subtitle: "Whisper-thin botanicals & ear compositions",
    description:
      "Clean single-needle precision for floral stems, delicate silhouettes, monograms, and breathable ear tattoos paired with piercings.",
    idealPlacement: "Collarbone, wrist, ear, inner forearm",
    sessionEstimate: "1 – 3 hours",
    firstTimerFriendly: "Our #1 choice for gentle first tattoos",
    tag: "03 · Precision",
    image: "/images/portfolio/fineline-1.jpg",
  },
  {
    id: "old-school-flash",
    title: "Old School Flash",
    subtitle: "Original flash right off the studio wall",
    description:
      "Punchy traditional silhouettes, illustrated banners, bold black outlines, and collectible 'Tattoo Weekend' flash off our Sector 27D wall.",
    idealPlacement: "Upper arm, forearm, outer calf",
    sessionEstimate: "1.5 – 3.5 hours",
    firstTimerFriendly: "Pick ready-to-ink original wall flash",
    tag: "04 · Wall Flash",
    image: "/images/portfolio/traditional-1.jpg",
  },
  {
    id: "spiritual-custom",
    title: "Spiritual & Custom",
    subtitle: "From first conversation to sacred form",
    description:
      "Bespoke Indian symbolism—Lord Shiva, Trishul, Damru, Third Eye, and chakra spine layouts drawn to align with your posture.",
    idealPlacement: "Upper back, spine, shoulder, forearm",
    sessionEstimate: "3 – 7 hours",
    firstTimerFriendly: "Custom drawn collaboratively at your pace",
    tag: "05 · Sacred",
    image: "/images/portfolio/lettering-1.jpg",
  },
  {
    id: "japanese-color",
    title: "Japanese & Color",
    subtitle: "Made to stand apart since 2010",
    description:
      "Vibrant serpents, peonies, chrysanthemums with barbed wire, and illustrative color compositions saturated cleanly to hold brilliance.",
    idealPlacement: "Torso, full sleeve, thigh, calf",
    sessionEstimate: "3 – 8 hours",
    firstTimerFriendly: "Available in vibrant mid-scale pieces",
    tag: "06 · Color",
    image: "/images/portfolio/realism-2.jpg",
  },
  {
    id: "cover-ups",
    title: "Cover-ups",
    subtitle: "Thoughtful rebirth over old ink",
    description:
      "Strategic flow, organic texture, and tonal layering to transform faded or unwanted marks into confident custom artwork.",
    idealPlacement: "Any existing tattoo placement",
    sessionEstimate: "2 – 6 hours",
    firstTimerFriendly: "Honest in-person consults & stencil tests",
    tag: "07 · Renewal",
    image: "/images/portfolio/coverup-1.jpg",
  },
  {
    id: "piercings",
    title: "Piercings",
    subtitle: "Sterile studio precision & ear curation",
    description:
      "Dedicated hygienic piercing sessions in Sector 27D—from helix, tragus, and lobe curations to nose and curated ear stacks.",
    idealPlacement: "Ear curation, septum, nostril, eyebrow",
    sessionEstimate: "20 – 40 mins",
    firstTimerFriendly: "Calm guidance & single-use sterile needles",
    tag: "08 · Studio Care",
    image: "/images/portfolio/minimal-1.jpg",
  },
];
