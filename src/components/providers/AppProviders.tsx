"use client";

import React, { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GlassProvider, useGlassContext } from "@/components/glass/GlassContext";
import { LiquidGlassFilters } from "@/components/glass/LiquidGlassFilters";
import { InkAmbienceBg } from "@/components/glass/InkAmbienceBg";
import { SoundProvider } from "@/hooks/useSoundFX";
import { BookingSelectionProvider } from "./BookingContext";
import { Preloader } from "@/components/chrome/Preloader";
import { ScrollProgress } from "@/components/chrome/ScrollProgress";
import { InkCursor } from "@/components/chrome/InkCursor";
import { PageTransition } from "@/components/chrome/PageTransition";
import { Navbar } from "@/components/chrome/Navbar";
import { FloatingActions } from "@/components/chrome/FloatingActions";

gsap.registerPlugin(ScrollTrigger);

function LenisSmoothScroll() {
  const { prefersReducedMotion } = useGlassContext();

  useEffect(() => {
    if (prefersReducedMotion || typeof window === "undefined") return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const rafTick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(rafTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(rafTick);
      lenis.destroy();
    };
  }, [prefersReducedMotion]);

  return null;
}

export function AppProviders({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isRemovalPage = pathname?.startsWith("/tattoo-removal");

  return (
    <GlassProvider>
      <SoundProvider>
        <BookingSelectionProvider>
          <LenisSmoothScroll />
          {!isRemovalPage && (
            <>
              <LiquidGlassFilters />
              <InkAmbienceBg />

              {/* Subtle grain & gallery vignette over ambience, kept crisp for light sections & glass */}
              <div
                aria-hidden="true"
                className="film-grain-overlay pointer-events-none fixed inset-0 z-[55]"
              />
              <div
                aria-hidden="true"
                className="studio-vignette pointer-events-none fixed inset-0 -z-10"
              />

              <Preloader />
              <ScrollProgress />
              <InkCursor />
              <Navbar />
            </>
          )}

          <PageTransition>{children}</PageTransition>

          {!isRemovalPage && <FloatingActions />}
        </BookingSelectionProvider>
      </SoundProvider>
    </GlassProvider>
  );
}
