/**
 * Tattoo Removal Landing Page Concept — Data Module
 * Powered by Immortal Tattoos (Sector 27D, Chandigarh)
 */

export interface RemovalServiceItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  sessionsEstimate: string;
}

export interface RemovalProcessStep {
  step: string;
  title: string;
  detail: string;
}

export interface BeforeAfterCase {
  id: string;
  title: string;
  inkType: string;
  sessions: string;
  outcome: string;
  summary: string;
  image: string;
}

export interface RemovalPricingTier {
  id: string;
  tier: string;
  sizeRange: string;
  perSession: string;
  packageNote: string;
  features: string[];
  highlighted?: boolean;
}

export interface RemovalStory {
  id: string;
  tag: string;
  quote: string;
  context: string;
}

export const REMOVAL_CONFIG = {
  pageTitle: "Tattoo Removal Landing Page Concept",
  studioBrand: "Undo Studio · Immortal",
  hero: {
    headlineTop: "DROP THE",
    headlineInk: "INK",
    headlineRest: ", BE FREE",
    subHeading: "YOUR SKIN, RESTORED",
    subCopy:
      "We remove what no longer represents you. Safe, precise laser removal with results you can see after the very first session.",
    ctaPrimary: "SEE RESULTS",
    ctaNav: "START FRESH",
    graffitiWord: "START OVER",
    portraitTattooed: "/images/removal/portrait-tattooed.jpg",
    portraitClean: "/images/removal/portrait-clean.jpg",
  },
  navLeft: [
    { label: "HOME", href: "#removal-hero" },
    { label: "SERVICES", href: "#removal-services" },
    { label: "ABOUT US", href: "#removal-about" },
    { label: "GALLERY", href: "#removal-before-after" },
  ],
  navRight: [
    { label: "OUR PROCESS", href: "#removal-process" },
    { label: "BEFORE & AFTER", href: "#removal-before-after" },
    { label: "PRICING", href: "#removal-pricing" },
    { label: "REAL STORIES", href: "#removal-stories" },
  ],
  services: [
    {
      id: "full-clearance",
      number: "01",
      title: "Full Ink Clearance",
      subtitle: "Multi-wavelength Pico-laser precision",
      description:
        "Targeted ultra-short pulses shatter stubborn black, charcoal, and layered pigment particles safely without scarring surrounding skin.",
      sessionsEstimate: "5 – 8 sessions",
    },
    {
      id: "coverup-fading",
      number: "02",
      title: "Cover-up Lightening",
      subtitle: "Create breathing room for your next piece",
      description:
        "Just 2–3 lightening sessions dramatically lift heavy old blackwork so Vishal, Akshay, or Rishabh can ink any light, delicate cover-up cleanly.",
      sessionsEstimate: "2 – 3 sessions",
    },
    {
      id: "selective-edit",
      number: "03",
      title: "Selective Name & Detail Edit",
      subtitle: "Pinpoint micro-beam accuracy",
      description:
        "Remove a single date, name, or border cleanly while preserving the surrounding artwork completely untouched.",
      sessionsEstimate: "3 – 5 sessions",
    },
  ] satisfies RemovalServiceItem[],
  process: [
    {
      step: "01",
      title: "Skin & Ink Depth Mapping",
      detail:
        "We inspect ink density, depth, and undertone at SCO 8, Sector 27D so laser energy is calibrated gently for your exact skin tone.",
    },
    {
      step: "02",
      title: "Cryo-Cooling & Comfort Prep",
      detail:
        "Skin is cleansed and chilled prior to every pulse—making each short pass fast, controlled, and surprisingly tolerable.",
    },
    {
      step: "03",
      title: "Micro-Second Pigment Shattering",
      detail:
        "Ultra-short acoustic pulses break ink into microscopic fragments while leaving outer skin integrity intact.",
    },
    {
      step: "04",
      title: "Natural Clearance & Restored Skin",
      detail:
        "Your body gradually clears the lifted pigment over 6–8 weeks—revealing clearer skin ready for freedom or fresh custom ink.",
    },
  ] satisfies RemovalProcessStep[],
  beforeAfter: [
    {
      id: "case-forearm",
      title: "Dense Forearm Script Clearance",
      inkType: "Heavy Black Lettering",
      sessions: "6 Sessions · 8 Weeks Apart",
      outcome: "96% Visual Fading",
      summary: "Old dark script lifted progressively with smooth natural skin texture preserved.",
      image: "/images/portfolio/lettering-1.jpg",
    },
    {
      id: "case-shoulder",
      title: "Cover-Up Prep Lightening",
      inkType: "Faded Tribal / Blackwork",
      sessions: "3 Sessions",
      outcome: "72% Tone Lift",
      summary:
        "Lightened heavy black bands enough for a fine-line botanical rework without dark solid blocks.",
      image: "/images/portfolio/coverup-1.jpg",
    },
    {
      id: "case-wrist",
      title: "Minimal Wrist Mark Fade",
      inkType: "Fine Black Ink",
      sessions: "4 Sessions",
      outcome: "94% Cleared",
      summary: "Gentle wrist fading with calm cryo-cooling and guided SPF healing.",
      image: "/images/portfolio/minimal-1.jpg",
    },
  ] satisfies BeforeAfterCase[],
  pricing: [
    {
      id: "xs-micro",
      tier: "Micro / Fine Line",
      sizeRange: "Up to 2 × 2 inches",
      perSession: "₹2,000",
      packageNote: "3-Session Cover-up Fade Pack: ₹5,200",
      features: [
        "10-minute session length",
        "Skin-tone calibration & cooling",
        "Soothing recovery dressing",
      ],
    },
    {
      id: "medium-piece",
      tier: "Medium Studio Session",
      sizeRange: "Up to 5 × 5 inches",
      perSession: "₹4,200",
      packageNote: "5-Session Clearance Pack: ₹18,500",
      features: [
        "Full dual-wavelength treatment",
        "Free cover-up design consult",
        "WhatsApp healing check-ins",
      ],
      highlighted: true,
    },
    {
      id: "sleeve-section",
      tier: "Large / Half-Sleeve Zone",
      sizeRange: "6 × 8 inches+",
      perSession: "₹6,800",
      packageNote: "Custom multi-zone bundles available",
      features: [
        "Staged comfort-paced passes",
        "Medical barrier & recovery kit",
        "Priority Sector 27D slots",
      ],
    },
  ] satisfies RemovalPricingTier[],
  stories: [
    {
      id: "story-1",
      tag: "Cover-Up Lightening",
      quote:
        "Two lightening sessions at Sector 27D opened up my entire forearm so I didn't have to settle for a giant dark blob cover-up. Now I wear art I actually love.",
      context: "Verified Studio Guest · Chandigarh",
    },
    {
      id: "story-2",
      tag: "Calm & Honest Assessment",
      quote:
        "They told me upfront how many sessions my wrist script would take instead of overpromising one miracle session. Super clean setup and zero judgment.",
      context: "Verified Studio Guest · Sector 27D",
    },
    {
      id: "story-3",
      tag: "First Session Progress",
      quote:
        "Seeing the ink frost and fade steadily after session one gave me instant relief. The team checked in on healing over WhatsApp every step of the way.",
      context: "Verified Studio Guest · Mohali",
    },
  ] satisfies RemovalStory[],
} as const;
