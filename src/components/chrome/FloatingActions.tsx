"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarPlus, MapPin, MessageCircle, Phone, X } from "lucide-react";
import { SITE_CONFIG, buildWhatsAppLink } from "@/data/site";
import { GLASS_SPRING } from "@/data/glass";
import { LiquidGlass } from "@/components/glass/LiquidGlass";
import { BookingForm } from "@/components/ui/BookingForm";
import { useBookingSelection } from "@/components/providers/BookingContext";
import { useGlassContext } from "@/components/glass/GlassContext";
import { useSoundFX } from "@/hooks/useSoundFX";
import { cn } from "@/lib/utils";

/**
 * Floating "Book Now" + WhatsApp orbs (desktop) & Glass Bottom Dock (mobile)
 * Appears smoothly after scrolling past the Hero.
 */
export function FloatingActions() {
  const [visible, setVisible] = useState(false);
  const [isDesktop, setIsDesktop] = useState(true);
  const [mounted, setMounted] = useState(false);

  const { quickBookOpen, setQuickBookOpen } = useBookingSelection();
  const { capability } = useGlassContext();
  const { playTick } = useSoundFX();

  useEffect(() => {
    setMounted(true);
    const mq = window.matchMedia("(min-width: 768px)");
    const syncViewport = () => setIsDesktop(mq.matches);
    syncViewport();
    mq.addEventListener("change", syncViewport);

    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      mq.removeEventListener("change", syncViewport);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && quickBookOpen) setQuickBookOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [quickBookOpen, setQuickBookOpen]);

  const whatsappHref = buildWhatsAppLink(
    "Hello Immortal Tattoos Chandigarh! I'd like to inquire about a tattoo session."
  );

  const modalPortal = (
    <AnimatePresence>
      {quickBookOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setQuickBookOpen(false)}
          className="fixed inset-0 z-[92] flex items-center justify-center bg-[#141414]/35 p-4 backdrop-blur-lg"
          role="dialog"
          aria-modal="true"
          aria-label="Quick booking portal"
        >
          <motion.div
            layoutId="book-orb-morph"
            transition={GLASS_SPRING}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-[34px] bg-[#F7F5F1]/92 p-4 shadow-2xl"
          >
            <div className="mb-3 flex items-center justify-between px-2">
              <div>
                <span className="text-[11px] font-semibold tracking-[0.24em] text-[#B37E24] uppercase">
                  Sector 27D · Chandigarh
                </span>
                <h2 className="font-display text-2xl text-[#141414]">
                  Book Your Studio Session
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setQuickBookOpen(false)}
                aria-label="Close booking portal"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-black/15 bg-white text-[#141414] hover:border-[#B8232E]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <BookingForm compact instanceId="modal" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <>
      {/* Desktop Corner Liquid Orbs with Metaball/Gooey container */}
      {isDesktop && (
        <AnimatePresence>
          {visible && !quickBookOpen && (
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.9 }}
              transition={GLASS_SPRING}
              className={cn(
                "fixed right-6 bottom-6 z-40 flex items-center gap-3",
                capability === "full" && "liquid-goo-stage"
              )}
            >
              <motion.a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.07 }}
                whileTap={{ scaleX: 1.06, scaleY: 0.92 }}
                transition={GLASS_SPRING}
                onClick={() => playTick("click")}
                aria-label="Chat on WhatsApp with Immortal Tattoos"
                className="flex h-13 w-13 items-center justify-center rounded-full border border-emerald-400/50 bg-[#111113]/92 text-emerald-400 shadow-[0_14px_30px_rgba(14,14,18,0.28),inset_1px_1px_0_rgba(255,255,255,0.2)] backdrop-blur-xl transition-colors hover:border-emerald-400 hover:bg-emerald-600 hover:text-white"
              >
                <MessageCircle className="h-5 w-5" />
              </motion.a>

              <motion.button
                type="button"
                layoutId="book-orb-morph"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scaleX: 1.05, scaleY: 0.93 }}
                transition={GLASS_SPRING}
                onClick={() => {
                  playTick("click");
                  setQuickBookOpen(true);
                }}
                className="flex items-center gap-2.5 rounded-full border border-[#DFB664]/65 bg-gradient-to-r from-[#111113] via-[#211C16] to-[#B37E24] px-5 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#F5EFE6] uppercase shadow-[0_14px_34px_rgba(14,14,18,0.32),inset_1px_1px_0_rgba(255,255,255,0.22)] backdrop-blur-xl"
              >
                <CalendarPlus className="h-4 w-4 text-[#DFB664]" />
                Book Now
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      )}

      {/* Mobile Floating Liquid Glass Bottom Action Dock */}
      {!isDesktop && (
        <AnimatePresence>
          {visible && !quickBookOpen && (
            <motion.div
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 36 }}
              transition={GLASS_SPRING}
              className="fixed inset-x-3 bottom-3 z-40"
            >
              <LiquidGlass tone="noir" tier="control" radius="pill" scrim className="px-2 py-1.5">
                <div className="grid grid-cols-4 items-center gap-1">
                  <a
                    href={SITE_CONFIG.contact.phoneHref}
                    onClick={() => playTick("click")}
                    className="flex min-h-[44px] flex-col items-center justify-center gap-0.5 rounded-full text-[10px] font-medium tracking-[0.08em] text-[#F5EFE6] uppercase"
                  >
                    <Phone className="h-4 w-4 text-[#DFB664]" />
                    Call
                  </a>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => playTick("click")}
                    className="flex min-h-[44px] flex-col items-center justify-center gap-0.5 rounded-full text-[10px] font-medium tracking-[0.08em] text-[#F5EFE6] uppercase"
                  >
                    <MessageCircle className="h-4 w-4 text-emerald-400" />
                    WhatsApp
                  </a>
                  <a
                    href={SITE_CONFIG.address.googleMapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => playTick("click")}
                    className="flex min-h-[44px] flex-col items-center justify-center gap-0.5 rounded-full text-[10px] font-medium tracking-[0.08em] text-[#F5EFE6] uppercase"
                  >
                    <MapPin className="h-4 w-4 text-[#E25560]" />
                    Map
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      playTick("click");
                      setQuickBookOpen(true);
                    }}
                    className="flex min-h-[44px] items-center justify-center gap-1 rounded-full bg-gradient-to-r from-[#DFB664] to-[#B37E24] px-2 text-[10px] font-bold tracking-[0.1em] text-[#111113] uppercase"
                  >
                    Book
                  </button>
                </div>
              </LiquidGlass>
            </motion.div>
          )}
        </AnimatePresence>
      )}

      {mounted ? createPortal(modalPortal, document.body) : null}
    </>
  );
}
