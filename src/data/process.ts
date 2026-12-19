/**
 * The 5-Step Tattoo Process — Reflects @immortal_tattoos Consultation-to-Aftercare Ritual
 */

export interface ProcessStep {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  reassurance: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Consultation",
    subtitle: "Taking appointments | Walk-ins welcome",
    description:
      "Meet Rishabh, Akshay Kashyap, or Manav upstairs at SCO 8 (First Floor), Sector 27D—or message us on Instagram / WhatsApp. Bring references, wall flash favorites, or an unwritten story; we listen without ego.",
    reassurance: "First timer? Ask every question you have—our team is known for zero-rush guidance.",
  },
  {
    number: "02",
    title: "Design",
    subtitle: "Custom tattooing since 2010",
    description:
      "Whether it is a custom Lord Shiva spine layout, surreal blackwork, or delicate fine-line tribute, your artist composes original artwork shaped around your anatomy and muscle contour.",
    reassurance: "Unhurried sketch refinements until every detail feels unmistakably yours.",
  },
  {
    number: "03",
    title: "Stencil",
    subtitle: "Preview exact scale under studio lighting",
    description:
      "We sanitize the skin and place a clean thermal stencil. Check it naturally in the mirror, move around under our Sector 27D track lights, and dial in position before anything begins.",
    reassurance: "We adjust size and alignment as many times as it takes for 100% confidence.",
  },
  {
    number: "04",
    title: "Ink",
    subtitle: "Ring-light precision & calm studio energy",
    description:
      "Settle in surrounded by framed flash walls and warm studio acoustics. Sealed single-use cartridge needles are opened right in front of you—with unhurried breaks whenever you want.",
    reassurance: "Steady hands, humble team, and genuine Sector 27D camaraderie.",
  },
  {
    number: "05",
    title: "Aftercare",
    subtitle: "Transforming pain into art that lasts",
    description:
      "We dress your piece in breathable medical barrier film, review clear healing habits, and stay reachable on WhatsApp or Instagram DMs throughout your entire healing journey.",
    reassurance: "Complimentary healing check-ins at our Sector 27D studio anytime.",
  },
];
