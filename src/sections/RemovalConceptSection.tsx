"use client";

import React from "react";
import { REMOVAL_CONFIG } from "@/data/removal";
import { InkEraserHero } from "@/components/removal/InkEraserHero";

/**
 * Homepage Section recreating the exact "Tattoo Removal Landing Page Concept" video hero live,
 * linking visitors into /tattoo-removal for the full removal services, pricing, and booking experience.
 */
export function RemovalConceptSection() {
  return (
    <InkEraserHero
      embedded
      eyebrowNote={REMOVAL_CONFIG.pageTitle}
      ctaHref="/tattoo-removal"
      ctaLabel="SEE RESULTS"
    />
  );
}
