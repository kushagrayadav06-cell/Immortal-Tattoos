"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useMotionTemplate, useScroll, useTransform } from "framer-motion";
import { HeartHandshake, ArrowUpRight } from "lucide-react";
import { SITE_CONFIG, buildWhatsAppLink } from "@/data/site";
import { LogoMotifMark, StudioCrest, StudioLogoSeal } from "@/components/ui/StudioCrest";
import { useGlassContext } from "@/components/glass/GlassContext";

export function FooterSection() {
  const footerRef = useRef<HTMLElement | null>(null);
  const { prefersReducedMotion } = useGlassContext();

  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"],
  });

  const goldRightInset = useTransform(scrollYProgress, [0.15, 0.9], [100, 0]);
  const goldClipPath = useMotionTemplate`inset(0 ${goldRightInset}% 0 0)`;

  return (
    <footer
      ref={footerRef}
      data-glass-tint="obsidian"
      className="relative overflow-hidden border-t border-[#C59B43]/35 bg-[#111113] px-4 pt-20 pb-24 text-[#F5EFE6] md:px-10 md:pb-12"
    >
      <div className="mx-auto max-w-6xl">
        {/* Top Metadata Grid */}
        <div className="grid gap-10 pb-16 md:grid-cols-12">
          <div className="space-y-4 md:col-span-5">
            <div className="flex items-center gap-3.5">
              <StudioLogoSeal size={52} ring />
              <div>
                <p className="font-display text-2xl text-[#F5EFE6]">{SITE_CONFIG.name}</p>
                <p className="text-[11px] font-semibold tracking-[0.22em] text-[#DFB664] uppercase">
                  {SITE_CONFIG.established} · {SITE_CONFIG.contact.instagramHandle}
                </p>
              </div>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[#F5EFE6]/70">
              {SITE_CONFIG.tagline} {SITE_CONFIG.subTagline}
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#DFB664]/35 bg-white/6 px-3.5 py-1.5 text-xs font-medium text-[#F5EFE6]">
              <HeartHandshake className="h-3.5 w-3.5 text-[#FF7A85]" />
              <span>{SITE_CONFIG.inclusivity.badgeTitle}</span>
            </div>
          </div>

          <div className="space-y-3 md:col-span-3">
            <p className="text-[11px] font-semibold tracking-[0.22em] text-[#DFB664] uppercase">
              Explore
            </p>
            <ul className="space-y-2 text-sm text-[#F5EFE6]/75">
              {SITE_CONFIG.navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition-colors hover:text-[#DFB664]">
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <Link href="/tattoo-removal" className="transition-colors hover:text-[#FF7A85]">
                  Tattoo Removal Landing Page Concept
                </Link>
              </li>
              <li>
                <Link href="/styleguide" className="transition-colors hover:text-[#9B94FF]">
                  Liquid Glass Styleguide
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3 md:col-span-4">
            <p className="text-[11px] font-semibold tracking-[0.22em] text-[#DFB664] uppercase">
              Studio &amp; Connect
            </p>
            <p className="text-sm text-[#F5EFE6]">{SITE_CONFIG.address.full}</p>
            <p className="text-xs text-[#F5EFE6]/60">
              {SITE_CONFIG.hours.display} · {SITE_CONFIG.address.plusCode}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              {SITE_CONFIG.socials.map((soc) => (
                <a
                  key={soc.label}
                  href={soc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-white/18 bg-white/8 px-3 py-1.5 text-xs font-medium text-[#F5EFE6] transition-colors hover:border-[#DFB664] hover:text-[#DFB664]"
                >
                  {soc.label}
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              ))}
              <a
                href={buildWhatsAppLink("Hi Immortal Tattoos!")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-emerald-400/45 bg-emerald-500/18 px-3 py-1.5 text-xs font-semibold text-emerald-300 transition-colors hover:bg-emerald-600 hover:text-white"
              >
                WhatsApp
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>

        {/* Giant Outlined "IMMORTAL" Text with Subtle Sunburst Crest & Scroll Champagne Gold Fill */}
        <div className="relative my-4 flex justify-center py-4 select-none">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[#DFB664] opacity-[0.07]"
          >
            <StudioCrest className="h-56 w-56 md:h-72 md:w-72" />
          </div>
          <div className="relative inline-block px-4 font-display text-[clamp(3.1rem,11.6vw,10.5rem)] leading-[0.9] font-semibold tracking-[0.06em] uppercase">
            {/* Base Outlined Stroke Layer */}
            <span
              aria-hidden="true"
              className="block text-transparent"
              style={{
                WebkitTextStroke: "1.3px rgba(223, 182, 100, 0.38)",
              }}
            >
              IMMORTAL
            </span>

            {/* Scroll-filled Gradient Layer */}
            <motion.span
              aria-hidden="true"
              style={{
                clipPath: prefersReducedMotion ? undefined : goldClipPath,
              }}
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#F5EFE6] via-[#DFB664] to-[#E25560] bg-clip-text px-4 whitespace-nowrap text-transparent"
            >
              IMMORTAL
            </motion.span>
          </div>
        </div>

        {/* Copyright (padded right on desktop to clear floating corner dock) */}
        <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-white/12 pt-6 pr-0 text-xs text-[#F5EFE6]/55 sm:flex-row md:pr-56">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.name} · Sector 27D, Chandigarh. All rights
            reserved.
          </p>
          <p className="inline-flex items-center gap-2 text-[#F5EFE6]/78">
            <LogoMotifMark variant="eye" className="h-4 w-4 text-[#DFB664]" />
            4.8 ★ Rated across {SITE_CONFIG.reviews.count} Google Reviews
          </p>
        </div>
      </div>
    </footer>
  );
}
