"use client";

import React, { useEffect, useRef } from "react";
import { MARQUEE_STYLES } from "@/data/services";
import { LogoMotifMark } from "@/components/ui/StudioCrest";

const MARQUEE_PASS = [...MARQUEE_STYLES, ...MARQUEE_STYLES];

const MOTIF_VARIANTS = ["eye", "triangle", "tools", "sunburst"] as const;
const MOTIF_COLORS = ["text-[#DFB664]", "text-[#E25560]", "text-[#8980F5]"] as const;

function MarqueeGroup({ hidden }: { hidden?: boolean }) {
  return (
    <div aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {MARQUEE_PASS.map((style, idx) => (
        <div key={`${style}-${idx}`} className="flex shrink-0 items-center gap-8 pr-8">
          <span className="font-display pointer-events-none text-2xl font-medium tracking-[0.09em] text-[#F5EFE6] uppercase transition-colors md:text-4xl">
            {style}
          </span>
          <span aria-hidden="true" className={`shrink-0 ${MOTIF_COLORS[idx % MOTIF_COLORS.length]}`}>
            <LogoMotifMark
              variant={MOTIF_VARIANTS[idx % MOTIF_VARIANTS.length]}
              className="h-4 w-4 md:h-5 md:w-5"
            />
          </span>
        </div>
      ))}
    </div>
  );
}

export function MarqueeSection() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const groupRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const track = trackRef.current;
    const group = groupRef.current;
    if (!track || !group) return;

    let loopWidth = group.getBoundingClientRect().width;
    const ro = new ResizeObserver(() => {
      const next = group.getBoundingClientRect().width;
      if (next > 0) loopWidth = next;
    });
    ro.observe(group);

    let offset = 0;
    let lastTime = performance.now();
    let lastScrollY = window.scrollY;
    let boost = 0;
    let rafId = 0;

    // Continuous GPU-translated ticker: immune to prefers-reduced-motion, hover, focus, or text carets
    const tick = (now: number) => {
      const dt = Math.min(Math.max((now - lastTime) / 1000, 0), 0.05);
      lastTime = now;

      const currentY = window.scrollY;
      const scrollDelta = Math.abs(currentY - lastScrollY);
      lastScrollY = currentY;

      boost = Math.max(boost * 0.92, Math.min(220, scrollDelta * 3.2));
      const speedPxPerSec = 78 + boost;

      if (loopWidth > 1) {
        offset = (offset + speedPxPerSec * dt) % loopWidth;
        track.style.transform = `translate3d(${-offset.toFixed(2)}px, 0, 0)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  return (
    <section
      id="marquee"
      data-glass-tint="warm-gold"
      aria-label="Tattoo specialties"
      className="relative overflow-hidden border-y border-[#C59B43]/45 bg-[#111113] py-5 shadow-[0_14px_40px_rgba(14,14,18,0.16)] select-none md:py-7"
    >
      <div ref={trackRef} className="flex w-max items-center whitespace-nowrap will-change-transform">
        <div ref={groupRef} className="flex shrink-0 items-center">
          <MarqueeGroup />
        </div>
        <MarqueeGroup hidden />
      </div>
    </section>
  );
}
