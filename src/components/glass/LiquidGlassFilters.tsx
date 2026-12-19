"use client";

import React from "react";
import { useGlassContext } from "./GlassContext";

/**
 * Global SVG Filters for Apple-style Liquid Glass:
 * 1. #liquid-lens: Organic turbulent displacement lensing for hero & large panels (Chromium)
 * 2. #liquid-lens-hover: Subtle intensification on pointer hover
 * 3. #liquid-goo: Metaball/gooey merge for floating orbs and sliding navbar pills
 */
export function LiquidGlassFilters() {
  const { tokens } = useGlassContext();

  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none fixed h-0 w-0 overflow-hidden opacity-0"
      focusable="false"
    >
      <defs>
        <filter
          id="liquid-lens"
          x="-12%"
          y="-12%"
          width="124%"
          height="124%"
          colorInterpolationFilters="sRGB"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency={`${tokens.turbulenceFreq} ${tokens.turbulenceFreq * 1.15}`}
            numOctaves={2}
            seed={11}
            result="rawNoise"
          />
          <feGaussianBlur in="rawNoise" stdDeviation="2.4" result="smoothMap" />
          <feDisplacementMap
            in="SourceGraphic"
            in2="smoothMap"
            scale={tokens.refractionScale}
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>

        <filter
          id="liquid-lens-hover"
          x="-12%"
          y="-12%"
          width="124%"
          height="124%"
          colorInterpolationFilters="sRGB"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency={`${tokens.turbulenceFreq * 1.1} ${tokens.turbulenceFreq * 1.2}`}
            numOctaves={2}
            seed={11}
            result="rawNoise"
          />
          <feGaussianBlur in="rawNoise" stdDeviation="2.1" result="smoothMap" />
          <feDisplacementMap
            in="SourceGraphic"
            in2="smoothMap"
            scale={Math.round(tokens.refractionScale * 1.32)}
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>

        <filter id="liquid-goo">
          <feGaussianBlur in="SourceGraphic" stdDeviation="8" result="blur" />
          <feColorMatrix
            in="blur"
            mode="matrix"
            values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9"
            result="goo"
          />
          <feComposite in="SourceGraphic" in2="goo" operator="atop" />
        </filter>
      </defs>
    </svg>
  );
}
