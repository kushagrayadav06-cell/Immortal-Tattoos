"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, Film, Instagram, Sparkles, X } from "lucide-react";
import {
  GALLERY_ITEMS,
  PORTFOLIO_CATEGORIES,
  type GalleryItem,
  type PortfolioCategory,
} from "@/data/gallery";
import { SITE_CONFIG } from "@/data/site";
import { GLASS_SPRING } from "@/data/glass";
import { LiquidGlass } from "@/components/glass/LiquidGlass";
import { LiquidSegmented } from "@/components/glass/LiquidSegmented";
import { LiquidButton } from "@/components/glass/LiquidButton";
import { useBookingSelection } from "@/components/providers/BookingContext";
import { useSoundFX } from "@/hooks/useSoundFX";
import { cn } from "@/lib/utils";

const ASPECT_CLASSES: Record<GalleryItem["aspect"], string> = {
  tall: "aspect-[3/4]",
  portrait: "aspect-[4/5]",
  square: "aspect-square",
};

export function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>("All");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  const { selectBookingTarget } = useBookingSelection();
  const { playTick } = useSoundFX();

  useEffect(() => {
    setMounted(true);
  }, []);

  const filtered =
    activeCategory === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const selectedIndex = selectedId ? filtered.findIndex((g) => g.id === selectedId) : -1;
  const activeItem = selectedIndex >= 0 ? filtered[selectedIndex] : null;

  useEffect(() => {
    if (!activeItem) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedId(null);
      if (e.key === "ArrowRight") {
        setSelectedId(filtered[(selectedIndex + 1) % filtered.length].id);
      }
      if (e.key === "ArrowLeft") {
        setSelectedId(filtered[(selectedIndex - 1 + filtered.length) % filtered.length].id);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeItem, filtered, selectedIndex]);

  return (
    <section
      id="portfolio"
      data-glass-tint="obsidian"
      className="relative px-4 py-24 md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-semibold tracking-[0.26em] text-[#B8232E] uppercase">
              03 · Curated From {SITE_CONFIG.contact.instagramHandle}
            </span>
            <h2 className="mt-2 font-display text-4xl text-[#141414] md:text-6xl">
              Gallery &amp; Reels Archive
            </h2>
          </div>

          <LiquidButton
            href={SITE_CONFIG.contact.instagramReelsUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="glass"
            size="sm"
          >
            <Instagram className="h-3.5 w-3.5 text-[#B8232E]" />
            Follow {SITE_CONFIG.contact.instagramHandle}
          </LiquidButton>
        </div>

        {/* Category Filter Bar */}
        <div className="mb-10 overflow-x-auto pb-2">
          <LiquidSegmented
            options={PORTFOLIO_CATEGORIES}
            value={activeCategory}
            onChange={(cat) => {
              setActiveCategory(cat);
              setSelectedId(null);
            }}
            layoutId="portfolio-filter-thumb"
            ariaLabel="Filter portfolio by tattoo style"
          />
        </div>

        {/* Masonry Grid */}
        <motion.div layout className="columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={GLASS_SPRING}
                className="break-inside-avoid"
              >
                <LiquidGlass
                  tier="control"
                  interactive
                  radius="panel"
                  className="group cursor-pointer p-3"
                  data-cursor="view"
                  onClick={() => {
                    playTick("click");
                    setSelectedId(item.id);
                  }}
                >
                  <button
                    type="button"
                    aria-label={`View ${item.title} (${item.category})`}
                    className="block w-full text-left focus:outline-none"
                  >
                    <div
                      className={cn(
                        "relative w-full overflow-hidden rounded-[22px]",
                        ASPECT_CLASSES[item.aspect]
                      )}
                    >
                      <Image
                        src={item.image}
                        alt={item.alt}
                        fill
                        loading="lazy"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#141414]/88 via-[#141414]/15 to-transparent opacity-85 transition-opacity group-hover:opacity-95" />

                      <span className="absolute top-3 left-3 rounded-full border border-[#DFB664]/45 bg-[#111113]/90 px-2.5 py-1 text-[10px] font-semibold tracking-[0.14em] text-[#DFB664] shadow-sm backdrop-blur-md">
                        {item.igBadge}
                      </span>

                      <div className="absolute right-4 bottom-4 left-4 flex items-end justify-between gap-2">
                        <div>
                          <span className="text-[10px] font-medium tracking-[0.2em] text-[#F3D793] uppercase">
                            {item.category} · {item.artist}
                          </span>
                          <h3 className="mt-0.5 font-display text-2xl text-white">
                            {item.title}
                          </h3>
                        </div>
                        <span className="rounded-full border border-white/25 bg-[#141414]/75 px-2.5 py-1 text-[10px] text-white backdrop-blur-md">
                          {item.duration}
                        </span>
                      </div>
                    </div>
                  </button>
                </LiquidGlass>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Authentic Instagram Reels & Story Highlights Strip */}
        <div className="mt-16 space-y-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.24em] text-[#4A3CC9] uppercase">
                <Film className="h-3.5 w-3.5" />
                Live From {SITE_CONFIG.contact.instagramHandle}/reels
              </span>
              <h3 className="mt-1 font-display text-3xl text-[#141414]">
                Inside the Sector 27D Studio Feed
              </h3>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {SITE_CONFIG.storyHighlights.map((hl) => (
                <a
                  key={hl}
                  href={SITE_CONFIG.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-black/12 bg-white/75 px-3 py-1 text-[11px] font-medium text-[#4E4C47] shadow-2xs transition-colors hover:border-[#B37E24] hover:text-[#141414]"
                >
                  {hl}
                </a>
              ))}
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SITE_CONFIG.instagramReels.map((reel, idx) => (
              <LiquidGlass
                key={reel.id}
                tier="control"
                interactive
                scrim
                radius="inner"
                className={cn(
                  "p-5 border-t-2",
                  idx % 4 === 0
                    ? "border-t-[#B8232E]"
                    : idx % 4 === 1
                      ? "border-t-[#B37E24]"
                      : idx % 4 === 2
                        ? "border-t-[#4A3CC9]"
                        : "border-t-[#0D7A4E]"
                )}
              >
                <a
                  href={reel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-full flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={cn(
                          "rounded-full border px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.16em] uppercase",
                          idx % 4 === 0
                            ? "border-[#B8232E]/30 bg-[#B8232E]/10 text-[#9E1C26]"
                            : idx % 4 === 1
                              ? "border-[#B37E24]/35 bg-[#B37E24]/12 text-[#8F6012]"
                              : idx % 4 === 2
                                ? "border-[#4A3CC9]/30 bg-[#4A3CC9]/10 text-[#3D31A8]"
                                : "border-emerald-600/30 bg-emerald-500/10 text-[#0D7A4E]"
                        )}
                      >
                        {reel.tag}
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-[#B37E24]" />
                    </div>
                    <h4 className="mt-3 font-display text-xl text-[#141414]">{reel.title}</h4>
                    <p className="mt-2 text-xs leading-relaxed text-[#4E4C47]">
                      {reel.caption}
                    </p>
                  </div>
                  <p className="mt-4 border-t border-black/10 pt-3 text-[11px] font-semibold text-[#986719]">
                    {reel.stats}
                  </p>
                </a>
              </LiquidGlass>
            ))}
          </div>
        </div>
      </div>

      {/* Fullscreen Liquid Glass Lightbox (Portaled to document.body) */}
      {mounted
        ? createPortal(
            <AnimatePresence>
              {activeItem && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setSelectedId(null)}
                  className="fixed inset-0 z-[95] flex items-center justify-center bg-[#141414]/45 p-4 backdrop-blur-xl md:p-8"
                  role="dialog"
                  aria-modal="true"
                  aria-label={activeItem.title}
                >
                  <div className="fixed top-5 right-5 z-20 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedId(null);
                      }}
                      aria-label="Close lightbox"
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-black/15 bg-white/90 text-[#141414] shadow-md backdrop-blur-xl transition-colors hover:border-[#B8232E]"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>

                  {filtered.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          playTick("click");
                          setSelectedId(
                            filtered[(selectedIndex - 1 + filtered.length) % filtered.length].id
                          );
                        }}
                        aria-label="Previous piece"
                        className="fixed top-1/2 left-3 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-black/15 bg-white/90 text-[#141414] shadow-md backdrop-blur-xl transition-colors hover:border-[#B37E24] md:left-6"
                      >
                        <ChevronLeft className="h-5 w-5" />
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          playTick("click");
                          setSelectedId(filtered[(selectedIndex + 1) % filtered.length].id);
                        }}
                        aria-label="Next piece"
                        className="fixed top-1/2 right-3 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-black/15 bg-white/90 text-[#141414] shadow-md backdrop-blur-xl transition-colors hover:border-[#B37E24] md:right-6"
                      >
                        <ChevronRight className="h-5 w-5" />
                      </button>
                    </>
                  )}

                  <motion.div
                    initial={{ opacity: 0, scale: 0.94, y: 16 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 12 }}
                    transition={GLASS_SPRING}
                    onClick={(e) => e.stopPropagation()}
                    className="relative flex max-h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-[32px] border border-black/12 bg-[#FAF8F4]/95 shadow-2xl"
                  >
                    <div className="relative h-[50vh] w-full bg-[#141414] md:h-[56vh]">
                      <Image
                        src={activeItem.image}
                        alt={activeItem.alt}
                        fill
                        sizes="90vw"
                        className="object-contain"
                      />
                    </div>

                    <div className="border-t border-black/10 bg-white/90 p-5 md:p-6">
                      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                        <div>
                          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.2em] text-[#B8232E] uppercase">
                            <Sparkles className="h-3.5 w-3.5" />
                            {activeItem.category} · {activeItem.artist} · {activeItem.placement}
                          </span>
                          <h3 className="mt-1 font-display text-3xl text-[#141414]">
                            {activeItem.title}
                          </h3>
                          <p className="mt-1.5 max-w-2xl text-sm text-[#4E4C47]">
                            {activeItem.story}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2.5">
                          <LiquidButton
                            href={activeItem.instagramUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            variant="glass"
                            size="sm"
                          >
                            <Instagram className="h-3.5 w-3.5" />
                            View on IG
                          </LiquidButton>

                          <LiquidButton
                            variant="gold"
                            size="sm"
                            onClick={() => {
                              const artist = activeItem.artist.startsWith("@")
                                ? "Any Available Artist"
                                : activeItem.artist;
                              const style = activeItem.category;
                              setSelectedId(null);
                              selectBookingTarget({ artist, style, scroll: true });
                            }}
                          >
                            Book Similar Piece
                          </LiquidButton>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>,
            document.body
          )
        : null}
    </section>
  );
}
