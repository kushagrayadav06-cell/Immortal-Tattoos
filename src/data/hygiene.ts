/**
 * Hygiene Pillars & Interactive Aftercare Checklist
 */

export interface HygienePillar {
  id: string;
  badge: string;
  title: string;
  description: string;
}

export interface AftercarePhase {
  phase: string;
  timeframe: string;
  steps: string[];
}

export const HYGIENE_PILLARS: HygienePillar[] = [
  {
    id: "single-use",
    badge: "01 · Sterile Cartridges",
    title: "100% Single-Use Needles",
    description:
      "Every cartridge needle is medical-grade, EO-gas sterilized, and unsealed directly in front of you before your session begins—and safely disposed immediately after.",
  },
  {
    id: "clean-studio",
    badge: "02 · Studio Protocol",
    title: "Spotless, Calm Environment",
    description:
      "Workstations, armrests, and clip cords are wrapped in fresh barrier film between every single guest and sanitized with hospital-grade surface disinfectants.",
  },
  {
    id: "vegan-inks",
    badge: "03 · Pure Pigments",
    title: "Certified Skin-Safe Inks",
    description:
      "We pour only globally certified, skin-safe pigments into single-use ink caps for each session—delivering rich blacks that stay true without harshness.",
  },
  {
    id: "guided-care",
    badge: "04 · Post-Session Support",
    title: "Guided Aftercare & Check-ins",
    description:
      "You leave with crystal-clear healing instructions and direct WhatsApp access to your artist so your tattoo settles crisp, vibrant, and comfortable.",
  },
];

export const AFTERCARE_CHECKLIST: AftercarePhase[] = [
  {
    phase: "First 24 Hours",
    timeframe: "Day 1",
    steps: [
      "Keep the studio protective wrap on for the duration advised by your artist (typically 3–4 hours for cling wrap, or 24–72 hours for breathable second-skin film).",
      "Wash your hands thoroughly with mild antibacterial soap before gently rinsing the tattoo with lukewarm water.",
      "Pat dry gently using a clean, lint-free paper towel—never rub with a bath towel.",
    ],
  },
  {
    phase: "Soothing & Moisturizing",
    timeframe: "Days 2 – 7",
    steps: [
      "Apply a whisper-thin layer of fragrance-free aftercare balm or gentle lotion 2–3 times daily. Skin should feel lightly hydrated, never glossy or suffocated.",
      "Wear loose, breathable cotton clothing over the fresh piece to avoid friction.",
      "Light flaking or mild itching is normal healing—never pick, peel, or scratch.",
    ],
  },
  {
    phase: "Long-Term Radiance",
    timeframe: "Weeks 2 – 4+",
    steps: [
      "Avoid swimming pools, hot tubs, saunas, and direct harsh sunlight for at least 2–3 weeks while the dermis seals.",
      "Skip heavy gym sweat friction on the exact tattooed zone for the first 4–5 days.",
      "Once fully healed, apply SPF 50+ outdoors to keep fine lines sharp and blacks deep for decades.",
    ],
  },
];
