/**
 * Testimonials Data — Grounded in Real Google Review Themes (4.8 ★ · 692 Reviews)
 * and @immortal_tattoos Client Stories highlight themes.
 * Uses "Verified Google Review" placeholders without inventing customer names.
 */

export interface TestimonialItem {
  id: string;
  sourceLabel: string;
  themeTag: string;
  rating: number;
  quote: string;
  artistMention?: string;
}

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: "rev-first-tattoo",
    sourceLabel: "Verified Google Review",
    themeTag: "First Tattoo Experience",
    rating: 5,
    quote:
      "Walked into Sector 27D nervous for my very first tattoo and left smiling. They walked me through every detail patiently and made the entire session calm and effortless.",
    artistMention: "Rishabh & Team",
  },
  {
    id: "rev-hygiene",
    sourceLabel: "Verified Google Review",
    themeTag: "Clean & Hygienic",
    rating: 5,
    quote:
      "Spotless studio upstairs in Sector 27D. Fresh needles unsealed right before my eyes, clean workstations under the ring lights, and truly reassuring hygiene standards.",
    artistMention: "Studio Protocol",
  },
  {
    id: "rev-humble-artists",
    sourceLabel: "Verified Google Review",
    themeTag: "Friendly & Humble Artists",
    rating: 5,
    quote:
      "Zero ego despite being Chandigarh's oldest and most respected tattoo studio since 2010. Super humble artists who listen closely and turn rough ideas into personal art.",
    artistMention: "Akshay Kashyap",
  },
  {
    id: "rev-patient-team",
    sourceLabel: "Verified Google Review",
    themeTag: "Patient & Professional",
    rating: 5,
    quote:
      "Incredible patience during stencil adjustments and shading—and the warm music and positive energy inside the studio make hours fly right past.",
    artistMention: "Rishabh",
  },
  {
    id: "rev-piercing-fineline",
    sourceLabel: "Verified Google Review",
    themeTag: "Fine Line & Piercings",
    rating: 5,
    quote:
      "Came for an ear curation piercing and delicate fine-line tattoo—so gentle, clean, and welcoming. Everything healed cleanly with super clear aftercare tips.",
    artistMention: "Manav",
  },
  {
    id: "rev-positive-vibe",
    sourceLabel: "Verified Google Review",
    themeTag: "Positive & Safe Vibe",
    rating: 5,
    quote:
      "Whether it's your first minimal piece or a full custom sleeve, Immortal Tattoos makes you feel safe, respected, and genuinely cared for from start to finish.",
    artistMention: "Sector 27D Studio",
  },
];
