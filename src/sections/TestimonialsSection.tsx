"use client";

import React, { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { TESTIMONIALS_DATA } from "@/data/testimonials";
import { SITE_CONFIG } from "@/data/site";
import { LiquidGlass } from "@/components/glass/LiquidGlass";
import { useSoundFX } from "@/hooks/useSoundFX";
import { cn } from "@/lib/utils";

const TAG_ACCENTS = [
  "border-[#B37E24]/35 bg-[#FEF7E8] text-[#986719]",
  "border-emerald-600/30 bg-emerald-50 text-[#0D7A4E]",
  "border-[#4A3CC9]/30 bg-indigo-50 text-[#3D31A8]",
  "border-[#B8232E]/30 bg-[#FEF2F2] text-[#9E1C26]",
];

const BORDER_ACCENTS = [
  "border-t-2 border-t-[#B37E24]",
  "border-t-2 border-t-[#0D7A4E]",
  "border-t-2 border-t-[#4A3CC9]",
  "border-t-2 border-t-[#B8232E]",
];

function ReviewSet({ hidden }: { hidden?: boolean }) {
  return (
    <div aria-hidden={hidden || undefined} className="flex shrink-0 items-stretch">
      {TESTIMONIALS_DATA.map((item, idx) => (
        <div
          key={`${item.id}-${hidden ? "dup" : "main"}`}
          className="w-[85vw] shrink-0 pr-6 sm:w-[384px] md:w-[414px]"
        >
          <LiquidGlass
            tier="control"
            interactive
            scrim
            radius="panel"
            className={cn("flex h-full flex-col justify-between p-7", BORDER_ACCENTS[idx % BORDER_ACCENTS.length])}
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span
                  className={cn(
                    "rounded-full border px-3 py-1 text-[10px] font-semibold tracking-[0.18em] uppercase",
                    TAG_ACCENTS[idx % TAG_ACCENTS.length]
                  )}
                >
                  {item.themeTag}
                </span>
                <Quote className="h-5 w-5 text-[#B8232E]/45" />
              </div>

              <p className="mt-5 font-display text-xl leading-relaxed text-[#141414] md:text-2xl">
                &ldquo;{item.quote}&rdquo;
              </p>
            </div>

            <div className="mt-7 flex items-center justify-between border-t border-black/10 pt-4">
              <div>
                <p className="text-xs font-semibold text-[#141414]">{item.sourceLabel}</p>
                {item.artistMention && (
                  <p className="text-[11px] text-[#525252]">
                    Session with {item.artistMention}
                  </p>
                )}
              </div>
              <div className="flex items-center gap-0.5 text-[#D49B35]" aria-label="5 out of 5 stars">
                {Array.from({ length: item.rating }).map((_, s) => (
                  <Star key={s} className="h-3.5 w-3.5 fill-[#D49B35]" />
                ))}
              </div>
            </div>
          </LiquidGlass>
        </div>
      ))}
    </div>
  );
}

export function TestimonialsSection() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const groupRef = useRef<HTMLDivElement | null>(null);
  const offsetRef = useRef(0);
  const loopWidthRef = useRef(0);
  const nudgeQueueRef = useRef(0);
  const dragStateRef = useRef({ active: false, lastX: 0 });
  const [activeIndex, setActiveIndex] = useState(0);
  const { playTick } = useSoundFX();

  const total = TESTIMONIALS_DATA.length;

  useEffect(() => {
    const track = trackRef.current;
    const group = groupRef.current;
    if (!track || !group) return;

    const updateMeasure = () => {
      const w = group.getBoundingClientRect().width;
      if (w > 0) loopWidthRef.current = w;
    };
    updateMeasure();

    const ro = new ResizeObserver(updateMeasure);
    ro.observe(group);

    let lastTime = performance.now();
    let lastReportedIdx = 0;
    let rafId = 0;

    const mod = (n: number, m: number) => ((n % m) + m) % m;

    // Continuous infinite RAF stream through all 6 distinct reviews, seamless loop after all are covered
    const tick = (now: number) => {
      const dt = Math.min(Math.max((now - lastTime) / 1000, 0), 0.05);
      lastTime = now;

      const loopWidth = loopWidthRef.current;
      if (loopWidth > 1) {
        if (!dragStateRef.current.active) {
          const basePxPerSec = 54;
          const jumpStep = nudgeQueueRef.current * 0.16;
          nudgeQueueRef.current -= jumpStep;
          offsetRef.current = mod(offsetRef.current + basePxPerSec * dt + jumpStep, loopWidth);
        } else {
          offsetRef.current = mod(offsetRef.current, loopWidth);
        }

        track.style.transform = `translate3d(${-offsetRef.current.toFixed(2)}px, 0, 0)`;

        const stepWidth = loopWidth / total;
        const idx = Math.floor(offsetRef.current / Math.max(stepWidth, 1)) % total;
        if (idx !== lastReportedIdx) {
          lastReportedIdx = idx;
          setActiveIndex(idx);
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [total]);

  const nudge = (dir: -1 | 1) => {
    playTick("click");
    const step = loopWidthRef.current > 0 ? loopWidthRef.current / total : 414;
    nudgeQueueRef.current += dir * step;
  };

  return (
    <section
      id="testimonials"
      data-glass-tint="warm-gold"
      className="relative overflow-hidden py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 md:px-10">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-semibold tracking-[0.26em] text-[#B37E24] uppercase">
              07 · Studio Voices · {SITE_CONFIG.reviews.rating} ★ ({SITE_CONFIG.reviews.count})
            </span>
            <h2 className="mt-2 font-display text-4xl text-[#141414] md:text-6xl">
              Why Chandigarh Trusts Us
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="rounded-full border border-[#DFB664]/50 bg-[#111113] px-3.5 py-2 text-xs font-semibold tracking-[0.16em] text-[#DFB664] tabular-nums shadow-sm">
              {String(activeIndex + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={() => nudge(-1)}
              aria-label="Previous review"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-black/15 bg-white/80 text-[#141414] shadow-xs transition-colors hover:border-[#B37E24]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => nudge(1)}
              aria-label="Next review"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-black/15 bg-white/80 text-[#141414] shadow-xs transition-colors hover:border-[#B37E24]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Continuous Pointer-Draggable Endless Glass Review Stream */}
      <div
        data-cursor="drag"
        onPointerDown={(e) => {
          dragStateRef.current = { active: true, lastX: e.clientX };
        }}
        onPointerMove={(e) => {
          if (!dragStateRef.current.active) return;
          const dx = e.clientX - dragStateRef.current.lastX;
          dragStateRef.current.lastX = e.clientX;
          offsetRef.current -= dx;
        }}
        onPointerUp={() => {
          dragStateRef.current.active = false;
        }}
        onPointerCancel={() => {
          dragStateRef.current.active = false;
        }}
        onPointerLeave={() => {
          dragStateRef.current.active = false;
        }}
        className="cursor-grab touch-pan-y overflow-hidden px-4 select-none active:cursor-grabbing md:px-10"
      >
        <div ref={trackRef} className="flex w-max items-stretch will-change-transform">
          <div ref={groupRef} className="flex shrink-0 items-stretch">
            <ReviewSet />
          </div>
          <ReviewSet hidden />
        </div>
      </div>
    </section>
  );
}
