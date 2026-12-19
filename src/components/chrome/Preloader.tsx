"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useGlassContext } from "@/components/glass/GlassContext";
import { StudioLogoSeal } from "@/components/ui/StudioCrest";

/**
 * Animated Ink-Drop & Hairline Preloader
 * Max 1.8s reveal, skippable anytime via button or Escape.
 */
export function Preloader() {
  const { prefersReducedMotion } = useGlassContext();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (prefersReducedMotion) {
      setVisible(false);
      return;
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 1750);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setVisible(false);
    };
    window.addEventListener("keydown", onKey);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
    };
  }, [prefersReducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            clipPath: "circle(0% at 50% 50%)",
            transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
          }}
          style={{ clipPath: "circle(120% at 50% 50%)" }}
          className="fixed inset-0 z-[110] flex flex-col items-center justify-center bg-[#F2F2F2] px-6"
          role="dialog"
          aria-label="Studio loading reveal"
        >
          <div className="relative flex flex-col items-center">
            <div className="relative flex h-32 w-32 items-center justify-center">
              <svg
                viewBox="0 0 130 130"
                className="pointer-events-none absolute inset-0 h-full w-full text-[#B37E24]"
                fill="none"
                aria-hidden="true"
              >
                <motion.circle
                  cx="65"
                  cy="65"
                  r="60"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeDasharray="3 4"
                  initial={{ pathLength: 0, rotate: -35 }}
                  animate={{ pathLength: 1, rotate: 0 }}
                  transition={{ duration: 1.05, ease: "easeInOut" }}
                />
                <motion.polygon
                  points="65,12 111,94 19,94"
                  stroke="#B8232E"
                  strokeOpacity="0.45"
                  strokeWidth="1.1"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.95, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                />
              </svg>

              <motion.div
                initial={{ scale: 0.72, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              >
                <StudioLogoSeal size={92} priority />
              </motion.div>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.5 }}
              className="mt-5 font-display text-2xl tracking-[0.28em] text-[#141414] uppercase"
            >
              Immortal Tattoos
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.85 }}
              transition={{ delay: 0.55, duration: 0.5 }}
              className="mt-1.5 text-[11px] font-medium tracking-[0.3em] text-[#B37E24] uppercase"
            >
              Since 2010 · Sector 27D, Chandigarh
            </motion.p>

            <button
              type="button"
              onClick={() => setVisible(false)}
              className="mt-8 rounded-full border border-black/15 bg-white/75 px-4 py-1.5 text-[11px] tracking-[0.18em] text-[#4E4C47] uppercase shadow-xs transition-colors hover:border-[#B37E24] hover:text-[#141414]"
            >
              Enter Studio
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
