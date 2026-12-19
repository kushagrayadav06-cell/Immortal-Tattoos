"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight, Film, Sparkles, Star } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { GLASS_SPRING } from "@/data/glass";
import { LiquidGlass } from "@/components/glass/LiquidGlass";
import { LiquidButton } from "@/components/glass/LiquidButton";
import { useGlassContext } from "@/components/glass/GlassContext";
import { useBookingSelection } from "@/components/providers/BookingContext";
import { LogoMotifMark, StudioCrest, StudioLogoSeal } from "@/components/ui/StudioCrest";

const InkHeroCanvas = dynamic(() => import("@/components/three/InkHeroCanvas"), {
  ssr: false,
  loading: () => null,
});

const HEADLINE_LETTERS = "IMMORTAL".split("");

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(true);
  const [webglReady, setWebglReady] = useState(true);
  const { capability, prefersReducedMotion } = useGlassContext();
  const { selectBookingTarget } = useBookingSelection();

  useEffect(() => {
    try {
      const testCanvas = document.createElement("canvas");
      const gl =
        testCanvas.getContext("webgl2") ||
        testCanvas.getContext("webgl") ||
        testCanvas.getContext("experimental-webgl");
      if (!gl) setWebglReady(false);
    } catch {
      setWebglReady(false);
    }
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const orbY1 = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const orbY2 = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const badgeY = useTransform(scrollYProgress, [0, 1], [0, -65]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      data-glass-tint="obsidian"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden px-4 pt-28 pb-16 md:px-10"
    >
      {/* Architectural Studio Coordinate Framing Hairlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-8 top-24 bottom-8 z-0 hidden rounded-[36px] border border-[#141414]/[0.06] md:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-8 left-12 z-10 hidden items-center gap-3 text-[10px] font-medium tracking-[0.26em] text-[#6E6A63] uppercase lg:flex"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#B37E24]" />
        <span>30.723° N · 76.797° E · Sector 27D</span>
      </div>

      {/* Subtle Architectural Crest & Protractor Dial Echoing the Studio Logo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center overflow-hidden"
      >
        <motion.div
          animate={prefersReducedMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 110, repeat: Infinity, ease: "linear" }}
          className="h-[460px] w-[460px] text-[#B37E24] opacity-[0.18] md:h-[580px] md:w-[580px]"
        >
          <StudioCrest className="h-full w-full" />
        </motion.div>
      </div>

      {/* 3D WebGL Scene (lazy loaded, paused off-screen) or Static Architectural Relic */}
      <div aria-hidden="true" className="absolute inset-0 z-0">
        {prefersReducedMotion || !webglReady ? (
          <div className="flex h-full w-full items-center justify-center">
            <div className="relative flex h-[440px] w-[440px] items-center justify-center">
              <div className="absolute inset-0 rounded-full border border-[#B37E24]/30 bg-radial from-[#D9AE59]/22 via-[#B8232E]/10 to-transparent blur-2xl" />
              <div className="h-80 w-80 rounded-full border border-[#B37E24]/40 shadow-[0_0_60px_rgba(179,126,36,0.12)]" />
              <div className="absolute h-60 w-60 rotate-45 rounded-full border border-[#4A3CC9]/25" />
              <div className="absolute h-44 w-44 rounded-full border border-[#B8232E]/25" />
            </div>
          </div>
        ) : (
          <InkHeroCanvas inView={inView} capability={capability} />
        )}
      </div>

      {/* Liquid Glass Refractive Orbs / Medallions Carrying Logo Micro-Motifs */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
        <motion.div
          style={prefersReducedMotion ? undefined : { y: orbY1 }}
          className="absolute top-[19%] left-[7%] hidden md:block"
        >
          <motion.div
            animate={prefersReducedMotion ? undefined : { y: [0, -14, 0], x: [0, 8, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          >
            <LiquidGlass
              tier="panel"
              radius="pill"
              className="h-24 w-24 shadow-[0_18px_45px_rgba(179,126,36,0.16)]"
            >
              <div className="flex h-full w-full items-center justify-center text-[#B8232E]/80">
                <LogoMotifMark variant="eye" className="h-7 w-7" />
              </div>
            </LiquidGlass>
          </motion.div>
        </motion.div>

        <motion.div
          style={prefersReducedMotion ? undefined : { y: orbY2 }}
          className="absolute right-[9%] bottom-[21%] hidden lg:block"
        >
          <motion.div
            animate={prefersReducedMotion ? undefined : { y: [0, 16, 0], x: [0, -10, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          >
            <LiquidGlass
              tier="panel"
              radius="pill"
              className="h-32 w-32 shadow-[0_24px_60px_rgba(74,60,201,0.14)]"
            >
              <div className="flex h-full w-full items-center justify-center text-[#141414]/70">
                <LogoMotifMark variant="triangle" className="h-8 w-8" />
              </div>
            </LiquidGlass>
          </motion.div>
        </motion.div>

        <motion.div
          style={prefersReducedMotion ? undefined : { y: orbY1 }}
          className="absolute top-[25%] right-[16%] hidden md:block"
        >
          <motion.div
            animate={prefersReducedMotion ? undefined : { scale: [1, 1.06, 1] }}
            transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <LiquidGlass tier="orb" radius="pill" className="h-14 w-14">
              <div className="flex h-full w-full items-center justify-center text-[#B37E24]">
                <LogoMotifMark variant="tools" className="h-5 w-5" />
              </div>
            </LiquidGlass>
          </motion.div>
        </motion.div>
      </div>

      {/* Floating Glass Review & Instagram Window (High-Contrast Velvet Noir Seal) */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: badgeY }}
        initial={{ opacity: 0, y: 18, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ ...GLASS_SPRING, delay: 0.45 }}
        className="absolute top-24 right-4 z-20 hidden sm:block md:top-28 md:right-12"
      >
        <LiquidGlass tone="noir" tier="panel" interactive scrim radius="panel" className="px-5 py-3.5">
          <a
            href={SITE_CONFIG.contact.instagramReelsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DFB664]/55 bg-[#DFB664]/15 text-[#DFB664]">
              <Star className="h-4 w-4 fill-[#DFB664]" />
            </div>
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#F5EFE6] uppercase">
                {SITE_CONFIG.reviews.badgeLabel}
              </p>
              <p className="text-[11px] text-[#DFB664]/90">
                {SITE_CONFIG.contact.instagramHandle} · {SITE_CONFIG.reviews.instagramFollowers}
              </p>
            </div>
          </a>
        </LiquidGlass>
      </motion.div>

      {/* Main Hero Editorial Typography */}
      <div className="relative z-20 mx-auto flex max-w-6xl flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...GLASS_SPRING, delay: 0.12 }}
          className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#B37E24]/35 bg-white/85 py-1.5 pr-4 pl-2 text-[11px] font-semibold tracking-[0.24em] text-[#986719] uppercase shadow-xs backdrop-blur-md"
        >
          <StudioLogoSeal size={22} priority />
          <Sparkles className="h-3 w-3 text-[#B8232E]" />
          {SITE_CONFIG.established} · {SITE_CONFIG.contact.instagramHandle} · Sector 27D
        </motion.div>

        {/* Huge Letter-by-Letter Masked Headline */}
        <h1
          aria-label="Immortal Tattoos"
          className="flex flex-wrap justify-center overflow-hidden font-display text-[clamp(3.6rem,13.2vw,10.5rem)] leading-[0.88] font-semibold tracking-[0.06em] text-[#141414] uppercase select-none"
        >
          {HEADLINE_LETTERS.map((char, idx) => (
            <span key={`${char}-${idx}`} className="inline-block overflow-hidden py-1">
              <motion.span
                initial={prefersReducedMotion ? false : { y: "110%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{
                  duration: 0.78,
                  delay: 0.16 + idx * 0.055,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-block bg-gradient-to-b from-[#0E0E10] via-[#2C1E14] to-[#B07A20] bg-clip-text text-transparent drop-shadow-[0_12px_28px_rgba(242,242,242,0.8)]"
              >
                {char}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...GLASS_SPRING, delay: 0.65 }}
          className="mt-5 max-w-2xl font-display text-xl italic tracking-wide text-[#2A2825] md:text-2xl"
        >
          {SITE_CONFIG.tagline}
        </motion.p>
        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...GLASS_SPRING, delay: 0.72 }}
          className="mt-2 max-w-xl text-xs font-semibold tracking-[0.16em] text-[#B8232E] uppercase md:text-sm"
        >
          {SITE_CONFIG.subTagline}
        </motion.p>

        {/* Mobile Rating Pill */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...GLASS_SPRING, delay: 0.75 }}
          className="mt-4 inline-flex items-center gap-2 rounded-full border border-black/12 bg-white/85 px-3.5 py-1 text-xs font-medium text-[#141414] shadow-xs sm:hidden"
        >
          <Star className="h-3.5 w-3.5 fill-[#D49B35] text-[#B37E24]" />
          <span>
            {SITE_CONFIG.reviews.rating} ★ ({SITE_CONFIG.reviews.count}) ·{" "}
            {SITE_CONFIG.reviews.instagramFollowers} IG
          </span>
        </motion.div>

        {/* Primary & Secondary CTAs */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...GLASS_SPRING, delay: 0.8 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
        >
          <LiquidButton
            variant="gold"
            size="lg"
            onClick={() => selectBookingTarget({ scroll: true })}
          >
            Book Your Session
            <ArrowRight className="h-4 w-4" />
          </LiquidButton>

          <LiquidButton href="#portfolio" variant="glass" size="lg">
            Explore Our Work
          </LiquidButton>

          <LiquidButton
            href={SITE_CONFIG.contact.instagramReelsUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="ghost"
            size="md"
          >
            <Film className="h-4 w-4 text-[#B8232E]" />
            Watch IG Reels
          </LiquidButton>
        </motion.div>
      </div>

      {/* Scroll Hint */}
      <motion.a
        href="#marquee"
        aria-label="Scroll to explore styles"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.85 }}
        transition={{ delay: 1.1, duration: 0.8 }}
        className="absolute bottom-7 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2 text-[10px] font-semibold tracking-[0.28em] text-[#525252] uppercase transition-colors hover:text-[#B8232E]"
      >
        <span>Scroll to Enter</span>
        <motion.span
          animate={prefersReducedMotion ? undefined : { y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="h-3.5 w-3.5 text-[#B8232E]" />
        </motion.span>
      </motion.a>
    </section>
  );
}
