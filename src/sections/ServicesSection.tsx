"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Clock, Sparkles } from "lucide-react";
import { SERVICES_DATA, type TattooService } from "@/data/services";
import { LiquidGlass } from "@/components/glass/LiquidGlass";
import { useGlassContext } from "@/components/glass/GlassContext";
import { useBookingSelection } from "@/components/providers/BookingContext";

gsap.registerPlugin(ScrollTrigger);

function TiltServiceCard({ service }: { service: TattooService }) {
  const { isTouchDevice, prefersReducedMotion } = useGlassContext();
  const { selectBookingTarget } = useBookingSelection();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isTouchDevice || prefersReducedMotion || e.pointerType === "touch") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 10, ry: px * 12 });
  };

  return (
    <div
      onPointerMove={handleMove}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => {
        setHovered(false);
        setTilt({ rx: 0, ry: 0 });
      }}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: hovered ? "transform 120ms ease-out" : "transform 420ms cubic-bezier(0.22,1,0.36,1)",
      }}
      className="w-[84vw] shrink-0 sm:w-[390px] md:w-[420px]"
    >
      <LiquidGlass tier="panel" scrim radius="panel" className="group h-[500px] p-4 md:h-[530px]">
        <div className="flex h-full flex-col justify-between">
          {/* Card Visual Frame */}
          <div className="relative h-64 w-full overflow-hidden rounded-[22px]">
            <Image
              src={service.image}
              alt={`${service.title} tattoo style at Immortal Tattoos Chandigarh`}
              fill
              sizes="(max-width: 768px) 84vw, 420px"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111113]/75 via-[#111113]/10 to-transparent" />
            <span className="absolute top-3 left-3 rounded-full border border-[#DFB664]/45 bg-[#111113]/90 px-3 py-1 text-[10px] font-semibold tracking-[0.2em] text-[#DFB664] uppercase shadow-sm backdrop-blur-md">
              {service.tag}
            </span>
          </div>

          {/* Info & Hover Reveal Description */}
          <div className="flex flex-1 flex-col justify-between px-2 pt-4 pb-1">
            <div>
              <h3 className="font-display text-3xl text-[#141414]">{service.title}</h3>
              <p className="mt-1 text-xs font-semibold tracking-wide text-[#9E1C26]">
                {service.subtitle}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#4E4C47] transition-opacity duration-300 md:opacity-90 md:group-hover:opacity-100">
                {service.description}
              </p>
            </div>

            <div className="space-y-3 border-t border-[#B37E24]/25 pt-3">
              <div className="flex items-center justify-between text-[11px] text-[#525252]">
                <span className="flex items-center gap-1.5 font-medium text-[#141414]">
                  <Clock className="h-3.5 w-3.5 text-[#4A3CC9]" />
                  {service.sessionEstimate}
                </span>
                <span className="flex items-center gap-1 font-semibold text-[#986719]">
                  <Sparkles className="h-3 w-3 text-[#B8232E]" />
                  {service.idealPlacement.split(",")[0]}
                </span>
              </div>

              <button
                type="button"
                onClick={() => selectBookingTarget({ style: service.title, scroll: true })}
                className="flex w-full items-center justify-between rounded-full border border-[#111113] bg-[#111113] px-4 py-2 text-xs font-semibold tracking-[0.14em] text-[#F5EFE6] uppercase shadow-sm transition-colors hover:border-[#B37E24] hover:bg-gradient-to-r hover:from-[#B37E24] hover:to-[#986719] hover:text-white"
              >
                <span>Inquire for {service.title}</span>
                <ArrowUpRight className="h-4 w-4 text-[#DFB664]" />
              </button>
            </div>
          </div>
        </div>
      </LiquidGlass>
    </div>
  );
}

export function ServicesSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const { prefersReducedMotion } = useGlassContext();

  useEffect(() => {
    if (prefersReducedMotion || typeof window === "undefined") return;
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        const getScrollDistance = () =>
          Math.max(0, track.scrollWidth - window.innerWidth + 96);

        gsap.to(track, {
          x: () => -getScrollDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${getScrollDistance()}`,
            pin: true,
            scrub: 0.75,
            invalidateOnRefresh: true,
          },
        });
      });
    }, section);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="services"
      data-glass-tint="deep-charcoal"
      className="relative overflow-hidden py-24 lg:flex lg:min-h-screen lg:flex-col lg:justify-center lg:py-16"
    >
      <div className="mx-auto mb-10 w-full max-w-6xl px-4 md:px-10">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-semibold tracking-[0.26em] text-[#4A3CC9] uppercase">
              02 · Craft &amp; Styles
            </span>
            <h2 className="mt-2 font-display text-4xl text-[#141414] md:text-6xl">
              Signature Disciplines
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#4E4C47]">
            Hover any glass canvas to explore light, skin harmony, and session timelines. Scroll on
            desktop or swipe on mobile to browse all eight disciplines.
          </p>
        </div>
      </div>

      {/* Horizontal Track (pinned scrub on desktop, native horizontal scroll on mobile/reduced) */}
      <div className="w-full overflow-x-auto px-4 pb-6 lg:overflow-visible lg:px-10 lg:pb-0">
        <div ref={trackRef} className="flex w-max items-stretch gap-6 md:gap-8">
          {SERVICES_DATA.map((service) => (
            <TiltServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
