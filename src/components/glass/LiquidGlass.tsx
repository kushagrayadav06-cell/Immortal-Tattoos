"use client";

import React, { createContext, useCallback, useContext, useRef } from "react";
import { motion, type HTMLMotionProps } from "framer-motion";
import { GLASS_SPRING } from "@/data/glass";
import { cn } from "@/lib/utils";
import type { GlassCapability } from "@/hooks/useGlassCapability";
import { useGlassContext } from "./GlassContext";

const NestingContext = createContext(false);

export interface LiquidGlassProps extends Omit<HTMLMotionProps<"div">, "children"> {
  children: React.ReactNode;
  /** Surface contrast tone: "pearl" light crystal or "noir" obsidian luxury contrast */
  tone?: "pearl" | "noir";
  /** "panel" uses SVG displacement lens on Chromium full capability; "control" & "orb" use clean blur */
  tier?: "panel" | "control" | "orb";
  /** Force a specific capability preview (used by /styleguide) */
  variantOverride?: GlassCapability;
  /** Radius preset respecting concentric panel/inner geometry */
  radius?: "panel" | "inner" | "pill" | "none";
  /** Enable spring squash-and-stretch + pointer sheen tracking */
  interactive?: boolean;
  /** Add a subtle dark contrast scrim behind text for guaranteed WCAG AA readability */
  scrim?: boolean;
  /** Manually mark nested to prevent double backdrop-filter */
  nested?: boolean;
  /** Optional className */
  className?: string;
}

const RADIUS_CLASSES: Record<NonNullable<LiquidGlassProps["radius"]>, string> = {
  panel: "rounded-[28px] md:rounded-[34px]",
  inner: "rounded-[18px] md:rounded-[20px]",
  pill: "rounded-full",
  none: "rounded-none",
};

export function LiquidGlass({
  children,
  tone = "pearl",
  tier = "panel",
  variantOverride,
  radius = "panel",
  interactive = false,
  scrim = false,
  nested,
  className,
  onPointerMove,
  onPointerLeave,
  style,
  ...rest
}: LiquidGlassProps) {
  const isInsideGlass = useContext(NestingContext);
  const { capability, supportsSvgBackdropLens, prefersReducedMotion } = useGlassContext();
  const ref = useRef<HTMLDivElement | null>(null);

  const effectiveCap = variantOverride ?? capability;
  const isNested = nested ?? isInsideGlass;
  const canUseLens =
    !isNested &&
    tier === "panel" &&
    effectiveCap === "full" &&
    (variantOverride === "full" || supportsSvgBackdropLens);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      onPointerMove?.(e);
      if (effectiveCap === "static" || e.pointerType === "touch") return;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const px = ((e.clientX - rect.left) / rect.width) * 100;
      const py = ((e.clientY - rect.top) / rect.height) * 100;
      const angle = (Math.atan2(py - 50, px - 50) * 180) / Math.PI + 135;

      el.style.setProperty("--local-light-x", `${px.toFixed(1)}%`);
      el.style.setProperty("--local-light-y", `${py.toFixed(1)}%`);
      el.style.setProperty("--local-light-angle", `${angle.toFixed(1)}deg`);
    },
    [effectiveCap, onPointerMove]
  );

  const handlePointerLeave = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      onPointerLeave?.(e);
      const el = ref.current;
      if (!el) return;
      el.style.removeProperty("--local-light-x");
      el.style.removeProperty("--local-light-y");
      el.style.removeProperty("--local-light-angle");
    },
    [onPointerLeave]
  );

  const surfaceClasses = cn(
    "liquid-glass",
    tone === "noir" && "liquid-glass--noir",
    RADIUS_CLASSES[radius],
    effectiveCap === "static"
      ? "liquid-glass--static"
      : isNested
        ? "liquid-glass--nested"
        : canUseLens
          ? "liquid-glass--lens liquid-glass--lens-hover"
          : "liquid-glass--backdrop",
    className
  );

  const motionProps =
    interactive && !prefersReducedMotion
      ? {
          whileHover: { scale: 1.012, y: -2 },
          whileTap: { scaleX: 1.022, scaleY: 0.968 },
          transition: GLASS_SPRING,
        }
      : { transition: GLASS_SPRING };

  return (
    <NestingContext.Provider value={true}>
      <motion.div
        ref={ref}
        className={surfaceClasses}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={style}
        {...motionProps}
        {...rest}
      >
        {scrim && effectiveCap !== "static" && <span aria-hidden="true" className="liquid-glass-scrim" />}
        {effectiveCap !== "static" && (
          <>
            <span aria-hidden="true" className="liquid-glass-caustic" />
            <span aria-hidden="true" className="liquid-glass-sheen" />
            <span aria-hidden="true" className="liquid-glass-rim" />
          </>
        )}
        <div className="relative z-10 h-full w-full">{children}</div>
      </motion.div>
    </NestingContext.Provider>
  );
}
