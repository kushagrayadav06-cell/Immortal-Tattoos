"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import {
  LIQUID_GLASS_TOKENS,
  SECTION_TINT_MAP,
  type GlassSectionTint,
  type LiquidGlassTokens,
} from "@/data/glass";
import { useGlassCapability, type GlassCapability } from "@/hooks/useGlassCapability";
import { usePointerLight } from "@/hooks/usePointerLight";

interface GlassContextValue {
  tokens: LiquidGlassTokens;
  setTokens: React.Dispatch<React.SetStateAction<LiquidGlassTokens>>;
  resetTokens: () => void;
  capability: GlassCapability;
  supportsSvgBackdropLens: boolean;
  prefersReducedMotion: boolean;
  isTouchDevice: boolean;
  activeSectionTint: GlassSectionTint;
  setActiveSectionTint: (tint: GlassSectionTint) => void;
  motionTiltEnabled: boolean;
  requestDeviceTilt: () => Promise<boolean>;
}

const GlassContext = createContext<GlassContextValue>({
  tokens: LIQUID_GLASS_TOKENS,
  setTokens: () => undefined,
  resetTokens: () => undefined,
  capability: "lite",
  supportsSvgBackdropLens: false,
  prefersReducedMotion: false,
  isTouchDevice: false,
  activeSectionTint: "obsidian",
  setActiveSectionTint: () => undefined,
  motionTiltEnabled: false,
  requestDeviceTilt: async () => false,
});

export function GlassProvider({
  children,
  capabilityOverride,
}: {
  children: React.ReactNode;
  capabilityOverride?: GlassCapability;
}) {
  const [tokens, setTokens] = useState<LiquidGlassTokens>(LIQUID_GLASS_TOKENS);
  const [activeSectionTint, setActiveSectionTint] = useState<GlassSectionTint>("obsidian");

  const capState = useGlassCapability(capabilityOverride);
  const { motionEnabled, requestDeviceTilt } = usePointerLight(capState.capability !== "static");

  const resetTokens = useCallback(() => {
    setTokens(LIQUID_GLASS_TOKENS);
  }, []);

  // Push live token values into CSS custom properties
  useEffect(() => {
    if (typeof document === "undefined") return;
    const root = document.documentElement;
    root.style.setProperty("--glass-blur", `${tokens.blurPx}px`);
    root.style.setProperty("--glass-saturate", `${tokens.saturatePct}%`);
    root.style.setProperty("--glass-brightness", `${tokens.brightness}`);
    root.style.setProperty("--glass-tint-opacity", `${tokens.tintOpacity}`);
    root.style.setProperty("--glass-highlight", `${tokens.highlightIntensity}`);
    root.style.setProperty("--glass-caustic", `${tokens.causticOpacity}`);
    root.style.setProperty("--glass-panel-radius", `${tokens.panelRadiusPx}px`);
    root.style.setProperty("--glass-inner-radius", `${tokens.innerRadiusPx}px`);
  }, [tokens]);

  // Adaptive tint shift based on visible section behind floating UI
  useEffect(() => {
    if (typeof document === "undefined") return;
    const baseColor = SECTION_TINT_MAP[activeSectionTint];
    document.documentElement.style.setProperty("--glass-adaptive-tint", baseColor);
  }, [activeSectionTint]);

  // Track section behind top chrome + main viewport for accurate adaptive glass tinting
  useEffect(() => {
    if (typeof window === "undefined") return;
    let rafId = 0;

    const updateTintFromScroll = () => {
      rafId = 0;
      const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-glass-tint]"));
      if (sections.length === 0) return;

      const navProbeY = 56;
      const centerProbeY = window.innerHeight * 0.45;
      let candidate = sections.find((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= navProbeY && r.bottom >= navProbeY;
      });

      if (!candidate) {
        candidate = sections.find((el) => {
          const r = el.getBoundingClientRect();
          return r.top <= centerProbeY && r.bottom >= centerProbeY;
        });
      }

      const tint = candidate?.getAttribute("data-glass-tint") as GlassSectionTint | null;
      if (tint && tint in SECTION_TINT_MAP) {
        setActiveSectionTint((prev) => (prev === tint ? prev : tint));
      }
    };

    const scheduleUpdate = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateTintFromScroll);
    };

    updateTintFromScroll();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    const mutationObserver = new MutationObserver(scheduleUpdate);
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      mutationObserver.disconnect();
    };
  }, []);

  return (
    <GlassContext.Provider
      value={{
        tokens,
        setTokens,
        resetTokens,
        capability: capState.capability,
        supportsSvgBackdropLens: capState.supportsSvgBackdropLens,
        prefersReducedMotion: capState.prefersReducedMotion,
        isTouchDevice: capState.isTouchDevice,
        activeSectionTint,
        setActiveSectionTint,
        motionTiltEnabled: motionEnabled,
        requestDeviceTilt,
      }}
    >
      {children}
    </GlassContext.Provider>
  );
}

export function useGlassContext() {
  return useContext(GlassContext);
}
