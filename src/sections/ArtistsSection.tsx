"use client";

import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Instagram, Sparkles, X } from "lucide-react";
import { ARTISTS_DATA, type ArtistProfile } from "@/data/artists";
import { SITE_CONFIG } from "@/data/site";
import { GLASS_SPRING } from "@/data/glass";
import { LiquidGlass } from "@/components/glass/LiquidGlass";
import { LiquidButton } from "@/components/glass/LiquidButton";
import { useGlassContext } from "@/components/glass/GlassContext";
import { useBookingSelection } from "@/components/providers/BookingContext";
import { useSoundFX } from "@/hooks/useSoundFX";

function ArtistParallaxCard({
  artist,
  index,
  scrollYProgress,
  onSelect,
  onBook,
}: {
  artist: ArtistProfile;
  index: number;
  scrollYProgress: ReturnType<typeof useScroll>["scrollYProgress"];
  onSelect: () => void;
  onBook: () => void;
}) {
  const { prefersReducedMotion } = useGlassContext();
  const offsets = [0, -28, 16];
  const y = useTransform(scrollYProgress, [0, 1], [offsets[index] ?? 0, (offsets[index] ?? 0) * -1.4]);

  return (
    <motion.div style={prefersReducedMotion ? undefined : { y }}>
      <LiquidGlass
        tier="panel"
        interactive
        scrim
        radius="panel"
        className="group flex h-full flex-col p-4"
      >
        <div
          role="button"
          tabIndex={0}
          onClick={onSelect}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onSelect();
            }
          }}
          className="cursor-pointer text-left focus:outline-none"
        >
          <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[22px]">
            <Image
              src={artist.image}
              alt={`${artist.name} (${artist.handle}) — ${artist.role} at Immortal Tattoos`}
              fill
              loading="lazy"
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#141414]/65 via-transparent to-transparent" />
            <span className="absolute top-3 left-3 rounded-full border border-[#DFB664]/45 bg-[#111113]/90 px-3 py-1 text-[10px] font-semibold tracking-[0.18em] text-[#DFB664] uppercase shadow-sm backdrop-blur-md">
              {artist.experience}
            </span>
          </div>

          <div className="px-2 pt-5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#B37E24] uppercase">
                {artist.role}
              </p>
              <span className="text-[11px] text-[#525252]">{artist.handle}</span>
            </div>
            <h3 className="mt-1 font-display text-3xl text-[#141414]">{artist.name}</h3>
            <p className="mt-1 text-xs font-semibold text-[#9E1C26]">{artist.specialty}</p>
            <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#4E4C47]">
              {artist.bio}
            </p>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-black/10 px-2 pt-4">
          <button
            type="button"
            onClick={onSelect}
            className="text-xs font-medium tracking-[0.16em] text-[#4E4C47] uppercase transition-colors hover:text-[#B8232E]"
          >
            Read Bio
          </button>

          <LiquidButton variant="gold" size="sm" onClick={onBook}>
            Book with {artist.name.split(" ")[0]}
          </LiquidButton>
        </div>
      </LiquidGlass>
    </motion.div>
  );
}

export function ArtistsSection() {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const [expandedArtist, setExpandedArtist] = useState<ArtistProfile | null>(null);
  const [mounted, setMounted] = useState(false);
  const { selectBookingTarget } = useBookingSelection();
  const { playTick } = useSoundFX();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!expandedArtist) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setExpandedArtist(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [expandedArtist]);

  const artistModal = (
    <AnimatePresence>
      {expandedArtist && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setExpandedArtist(null)}
          className="fixed inset-0 z-[95] flex items-center justify-center bg-[#141414]/45 p-4 backdrop-blur-xl"
          role="dialog"
          aria-modal="true"
          aria-label={`${expandedArtist.name} artist profile`}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={GLASS_SPRING}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[34px] border border-black/12 bg-[#FAF8F4]/96 p-6 shadow-2xl md:p-8"
          >
            <button
              type="button"
              onClick={() => setExpandedArtist(null)}
              aria-label="Close artist profile"
              className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-black/15 bg-white text-[#141414] shadow-sm transition-colors hover:border-[#B8232E]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="grid items-center gap-7 md:grid-cols-12">
              <div className="relative aspect-[3/4] overflow-hidden rounded-[24px] md:col-span-5">
                <Image
                  src={expandedArtist.image}
                  alt={expandedArtist.name}
                  fill
                  sizes="(max-width: 768px) 90vw, 320px"
                  className="object-cover"
                />
              </div>

              <div className="space-y-4 md:col-span-7">
                <div className="pr-12">
                  <span className="text-xs font-semibold tracking-[0.22em] text-[#B37E24] uppercase">
                    {expandedArtist.role} · {expandedArtist.experience}
                  </span>
                  <h3 className="mt-1 font-display text-4xl text-[#141414]">
                    {expandedArtist.name}
                  </h3>
                  <a
                    href={expandedArtist.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-[#B8232E] hover:underline"
                  >
                    <Instagram className="h-3.5 w-3.5" />
                    {expandedArtist.handle}
                  </a>
                  <p className="mt-1 text-sm font-medium text-[#2A2825]">
                    {expandedArtist.specialty}
                  </p>
                </div>

                <p className="text-sm leading-relaxed text-[#4E4C47]">{expandedArtist.bio}</p>

                <div className="rounded-[18px] border border-[#B37E24]/30 bg-[#FEF7E8] p-4">
                  <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#986719] uppercase">
                    <Sparkles className="h-3.5 w-3.5 text-[#B8232E]" />
                    First-Timer Note
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#4E4C47]">
                    {expandedArtist.firstTimerNote}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {expandedArtist.styles.map((st) => (
                    <span
                      key={st}
                      className="rounded-full border border-black/12 bg-white px-3 py-1 text-xs font-medium text-[#141414]"
                    >
                      {st}
                    </span>
                  ))}
                </div>

                <div className="pt-2">
                  <LiquidButton
                    variant="gold"
                    size="md"
                    onClick={() => {
                      const targetArtist = expandedArtist.name;
                      const targetStyle = expandedArtist.styles[0];
                      setExpandedArtist(null);
                      selectBookingTarget({
                        artist: targetArtist,
                        style: targetStyle,
                        scroll: true,
                      });
                    }}
                  >
                    Book with {expandedArtist.name.split(" ")[0]}
                    <ArrowRight className="h-4 w-4" />
                  </LiquidButton>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <section
      ref={ref}
      id="artists"
      data-glass-tint="ivory-mist"
      className="relative px-4 py-24 md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-semibold tracking-[0.26em] text-[#B37E24] uppercase">
              04 · Resident Roster
            </span>
            <h2 className="mt-2 font-display text-4xl text-[#141414] md:text-6xl">
              Steady Hands, Humble Hearts
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#4E4C47]">
            Artists &amp; piercers credited across {SITE_CONFIG.contact.instagramHandle}. Click any
            card to read their full studio focus or reserve directly.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {ARTISTS_DATA.map((artist, idx) => (
            <ArtistParallaxCard
              key={artist.id}
              artist={artist}
              index={idx}
              scrollYProgress={scrollYProgress}
              onSelect={() => {
                playTick("click");
                setExpandedArtist(artist);
              }}
              onBook={() =>
                selectBookingTarget({
                  artist: artist.name,
                  style: artist.styles[0],
                  scroll: true,
                })
              }
            />
          ))}
        </div>

        <LiquidGlass tone="noir" tier="control" scrim radius="pill" className="mt-12 px-6 py-4 text-center">
          <p className="text-xs leading-relaxed text-[#F5EFE6]/88 md:text-sm">
            {SITE_CONFIG.studioCollectiveNote}
          </p>
        </LiquidGlass>
      </div>

      {mounted ? createPortal(artistModal, document.body) : null}
    </section>
  );
}
