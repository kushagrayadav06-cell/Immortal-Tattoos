"use client";

import React from "react";
import Image from "next/image";
import { SITE_CONFIG } from "@/data/site";
import { cn } from "@/lib/utils";

const SUNBURST_ANGLES = Array.from({ length: 24 }, (_, i) => i * 15);
const TICK_ANGLES = Array.from({ length: 36 }, (_, i) => i * 10);

/**
 * Authentic circular seal logo for Immortal Tattoos (Since 2010)
 * featuring the all-seeing sunburst eye framed by tattoo needle, pencil & brush.
 */
export function StudioLogoSeal({
  size = 44,
  ring = false,
  className,
  priority = false,
}: {
  size?: number;
  ring?: boolean;
  className?: string;
  priority?: boolean;
}) {
  return (
    <span
      style={{ width: size, height: size }}
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center rounded-full",
        className
      )}
    >
      {ring && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-1.5 rounded-full border border-dashed border-[#B37E24]/55"
        />
      )}
      <Image
        src={SITE_CONFIG.logoUrl}
        alt={`${SITE_CONFIG.name} · ${SITE_CONFIG.established} official circular seal`}
        width={size}
        height={size}
        priority={priority}
        className="h-full w-full rounded-full bg-white object-cover shadow-[0_2px_10px_rgba(20,20,24,0.16)]"
      />
    </span>
  );
}

/**
 * Vector emblem echoing @immortal_tattoos' iconic circular seal:
 * 360° degree-tick compass rim, sunburst rays, all-seeing eye & needle/pencil/brush triangle.
 */
export function StudioCrest({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
      {/* Outer circular seal & 360° degree ticks */}
      <circle cx="60" cy="60" r="55" stroke="currentColor" strokeWidth="1.4" strokeOpacity="0.85" />
      <circle cx="60" cy="60" r="46" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.55" />
      {TICK_ANGLES.map((deg) => {
        const rad = (deg * Math.PI) / 180;
        const r1 = deg % 30 === 0 ? 41 : 43;
        return (
          <line
            key={deg}
            x1={60 + Math.cos(rad) * r1}
            y1={60 + Math.sin(rad) * r1}
            x2={60 + Math.cos(rad) * 46}
            y2={60 + Math.sin(rad) * 46}
            stroke="currentColor"
            strokeWidth={deg % 30 === 0 ? "1.1" : "0.65"}
            strokeOpacity="0.55"
          />
        );
      })}

      {/* Subtle sunburst rays radiating behind eye */}
      {SUNBURST_ANGLES.map((deg) => {
        const rad = (deg * Math.PI) / 180;
        return (
          <line
            key={deg}
            x1={60 + Math.cos(rad) * 16}
            y1={60 + Math.sin(rad) * 16}
            x2={60 + Math.cos(rad) * 38}
            y2={60 + Math.sin(rad) * 38}
            stroke="currentColor"
            strokeWidth="0.8"
            strokeOpacity="0.28"
          />
        );
      })}

      {/* Sacred triangle: tattoo needle left, pencil right, brush bottom */}
      <polygon
        points="60,21 93,83 27,83"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
        fill="rgba(179,126,36,0.08)"
      />
      {/* Left needle eyelet & bottom brush tip cues */}
      <circle cx="24" cy="83" r="2.2" stroke="currentColor" strokeWidth="1.1" />
      <path d="M90 83 L100 81 L94 86 Z" fill="currentColor" fillOpacity="0.75" />

      {/* All-seeing eye center */}
      <path
        d="M41 60C47 51 53.5 47.5 60 47.5C66.5 47.5 73 51 79 60C73 69 66.5 72.5 60 72.5C53.5 72.5 47 69 41 60Z"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="rgba(255,255,255,0.65)"
      />
      <circle cx="60" cy="60" r="6" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="60" cy="60" r="2.4" fill="#B8232E" />
      <circle cx="62" cy="58" r="1" fill="#FFFFFF" />
    </svg>
  );
}

/**
 * Miniature decorative motifs drawn directly from the Immortal Tattoos logo:
 * - "eye": Sunburst All-Seeing Eye
 * - "triangle": Sacred Tool Triangle (Needle / Pencil / Brush)
 * - "tools": Crossed Tattoo Needle & Paintbrush
 * - "sunburst": Radial Degree-Tick Seal Compass
 */
export function LogoMotifMark({
  variant = "eye",
  className = "h-5 w-5",
}: {
  variant?: "eye" | "triangle" | "tools" | "sunburst";
  className?: string;
}) {
  if (variant === "eye") {
    return (
      <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
        <path
          d="M4 16C7.8 10.5 11.8 8.5 16 8.5C20.2 8.5 24.2 10.5 28 16C24.2 21.5 20.2 23.5 16 23.5C11.8 23.5 7.8 21.5 4 16Z"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <circle cx="16" cy="16" r="4.2" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="16" cy="16" r="1.6" fill="currentColor" />
        <line x1="16" y1="3" x2="16" y2="6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        <line x1="16" y1="26" x2="16" y2="29" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    );
  }

  if (variant === "triangle") {
    return (
      <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
        <polygon points="16,4 27,25 5,25" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        <circle cx="4" cy="25" r="1.5" stroke="currentColor" strokeWidth="1.1" />
        <circle cx="16" cy="17.5" r="2.2" fill="currentColor" />
      </svg>
    );
  }

  if (variant === "tools") {
    return (
      <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
        {/* Diagonal Tattoo Needle with Eyelet */}
        <line x1="6" y1="26" x2="25" y2="6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="5.5" cy="26.5" r="2" stroke="currentColor" strokeWidth="1.2" />
        {/* Diagonal Brush */}
        <line x1="7" y1="7" x2="23" y2="23" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M22.5 22.5 L28 24.5 L24.5 28 Z" fill="currentColor" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <circle cx="16" cy="16" r="12" stroke="currentColor" strokeWidth="1.2" strokeDasharray="2 2.5" />
      <circle cx="16" cy="16" r="5" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="16" cy="16" r="1.8" fill="currentColor" />
      <line x1="16" y1="1.5" x2="16" y2="4.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <line x1="16" y1="27.5" x2="16" y2="30.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <line x1="1.5" y1="16" x2="4.5" y2="16" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <line x1="27.5" y1="16" x2="30.5" y2="16" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}
