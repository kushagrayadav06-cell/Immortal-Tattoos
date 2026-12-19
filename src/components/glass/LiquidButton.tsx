"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { GLASS_SPRING } from "@/data/glass";
import { cn } from "@/lib/utils";
import { useGlassContext } from "./GlassContext";
import { useSoundFX } from "@/hooks/useSoundFX";

export interface LiquidButtonProps {
  children: React.ReactNode;
  variant?: "gold" | "glass" | "blood" | "ghost";
  size?: "sm" | "md" | "lg";
  magnetic?: boolean;
  href?: string;
  target?: string;
  rel?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  ariaLabel?: string;
}

const SIZE_CLASSES: Record<NonNullable<LiquidButtonProps["size"]>, string> = {
  sm: "px-4 py-2 text-xs tracking-[0.14em]",
  md: "px-6 py-3 text-sm tracking-[0.12em]",
  lg: "px-8 py-4 text-sm md:text-base tracking-[0.14em]",
};

const VARIANT_CLASSES: Record<NonNullable<LiquidButtonProps["variant"]>, string> = {
  gold: "bg-gradient-to-r from-[#141414] via-[#26211A] to-[#141414] text-[#FAF7F2] border border-[#B37E24]/70 shadow-[0_12px_28px_rgba(20,20,24,0.18),inset_1px_1px_0_rgba(255,255,255,0.22)] hover:from-[#B37E24] hover:via-[#C8963E] hover:to-[#986719] hover:text-white",
  glass:
    "bg-white/75 text-[#141414] border border-black/12 shadow-[0_10px_26px_rgba(20,20,24,0.08),inset_1px_1px_0_rgba(255,255,255,0.95)] backdrop-blur-md hover:bg-white/95 hover:border-[#B37E24]/55",
  blood:
    "bg-gradient-to-br from-[#C22733] to-[#8B1A1A] text-white border border-[#8B1A1A]/70 shadow-[0_10px_26px_rgba(184,35,46,0.25),inset_1px_1px_0_rgba(255,255,255,0.35)] hover:from-[#D42F3B]",
  ghost:
    "bg-transparent text-[#141414]/85 border border-black/15 hover:border-[#B37E24]/65 hover:bg-white/55 hover:text-[#141414]",
};

export function LiquidButton({
  children,
  variant = "glass",
  size = "md",
  magnetic = true,
  href,
  target,
  rel,
  type = "button",
  disabled = false,
  className,
  onClick,
  ariaLabel,
}: LiquidButtonProps) {
  const { capability, prefersReducedMotion, isTouchDevice } = useGlassContext();
  const { playTick } = useSoundFX();
  const ref = useRef<HTMLDivElement | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const useMagnetic = magnetic && !prefersReducedMotion && !isTouchDevice;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!useMagnetic || disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    setOffset({ x: dx * 0.22, y: dy * 0.22 });
  };

  const handleMouseLeave = () => {
    if (offset.x !== 0 || offset.y !== 0) setOffset({ x: 0, y: 0 });
  };

  const classes = cn(
    "relative inline-flex items-center justify-center gap-2.5 rounded-full font-medium uppercase transition-colors select-none overflow-hidden",
    capability === "static" && variant === "glass"
      ? "bg-white border-[#B37E24]/60 text-[#141414]"
      : "",
    SIZE_CLASSES[size],
    VARIANT_CLASSES[variant],
    disabled && "opacity-50 pointer-events-none",
    className
  );

  const motionAnim = prefersReducedMotion
    ? {}
    : {
        animate: { x: offset.x, y: offset.y },
        whileHover: { scale: 1.03 },
        whileTap: { scaleX: 1.045, scaleY: 0.94 },
        transition: GLASS_SPRING,
      };

  const innerContent = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-3 top-0 h-px bg-gradient-to-r from-transparent via-white/45 to-transparent"
      />
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </>
  );

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={() => playTick("hover")}
      className="inline-block"
      {...motionAnim}
    >
      {href ? (
        <a
          href={href}
          target={target}
          rel={rel}
          aria-label={ariaLabel}
          onClick={(e) => {
            playTick("click");
            onClick?.(e);
          }}
          className={classes}
        >
          {innerContent}
        </a>
      ) : (
        <button
          type={type}
          disabled={disabled}
          aria-label={ariaLabel}
          onClick={(e) => {
            playTick("click");
            onClick?.(e);
          }}
          className={classes}
        >
          {innerContent}
        </button>
      )}
    </motion.div>
  );
}
