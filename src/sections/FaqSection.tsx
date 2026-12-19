"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Sparkles } from "lucide-react";
import { STUDIO_FAQS } from "@/lib/seo";
import { GLASS_SPRING } from "@/data/glass";
import { LiquidGlass } from "@/components/glass/LiquidGlass";
import { useSoundFX } from "@/hooks/useSoundFX";
import { cn } from "@/lib/utils";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { playTick } = useSoundFX();

  return (
    <section
      id="faq"
      data-glass-tint="ivory-mist"
      aria-labelledby="faq-heading"
      className="relative px-4 py-20 md:px-10 md:py-24"
    >
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.26em] text-[#B37E24] uppercase">
              <Sparkles className="h-3.5 w-3.5 text-[#B8232E]" />
              Studio Answers · Chandigarh Tricity
            </span>
            <h2 id="faq-heading" className="mt-2 font-display text-4xl text-[#141414] md:text-5xl">
              Frequently Asked Questions
            </h2>
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-[#525252] md:text-sm">
            Everything first-timers and collectors ask before visiting SCO 8, Sector 27D,
            Chandigarh.
          </p>
        </div>

        <div className="space-y-3.5">
          {STUDIO_FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            return (
              <LiquidGlass
                key={item.question}
                tone={isOpen ? "noir" : "pearl"}
                tier="control"
                scrim
                radius="inner"
                className="overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => {
                    playTick("click");
                    setOpenIndex(isOpen ? null : idx);
                  }}
                  className={cn(
                    "flex w-full items-center justify-between gap-4 px-6 py-4 text-left transition-colors",
                    isOpen ? "text-[#F5EFE6]" : "text-[#141414]"
                  )}
                >
                  <div className="flex items-baseline gap-3.5">
                    <span
                      className={cn(
                        "text-xs font-semibold tracking-[0.18em]",
                        isOpen ? "text-[#DFB664]" : "text-[#B37E24]"
                      )}
                    >
                      0{idx + 1}
                    </span>
                    <span className="font-display text-xl md:text-2xl">{item.question}</span>
                  </div>
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 shrink-0 transition-transform duration-300",
                      isOpen ? "rotate-180 text-[#DFB664]" : "text-[#525252]"
                    )}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={GLASS_SPRING}
                      className="overflow-hidden"
                    >
                      <p className="border-t border-white/12 px-6 pt-3 pb-5 pl-14 text-sm leading-relaxed text-[#F5EFE6]/82">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </LiquidGlass>
            );
          })}
        </div>
      </div>
    </section>
  );
}
