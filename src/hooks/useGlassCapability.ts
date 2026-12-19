"use client";

import { useEffect, useState } from "react";

export type GlassCapability = "full" | "lite" | "static";

export interface GlassCapabilityState {
  capability: GlassCapability;
  prefersReducedMotion: boolean;
  prefersReducedTransparency: boolean;
  isTouchDevice: boolean;
  supportsSvgBackdropLens: boolean;
}

const DEFAULT_STATE: GlassCapabilityState = {
  capability: "lite",
  prefersReducedMotion: false,
  prefersReducedTransparency: false,
  isTouchDevice: false,
  supportsSvgBackdropLens: false,
};

export function useGlassCapability(override?: GlassCapability): GlassCapabilityState {
  const [state, setState] = useState<GlassCapabilityState>(DEFAULT_STATE);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const evaluate = () => {
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const reducedTransparency = window.matchMedia("(prefers-reduced-transparency: reduce)").matches;
      const highContrast = window.matchMedia("(prefers-contrast: more)").matches;
      const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
      const narrowViewport = window.innerWidth < 768;

      const nav = navigator as Navigator & {
        deviceMemory?: number;
        connection?: { saveData?: boolean };
      };
      const lowCores = typeof nav.hardwareConcurrency === "number" && nav.hardwareConcurrency <= 2;
      const lowMem = typeof nav.deviceMemory === "number" && nav.deviceMemory <= 2;
      const saveData = Boolean(nav.connection?.saveData);

      // SVG url(#filter) inside backdrop-filter is reliably supported in Blink/Chromium
      const ua = navigator.userAgent;
      const isChromium =
        /Chrome|Chromium|Edg|OPR|Brave/i.test(ua) && !/Firefox|FxiOS/i.test(ua);
      const supportsBackdrop =
        CSS.supports("backdrop-filter", "blur(10px)") ||
        CSS.supports("-webkit-backdrop-filter", "blur(10px)");

      let capability: GlassCapability = "full";
      if (reducedTransparency || highContrast || !supportsBackdrop) {
        capability = "static";
      } else if (reducedMotion || coarsePointer || narrowViewport || lowCores || lowMem || saveData) {
        capability = "lite";
      } else if (!isChromium) {
        // Non-Chromium browsers drop backdrop-filter if url(#svg) is mixed into the declaration
        capability = "lite";
      }

      setState({
        capability,
        prefersReducedMotion: reducedMotion,
        prefersReducedTransparency: reducedTransparency || highContrast,
        isTouchDevice: coarsePointer,
        supportsSvgBackdropLens: capability === "full" && isChromium,
      });
    };

    evaluate();

    const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mqTransp = window.matchMedia("(prefers-reduced-transparency: reduce)");
    const mqContrast = window.matchMedia("(prefers-contrast: more)");
    mqMotion.addEventListener("change", evaluate);
    mqTransp.addEventListener("change", evaluate);
    mqContrast.addEventListener("change", evaluate);
    window.addEventListener("resize", evaluate, { passive: true });

    return () => {
      mqMotion.removeEventListener("change", evaluate);
      mqTransp.removeEventListener("change", evaluate);
      mqContrast.removeEventListener("change", evaluate);
      window.removeEventListener("resize", evaluate);
    };
  }, []);

  if (override) {
    return {
      ...state,
      capability: override,
      supportsSvgBackdropLens: override === "full" ? state.supportsSvgBackdropLens : false,
    };
  }

  return state;
}
