import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_CONFIG.name} · Sector 27D, Chandigarh`,
    short_name: SITE_CONFIG.name,
    description: SITE_CONFIG.description,
    start_url: "/",
    display: "standalone",
    background_color: "#F2F2F2",
    theme_color: "#111113",
    icons: [
      {
        src: SITE_CONFIG.logoUrl,
        sizes: "384x384",
        type: "image/png",
      },
    ],
  };
}
