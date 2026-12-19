"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HeartHandshake, Play } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { LiquidGlass } from "@/components/glass/LiquidGlass";
import { LiquidButton } from "@/components/glass/LiquidButton";
import { StudioCrest, StudioLogoSeal } from "@/components/ui/StudioCrest";
import { useGlassContext } from "@/components/glass/GlassContext";

gsap.registerPlugin(ScrollTrigger);

const PHILOSOPHY_LINES = [
  "Transforming pain into art since 2010.",
  "First tattoo? You're in safe hands.",
  "A creative home of flash walls, acoustic nights, and zero ego.",
];

export function PhilosophySection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const imageWrapRef = useRef<HTMLDivElement | null>(null);
  const { prefersReducedMotion } = useGlassContext();

  useEffect(() => {
    if (prefersReducedMotion || typeof window === "undefined") return;
    const section = sectionRef.current;
    const imageWrap = imageWrapRef.current;
    if (!section || !imageWrap) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        const lines = gsap.utils.toArray<HTMLElement>(".philosophy-line");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "+=115%",
            pin: true,
            scrub: 0.8,
          },
        });

        tl.fromTo(
          lines,
          { opacity: 0.16, y: 24 },
          { opacity: 1, y: 0, stagger: 0.25, duration: 0.6 },
          0
        );

        tl.fromTo(
          imageWrap,
          { rotate: -3.5, scale: 0.94, y: 28 },
          { rotate: 2.2, scale: 1.03, y: -24, duration: 1 },
          0
        );
      });
    }, section);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="philosophy"
      data-glass-tint="warm-gold"
      className="relative flex min-h-[90vh] items-center overflow-hidden px-4 py-24 md:px-10 lg:py-28"
    >
      {/* Subtle Sunburst & Sacred Triangle Logo Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/2 hidden -translate-y-1/2 text-[#141414] opacity-[0.045] lg:block"
      >
        <StudioCrest className="h-[460px] w-[460px]" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left: Editorial Copy & Inclusivity Badge */}
        <div className="space-y-8 lg:col-span-6">
          <div>
            <span className="text-xs font-semibold tracking-[0.26em] text-[#B37E24] uppercase">
              01 · Philosophy · {SITE_CONFIG.established}
            </span>
            <h2 className="mt-3 font-display text-4xl leading-[1.06] text-[#141414] md:text-6xl">
              Made to Stand Apart.
            </h2>
          </div>

          <div className="space-y-4">
            {PHILOSOPHY_LINES.map((line, i) => (
              <p
                key={i}
                className="philosophy-line font-display text-2xl leading-snug text-[#1E1D1B] md:text-3xl"
              >
                {line}
              </p>
            ))}
          </div>

          <p className="max-w-xl text-sm leading-relaxed text-[#4E4C47] md:text-base">
            Upstairs at {SITE_CONFIG.address.line1}, Immortal Tattoos blends heritage flash-wall
            craft with a warm, unhurried vibe—complete with ring-light precision, friendly artists,
            and occasional studio guitar jams.{" "}
            <span className="font-semibold text-[#9E1C26]">{SITE_CONFIG.bookingPolicy}.</span>
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <LiquidButton
              href={SITE_CONFIG.contact.youtubeFilmUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="glass"
              size="sm"
            >
              <Play className="h-3.5 w-3.5 text-[#B8232E]" />
              Watch &ldquo;Transforming Pain Into Art&rdquo;
            </LiquidButton>
          </div>

          {/* Warm LGBTQ+ Friendly Studio Liquid Glass Badge */}
          <LiquidGlass tier="control" interactive scrim radius="panel" className="inline-block p-4 md:p-5">
            <div className="flex items-center gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#B37E24]/45 bg-gradient-to-br from-[#FBE9E7] via-[#FEF3C7] to-[#E0E7FF] text-[#B8232E]">
                <HeartHandshake className="h-5 w-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold tracking-wide text-[#141414]">
                    {SITE_CONFIG.inclusivity.badgeTitle}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-2 w-10 rounded-full bg-gradient-to-r from-[#E5484D] via-[#F59E0B] via-[#10B981] to-[#6366F1]"
                  />
                </div>
                <p className="mt-0.5 text-xs text-[#525252]">
                  {SITE_CONFIG.inclusivity.badgeSubtitle}
                </p>
              </div>
            </div>
          </LiquidGlass>
        </div>

        {/* Right: Parallax Studio Gallery Frame */}
        <div className="relative lg:col-span-6">
          <div ref={imageWrapRef} className="relative">
            <LiquidGlass tier="panel" radius="panel" className="p-3 md:p-4">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[22px] md:rounded-[26px]">
                {/* TODO: Replace with authentic studio interior photograph */}
                <Image
                  src="/images/studio/studio-philosophy.jpg"
                  alt="Immortal Tattoos Chandigarh serene studio workstation in dark stone and brushed brass"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141414]/45 via-transparent to-transparent" />
              </div>
            </LiquidGlass>

            {/* Floating Second Layer Noir Atelier Plaque */}
            <LiquidGlass
              tone="noir"
              tier="control"
              radius="inner"
              scrim
              className="mt-4 p-4 sm:absolute sm:-bottom-6 sm:-left-6 sm:mt-0 sm:max-w-[275px]"
            >
              <div className="flex items-start gap-3">
                <StudioLogoSeal size={38} />
                <p className="text-xs leading-relaxed text-[#F5EFE6]/85">
                  <strong className="text-[#DFB664]">1,495+ pieces &amp; 32.6K+ community</strong>{" "}
                  on {SITE_CONFIG.contact.instagramHandle} · Rated{" "}
                  <span className="font-semibold text-[#FF858E]">4.8★</span> across 692 Google
                  reviews.
                </p>
              </div>
            </LiquidGlass>
          </div>
        </div>
      </div>
    </section>
  );
}
