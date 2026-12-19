/**
 * Resident Artist Profiles — Grounded in @immortal_tattoos Instagram Credits & Highlights
 * TODO: Replace placeholder studio portrait files when adding new high-res artist portraits.
 */

export interface ArtistProfile {
  id: string;
  name: string;
  handle: string;
  instagramUrl: string;
  role: string;
  specialty: string;
  styles: string[];
  experience: string;
  /** TODO: Replace with verified studio portrait of each artist */
  image: string;
  bio: string;
  firstTimerNote: string;
  signaturePiece: string;
  accentHue: string;
}

export const ARTISTS_DATA: ArtistProfile[] = [
  {
    id: "rishabh",
    name: "Rishabh",
    handle: "@immortal.rishabh_chandigarh",
    instagramUrl: "https://www.instagram.com/immortal_tattoos/",
    role: "Founder & Lead Artist",
    specialty: "Custom Sleeves · Realism · Narrative Collaborations",
    styles: ["Realism", "Custom Designs", "Cover-ups"],
    experience: "Since 2010 · Chandigarh",
    // TODO: Replace SVG crest placeholder with a real portrait of Rishabh
    image: "/images/artists/rishabh.svg",
    bio: "Founding Immortal Tattoos in 2010, Rishabh helped shape Chandigarh's modern tattoo culture—known for calm leadership, bespoke large-scale storytelling, and landmark collaborations including Seedhe Maut × Immortal Tattoos.",
    firstTimerNote:
      "Patient from the very first sketch—breaks down scale, placement, and aging openly so nervous first-timers feel right at home.",
    signaturePiece: "Custom realism portraits, narrative sleeves & Seedhe Maut studio collab",
    accentHue: "rgba(200, 162, 94, 0.24)",
  },
  {
    id: "akshay",
    name: "Akshay Kashyap",
    handle: "@akshay.immortals",
    instagramUrl: "https://www.instagram.com/akshay.immortals/",
    role: "Senior Tattoo Artist",
    specialty: "Surreal Blackwork · Micro-Realism · Personal Tributes",
    styles: ["Blackwork", "Realism", "Fine Line"],
    experience: "Featured @immortal_tattoos Artist",
    // TODO: Replace with verified studio photo of Akshay Kashyap
    image: "/images/artists/akshay.jpg",
    bio: "Credited on standout studio pieces like 'Crawling beyond perception' and bespoke memorial summit medallions, Akshay balances surreal blackwork contrast with deeply meaningful micro-realism.",
    firstTimerNote:
      "Calm, humble, and detail-obsessed—takes extra care mapping anatomical flow and explaining healing day by day.",
    signaturePiece: "Surreal Eye-Spider blackwork & Nirmal 'Nims Dai' Purja summit tribute",
    accentHue: "rgba(237, 232, 224, 0.18)",
  },
  {
    id: "manav",
    name: "Manav",
    handle: "@manavdamir",
    instagramUrl: "https://www.instagram.com/manavdamir/",
    role: "Tattoo & Piercing Artist",
    specialty: "Ornamental Fine Line · Neo-Tribal · Curated Piercings",
    styles: ["Fine Line", "Blackwork", "Piercings"],
    experience: "Resident Artist & Piercer",
    // TODO: Replace SVG placeholder with a real portrait of Manav
    image: "/images/artists/manav.svg",
    bio: "Featured across Immortal Tattoos' Piercings and ornamental fine-line showcases, Manav pairs precision ear & body piercings with fluid blackwork and neo-tribal flow built around your silhouette.",
    firstTimerNote:
      "Warm, gentle hands—a go-to for first fine-line tokens, delicate ear compositions, and hygienic first piercings.",
    signaturePiece: "Ornamental ear blackwork paired with curated studio piercings",
    accentHue: "rgba(139, 26, 26, 0.24)",
  },
];
