/**
 * Apple-Inspired "Liquid Glass" Design Tokens
 * Tune blur, tint opacity, SVG refraction displacement, specular highlight,
 * and gold caustic glow from this single file (preview live on /styleguide).
 */

export interface LiquidGlassTokens {
  blurPx: number;
  saturatePct: number;
  brightness: number;
  tintOpacity: number;
  refractionScale: number;
  turbulenceFreq: number;
  highlightIntensity: number;
  causticOpacity: number;
  panelRadiusPx: number;
  innerRadiusPx: number;
  springStiffness: number;
  springDamping: number;
}

export const LIQUID_GLASS_TOKENS: LiquidGlassTokens = {
  blurPx: 18,
  saturatePct: 165,
  brightness: 1.04,
  tintOpacity: 0.62,
  refractionScale: 28,
  turbulenceFreq: 0.012,
  highlightIntensity: 0.72,
  causticOpacity: 0.24,
  panelRadiusPx: 32,
  innerRadiusPx: 20,
  springStiffness: 180,
  springDamping: 18,
};

export type GlassSectionTint =
  | "obsidian"
  | "warm-gold"
  | "crimson-ink"
  | "ivory-mist"
  | "deep-charcoal"
  | "smoke-dark";

export const SECTION_TINT_MAP: Record<GlassSectionTint, string> = {
  obsidian: "rgba(255, 255, 255, 0.62)",
  "warm-gold": "rgba(253, 246, 232, 0.66)",
  "crimson-ink": "rgba(253, 240, 241, 0.64)",
  "ivory-mist": "rgba(243, 244, 253, 0.66)",
  "deep-charcoal": "rgba(246, 244, 240, 0.68)",
  "smoke-dark": "rgba(255, 255, 255, 0.86)",
};

export const GLASS_SPRING = {
  type: "spring" as const,
  stiffness: LIQUID_GLASS_TOKENS.springStiffness,
  damping: LIQUID_GLASS_TOKENS.springDamping,
  mass: 0.9,
};
