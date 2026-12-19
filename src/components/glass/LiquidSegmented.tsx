"use client";

import React from "react";
import { motion } from "framer-motion";
import { GLASS_SPRING } from "@/data/glass";
import { cn } from "@/lib/utils";
import { useSoundFX } from "@/hooks/useSoundFX";

export interface LiquidSegmentedOption<T extends string> {
  label: string;
  value: T;
}

interface LiquidSegmentedProps<T extends string> {
  options: LiquidSegmentedOption<T>[] | readonly T[];
  value: T;
  onChange: (value: T) => void;
  layoutId: string;
  className?: string;
  ariaLabel?: string;
}

export function LiquidSegmented<T extends string>({
  options,
  value,
  onChange,
  layoutId,
  className,
  ariaLabel = "Options",
}: LiquidSegmentedProps<T>) {
  const { playTick } = useSoundFX();

  const normalized: LiquidSegmentedOption<T>[] = options.map((opt) =>
    typeof opt === "string" ? { label: opt, value: opt } : opt
  );

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={cn(
        "relative inline-flex flex-wrap items-center gap-1 rounded-full border border-black/10 bg-white/65 p-1.5 shadow-[inset_0_2px_6px_rgba(20,20,24,0.06)] backdrop-blur-md",
        className
      )}
    >
      {normalized.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => {
              playTick("click");
              onChange(opt.value);
            }}
            className={cn(
              "relative z-10 rounded-full px-3 py-1.5 text-[11px] font-medium tracking-[0.08em] whitespace-nowrap uppercase transition-colors duration-200 sm:px-3.5 sm:py-2 sm:text-xs",
              active ? "text-[#FAF7F2]" : "text-[#4E4C47] hover:text-[#141414]"
            )}
          >
            {active && (
              <motion.span
                layoutId={layoutId}
                transition={GLASS_SPRING}
                className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-[#141414] via-[#26211A] to-[#B37E24] shadow-[0_4px_14px_rgba(20,20,24,0.2),inset_1px_1px_0_rgba(255,255,255,0.25)]"
              />
            )}
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
