"use client";

import React, { useState } from "react";
import { Compass, ExternalLink, Navigation } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { LiquidGlass } from "@/components/glass/LiquidGlass";
import { LiquidButton } from "@/components/glass/LiquidButton";
import { useStudioStatus } from "@/hooks/useStudioStatus";

export function LocationSection() {
  const [mapMode, setMapMode] = useState<"satellite" | "map">("satellite");
  const status = useStudioStatus();

  const mapTypeParam = mapMode === "satellite" ? "k" : "m";
  const embedSrc = `https://www.google.com/maps?q=Immortal+Tattoos,+SCO+8,+Sector+27D,+Chandigarh+160019&t=${mapTypeParam}&z=18&hl=en&ie=UTF8&iwloc=&output=embed`;

  return (
    <section
      id="location"
      data-glass-tint="deep-charcoal"
      className="relative px-4 py-24 md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-semibold tracking-[0.26em] text-[#4A3CC9] uppercase">
              09 · Visit The Sanctuary
            </span>
            <h2 className="mt-2 font-display text-4xl text-[#141414] md:text-6xl">
              Sector 27D · Chandigarh
            </h2>
          </div>

          <LiquidButton
            variant="glass"
            size="sm"
            onClick={() => setMapMode((m) => (m === "satellite" ? "map" : "satellite"))}
          >
            <Compass className="h-3.5 w-3.5 text-[#B37E24]" />
            {mapMode === "satellite" ? "Switch to Street Map" : "Switch to Satellite View"}
          </LiquidButton>
        </div>

        <LiquidGlass tier="panel" radius="panel" className="relative overflow-hidden p-3 md:p-4">
          <div className="relative h-[340px] w-full overflow-hidden rounded-[24px] bg-[#141416] sm:h-[480px] md:h-[520px]">
            <iframe
              key={mapMode}
              title={`Immortal Tattoos Sector 27D Chandigarh Google Maps (${mapMode})`}
              src={embedSrc}
              loading="eager"
              allowFullScreen
              className="h-full w-full border-0"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/* Noir Luxury Concierge Info Window: flows below map on mobile, floats over map on desktop */}
          <div className="mt-3 sm:pointer-events-auto sm:absolute sm:bottom-11 sm:left-9 sm:z-20 sm:mt-0 sm:w-[335px]">
            <LiquidGlass tone="noir" tier="control" scrim radius="inner" className="p-5">
              <div className="flex items-center justify-between text-[10px] font-semibold tracking-[0.2em] text-[#DFB664] uppercase">
                <span>{SITE_CONFIG.address.plusCode}</span>
                <span>{status.badgeText}</span>
              </div>

              <h3 className="mt-1.5 font-display text-2xl text-[#F5EFE6]">
                {SITE_CONFIG.name}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#F5EFE6]/78">
                {SITE_CONFIG.address.full}
              </p>

              <div className="mt-4 flex flex-wrap gap-2.5">
                <a
                  href={SITE_CONFIG.address.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#DFB664]/65 bg-gradient-to-r from-[#DFB664] to-[#B37E24] px-4 py-2 text-xs font-semibold tracking-[0.14em] text-[#111113] uppercase transition-all hover:brightness-110"
                >
                  <Navigation className="h-3.5 w-3.5" />
                  Get Directions
                </a>

                <a
                  href={SITE_CONFIG.address.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium tracking-[0.14em] text-[#F5EFE6] uppercase transition-colors hover:border-[#DFB664]"
                >
                  Open Maps
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </LiquidGlass>
          </div>
        </LiquidGlass>
      </div>
    </section>
  );
}
