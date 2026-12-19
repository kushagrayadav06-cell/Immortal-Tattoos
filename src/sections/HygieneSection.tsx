"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown, Download, Droplets, ShieldCheck, Sparkles, Syringe } from "lucide-react";
import { AFTERCARE_CHECKLIST, HYGIENE_PILLARS } from "@/data/hygiene";
import { SITE_CONFIG } from "@/data/site";
import { GLASS_SPRING } from "@/data/glass";
import { LiquidGlass } from "@/components/glass/LiquidGlass";
import { useSoundFX } from "@/hooks/useSoundFX";
import { cn } from "@/lib/utils";

const PILLAR_ICONS = [Syringe, ShieldCheck, Droplets, Sparkles];

export function HygieneSection() {
  const [expanded, setExpanded] = useState(false);
  const [checkedSteps, setCheckedSteps] = useState<Record<string, boolean>>({});
  const { playTick } = useSoundFX();

  const toggleStep = (key: string) => {
    playTick("click");
    setCheckedSteps((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleDownloadGuide = () => {
    playTick("success");
    const lines = [
      `${SITE_CONFIG.name.toUpperCase()} — OFFICIAL AFTERCARE GUIDE`,
      `Studio: ${SITE_CONFIG.address.full}`,
      `Phone / WhatsApp: ${SITE_CONFIG.contact.phoneDisplay}`,
      `Hours: ${SITE_CONFIG.hours.display}`,
      "",
      "=======================================================",
      ...AFTERCARE_CHECKLIST.flatMap((phase) => [
        "",
        `${phase.phase.toUpperCase()} (${phase.timeframe})`,
        ...phase.steps.map((s, i) => `  ${i + 1}. ${s}`),
      ]),
      "",
      "=======================================================",
      "Questions while healing? Message us on WhatsApp anytime!",
    ];

    const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "immortal-tattoos-aftercare-guide.txt";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <section
      id="hygiene"
      data-glass-tint="obsidian"
      className="relative px-4 py-24 md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-6xl space-y-12">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-semibold tracking-[0.26em] text-[#0D7A4E] uppercase">
              06 · Trust &amp; Aftercare
            </span>
            <h2 className="mt-2 font-display text-4xl text-[#141414] md:text-6xl">
              Clinical Hygiene. Calm Ritual.
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#4E4C47]">
            Great art demands hospital-grade cleanliness. Every session opens sterile, wrapped, and
            calm—and we guide you through every day of healing.
          </p>
        </div>

        {/* 4 Hygiene Glass Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {HYGIENE_PILLARS.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
            const accent =
              idx === 0
                ? "border-[#B8232E]/30 bg-[#FEF2F2] text-[#B8232E]"
                : idx === 1
                  ? "border-emerald-600/30 bg-emerald-50 text-[#0D7A4E]"
                  : idx === 2
                    ? "border-[#4A3CC9]/30 bg-indigo-50 text-[#4A3CC9]"
                    : "border-[#B37E24]/35 bg-[#FEF7E8] text-[#B37E24]";
            return (
              <LiquidGlass
                key={pillar.id}
                tier="control"
                interactive
                scrim
                radius="panel"
                className="p-6"
              >
                <div className={cn("flex h-11 w-11 items-center justify-center rounded-full border", accent)}>
                  <Icon className="h-5 w-5" />
                </div>
                <span className="mt-5 block text-[10px] font-semibold tracking-[0.2em] text-[#986719] uppercase">
                  {pillar.badge}
                </span>
                <h3 className="mt-1.5 font-display text-2xl text-[#141414]">{pillar.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4E4C47]">
                  {pillar.description}
                </p>
              </LiquidGlass>
            );
          })}
        </div>

        {/* Expandable & Downloadable Aftercare Checklist (Velvet Noir Vault) */}
        <LiquidGlass tone="noir" tier="panel" scrim radius="panel" className="p-6 md:p-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div>
              <span className="text-[11px] font-semibold tracking-[0.22em] text-[#DFB664] uppercase">
                Interactive Healing Companion
              </span>
              <h3 className="mt-1 font-display text-3xl text-[#F5EFE6]">
                Studio Aftercare Checklist
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleDownloadGuide}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium tracking-[0.14em] text-[#F5EFE6] uppercase transition-colors hover:border-[#DFB664] hover:bg-white/18"
              >
                <Download className="h-3.5 w-3.5 text-[#DFB664]" />
                Download Guide (.TXT)
              </button>

              <button
                type="button"
                onClick={() => {
                  playTick("click");
                  setExpanded((v) => !v);
                }}
                className="inline-flex items-center gap-2 rounded-full border border-[#DFB664]/65 bg-gradient-to-r from-[#DFB664] to-[#B37E24] px-4 py-2 text-xs font-semibold tracking-[0.14em] text-[#111113] uppercase shadow-sm transition-all hover:brightness-110"
              >
                {expanded ? "Hide Checklist" : "Open Checklist"}
                <ChevronDown
                  className={cn("h-4 w-4 transition-transform duration-300", expanded && "rotate-180")}
                />
              </button>
            </div>
          </div>

          <AnimatePresence initial={false}>
            {expanded && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={GLASS_SPRING}
                className="overflow-hidden"
              >
                <div className="mt-7 grid gap-6 border-t border-white/12 pt-7 md:grid-cols-3">
                  {AFTERCARE_CHECKLIST.map((phase, pIdx) => (
                    <div
                      key={phase.phase}
                      className="rounded-[20px] border border-white/12 bg-white/6 p-5"
                    >
                      <span className="text-[10px] font-semibold tracking-[0.22em] text-[#DFB664] uppercase">
                        {phase.timeframe}
                      </span>
                      <h4 className="mt-1 font-display text-2xl text-[#F5EFE6]">{phase.phase}</h4>

                      <ul className="mt-4 space-y-3">
                        {phase.steps.map((text, sIdx) => {
                          const key = `${pIdx}-${sIdx}`;
                          const done = Boolean(checkedSteps[key]);
                          return (
                            <li key={key}>
                              <button
                                type="button"
                                onClick={() => toggleStep(key)}
                                className="flex w-full items-start gap-3 text-left text-xs leading-relaxed text-[#F5EFE6]/82"
                              >
                                <span
                                  className={cn(
                                    "mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors",
                                    done
                                      ? "border-emerald-400 bg-emerald-500 text-[#111113]"
                                      : "border-white/30 bg-transparent"
                                  )}
                                >
                                  {done && <Check className="h-3 w-3 stroke-[3]" />}
                                </span>
                                <span className={done ? "line-through opacity-55" : ""}>{text}</span>
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </LiquidGlass>
      </div>
    </section>
  );
}
