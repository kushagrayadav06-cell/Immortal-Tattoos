"use client";

import React, { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { PROCESS_STEPS } from "@/data/process";
import { GLASS_SPRING } from "@/data/glass";
import { LiquidGlass } from "@/components/glass/LiquidGlass";
import { LogoMotifMark } from "@/components/ui/StudioCrest";
import { useGlassContext } from "@/components/glass/GlassContext";

export function ProcessSection() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { prefersReducedMotion } = useGlassContext();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 70%"],
  });

  const pathLength = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 22,
    restDelta: 0.002,
  });

  return (
    <section
      id="process"
      data-glass-tint="warm-gold"
      className="relative px-4 py-24 md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-5xl">
        <div className="mb-16 max-w-2xl">
          <span className="text-xs font-semibold tracking-[0.26em] text-[#4A3CC9] uppercase">
            05 · The Ritual
          </span>
          <h2 className="mt-2 font-display text-4xl text-[#141414] md:text-6xl">
            From Whisper to Permanence
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#4E4C47] md:text-base">
            Especially if it is your first tattoo, knowing every step removes the guesswork. Here
            is how your day at Sector 27D unfolds—unhurried and completely collaborative.
          </p>
        </div>

        <div ref={containerRef} className="relative pl-10 md:pl-0">
          {/* Self-drawing SVG timeline spine */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 bottom-0 left-4 w-6 md:left-1/2 md:-translate-x-1/2"
          >
            <svg viewBox="0 0 24 800" preserveAspectRatio="none" className="h-full w-full">
              <path
                d="M12 0 L12 800"
                stroke="rgba(20,20,24,0.14)"
                strokeWidth="1.5"
                fill="none"
              />
              <motion.path
                d="M12 0 L12 800"
                stroke="url(#process-gold-grad)"
                strokeWidth="2.5"
                strokeLinecap="round"
                fill="none"
                style={prefersReducedMotion ? undefined : { pathLength }}
              />
              <defs>
                <linearGradient id="process-gold-grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#4A3CC9" />
                  <stop offset="50%" stopColor="#B37E24" />
                  <stop offset="100%" stopColor="#B8232E" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          <div className="space-y-12 md:space-y-16">
            {PROCESS_STEPS.map((step, idx) => {
              const isEven = idx % 2 === 0;
              const nodeMotifs = ["eye", "tools", "triangle", "sunburst"] as const;
              const nodeMotif = nodeMotifs[idx % nodeMotifs.length];
              return (
                <motion.div
                  key={step.number}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.28 }}
                  transition={GLASS_SPRING}
                  className={`relative grid items-center gap-6 md:grid-cols-2 md:gap-12`}
                >
                  {/* Logo-Inspired Motif Node Bead on Spine */}
                  <div
                    aria-hidden="true"
                    className="absolute top-6 -left-[37px] z-10 flex h-7 w-7 items-center justify-center rounded-full border border-[#DFB664] bg-[#111113] text-[#DFB664] shadow-[0_6px_16px_rgba(17,17,20,0.22)] md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2"
                  >
                    <LogoMotifMark variant={nodeMotif} className="h-3.5 w-3.5" />
                  </div>

                  <div className={isEven ? "md:col-start-1 md:pr-6" : "md:col-start-2 md:pl-6"}>
                    <LiquidGlass
                      tier="control"
                      interactive
                      scrim
                      radius="panel"
                      className="border-t-2 border-t-[#B37E24] p-6 md:p-7"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold tracking-[0.24em] text-[#B37E24] uppercase">
                          Step {step.number}
                        </span>
                        <span className="text-[11px] font-medium text-[#525252]">{step.subtitle}</span>
                      </div>

                      <h3 className="mt-2 font-display text-3xl text-[#141414]">{step.title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#4E4C47]">
                        {step.description}
                      </p>

                      <p className="mt-4 border-t border-black/10 pt-3 text-xs font-medium italic text-[#9E1C26]">
                        {step.reassurance}
                      </p>
                    </LiquidGlass>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
