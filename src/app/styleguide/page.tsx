"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check, Compass, Copy, RotateCcw, ShieldCheck, Sparkles, Star } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { LiquidGlass } from "@/components/glass/LiquidGlass";
import { LiquidButton } from "@/components/glass/LiquidButton";
import { LiquidSegmented } from "@/components/glass/LiquidSegmented";
import { useGlassContext } from "@/components/glass/GlassContext";
import { useStudioStatus } from "@/hooks/useStudioStatus";

export default function StyleguidePage() {
  const {
    tokens,
    setTokens,
    resetTokens,
    capability,
    supportsSvgBackdropLens,
    requestDeviceTilt,
    motionTiltEnabled,
  } = useGlassContext();
  const status = useStudioStatus();

  const [tab, setTab] = useState<"Preview" | "Specs" | "Tokens">("Preview");
  const [copied, setCopied] = useState(false);

  const handleCopyTokens = () => {
    navigator.clipboard?.writeText(JSON.stringify(tokens, null, 2));
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <main id="main-content" className="relative min-h-screen px-4 pt-28 pb-24 md:px-10">
      <div className="mx-auto max-w-6xl space-y-14">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-[#B37E24] uppercase hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Studio Experience
            </Link>
            <h1 className="mt-4 font-display text-5xl text-[#141414] md:text-6xl">
              Liquid Glass System
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#4E4C47]">
              Interactive design-token workbench for Immortal Tattoos. Tune live CSS &amp; SVG
              refraction parameters synced with{" "}
              <code className="rounded bg-black/8 px-1.5 py-0.5 text-[#986719]">
                src/data/glass.ts
              </code>
              .
            </p>
          </div>

          <LiquidGlass tier="control" radius="pill" className="px-4 py-2.5">
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="text-[#4E4C47]">Detected Capability:</span>
              <span className="rounded-full bg-[#B37E24]/18 px-2.5 py-0.5 font-semibold text-[#986719] uppercase">
                {capability}
              </span>
              <span className="text-[#525252]">
                SVG Lens: {supportsSvgBackdropLens ? "Active (Chromium)" : "Fallback Blur"}
              </span>
            </div>
          </LiquidGlass>
        </div>

        {/* Live Token Tuner */}
        <LiquidGlass tier="panel" scrim className="p-6 md:p-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="text-[11px] font-semibold tracking-[0.22em] text-[#B8232E] uppercase">
                Live Parameter Lab
              </span>
              <h2 className="font-display text-2xl text-[#141414]">
                Tune Material Refraction &amp; Specular Light
              </h2>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <LiquidButton variant="glass" size="sm" onClick={requestDeviceTilt}>
                <Compass className="h-3.5 w-3.5" />
                {motionTiltEnabled ? "Tilt Active" : "Enable Device Tilt"}
              </LiquidButton>
              <LiquidButton variant="ghost" size="sm" onClick={resetTokens}>
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </LiquidButton>
              <LiquidButton variant="gold" size="sm" onClick={handleCopyTokens}>
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? "Copied JSON" : "Copy Tokens"}
              </LiquidButton>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <label className="space-y-2 text-xs">
              <div className="flex justify-between text-[#2A2825]">
                <span>Backdrop Blur</span>
                <span className="font-semibold text-[#986719]">{tokens.blurPx}px</span>
              </div>
              <input
                type="range"
                min={6}
                max={32}
                value={tokens.blurPx}
                onChange={(e) => setTokens((t) => ({ ...t, blurPx: Number(e.target.value) }))}
                className="w-full accent-[#B37E24]"
              />
            </label>

            <label className="space-y-2 text-xs">
              <div className="flex justify-between text-[#2A2825]">
                <span>Refraction Scale</span>
                <span className="font-semibold text-[#986719]">{tokens.refractionScale}</span>
              </div>
              <input
                type="range"
                min={0}
                max={48}
                value={tokens.refractionScale}
                onChange={(e) =>
                  setTokens((t) => ({ ...t, refractionScale: Number(e.target.value) }))
                }
                className="w-full accent-[#B37E24]"
              />
            </label>

            <label className="space-y-2 text-xs">
              <div className="flex justify-between text-[#2A2825]">
                <span>Specular Rim</span>
                <span className="font-semibold text-[#986719]">{tokens.highlightIntensity.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min={0.1}
                max={0.75}
                step={0.02}
                value={tokens.highlightIntensity}
                onChange={(e) =>
                  setTokens((t) => ({ ...t, highlightIntensity: Number(e.target.value) }))
                }
                className="w-full accent-[#B37E24]"
              />
            </label>

            <label className="space-y-2 text-xs">
              <div className="flex justify-between text-[#2A2825]">
                <span>Gold Caustic Glow</span>
                <span className="font-semibold text-[#986719]">{tokens.causticOpacity.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min={0}
                max={0.45}
                step={0.02}
                value={tokens.causticOpacity}
                onChange={(e) =>
                  setTokens((t) => ({ ...t, causticOpacity: Number(e.target.value) }))
                }
                className="w-full accent-[#B37E24]"
              />
            </label>
          </div>
        </LiquidGlass>

        {/* Three Capability Tiers Over High-Contrast Art Strip */}
        <section className="space-y-5">
          <div>
            <span className="text-[11px] font-semibold tracking-[0.22em] text-[#4A3CC9] uppercase">
              01 · Material Tiers
            </span>
            <h2 className="mt-1 font-display text-3xl text-[#141414]">
              Full (Lensing) vs. Lite (Blur) vs. Static (High Contrast)
            </h2>
          </div>

          <div className="relative overflow-hidden rounded-[36px] border border-black/10 p-6 md:p-10">
            {/* Vibrant ink, cobalt & gold stripes underneath to demonstrate optical displacement */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-75"
              style={{
                background:
                  "repeating-linear-gradient(125deg, rgba(179,126,36,0.28) 0px, rgba(179,126,36,0.28) 14px, transparent 14px, transparent 48px), radial-gradient(circle at 28% 40%, rgba(184,35,46,0.34), transparent 55%), radial-gradient(circle at 75% 60%, rgba(74,60,201,0.26), transparent 50%)",
              }}
            />

            <div className="relative z-10 grid gap-6 md:grid-cols-3">
              {(["full", "lite", "static"] as const).map((mode) => (
                <LiquidGlass
                  key={mode}
                  variantOverride={mode}
                  tier="panel"
                  interactive
                  scrim
                  className="p-6"
                >
                  <span className="inline-block rounded-full border border-[#B37E24]/40 bg-[#FEF7E8] px-3 py-1 text-[10px] font-semibold tracking-[0.2em] text-[#986719] uppercase">
                    Variant: {mode}
                  </span>
                  <h3 className="mt-4 font-display text-2xl text-[#141414]">
                    {mode === "full"
                      ? "Refractive Lens"
                      : mode === "lite"
                        ? "Adaptive Blur"
                        : "Accessible Solid"}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#4E4C47]">
                    {mode === "full"
                      ? "Chromium SVG displacement lens + pointer-tracked conic rim + bottom warm-amber caustic."
                      : mode === "lite"
                        ? "Clean blur + saturate + dynamic rim for Safari, Firefox, mobile & battery-saver."
                        : "Crisp opaque white pearl surface with burnished gold hairline for high contrast modes."}
                  </p>
                </LiquidGlass>
              ))}
            </div>
          </div>
        </section>

        {/* Controls, Inputs, Segmented & Status Chips */}
        <section className="grid gap-6 md:grid-cols-2">
          <LiquidGlass tier="panel" scrim className="space-y-6 p-6 md:p-8">
            <span className="text-[11px] font-semibold tracking-[0.22em] text-[#B37E24] uppercase">
              02 · Buttons &amp; Segmented Thumb
            </span>

            <div className="flex flex-wrap gap-3">
              <LiquidButton variant="gold" size="md">
                Primary Ink Gold
              </LiquidButton>
              <LiquidButton variant="glass" size="md">
                Liquid Glass
              </LiquidButton>
              <LiquidButton variant="blood" size="md">
                Crimson Ink
              </LiquidButton>
              <LiquidButton variant="ghost" size="md">
                Ghost Hairline
              </LiquidButton>
            </div>

            <div className="space-y-2">
              <span className="block text-xs text-[#525252]">Sliding Glass Thumb</span>
              <LiquidSegmented
                options={["Preview", "Specs", "Tokens"] as const}
                value={tab}
                onChange={setTab}
                layoutId="styleguide-seg"
              />
            </div>

            <div className="flex flex-wrap gap-2.5 pt-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#B37E24]/35 bg-[#FEF7E8] px-3.5 py-1.5 text-xs font-medium text-[#141414]">
                <Star className="h-3.5 w-3.5 fill-[#D49B35] text-[#D49B35]" />
                {SITE_CONFIG.reviews.badgeLabel}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-600/35 bg-emerald-50 px-3.5 py-1.5 text-xs font-medium text-[#0D7A4E]">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                {status.badgeText}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-black/12 bg-white/80 px-3.5 py-1.5 text-xs font-medium text-[#141414]">
                <Sparkles className="h-3.5 w-3.5 text-[#B8232E]" />
                {SITE_CONFIG.inclusivity.badgeTitle}
              </span>
            </div>
          </LiquidGlass>

          <LiquidGlass tier="panel" scrim className="space-y-5 p-6 md:p-8">
            <span className="text-[11px] font-semibold tracking-[0.22em] text-[#B37E24] uppercase">
              03 · Inputs &amp; Concentric Cards
            </span>

            <div>
              <label className="mb-1.5 block text-xs font-semibold tracking-[0.14em] text-[#2A2825] uppercase">
                Default Glass Field
              </label>
              <input
                type="text"
                defaultValue="Fine line chrysanthemum on collarbone"
                className="w-full rounded-[16px] border border-black/15 bg-white/85 px-4 py-3 text-sm text-[#141414] focus:border-[#B37E24] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold tracking-[0.14em] text-[#B8232E] uppercase">
                Validation State
              </label>
              <input
                type="text"
                defaultValue="Invalid input preview"
                className="w-full rounded-[16px] border border-[#B8232E] bg-[#FEF2F2] px-4 py-3 text-sm text-[#141414] focus:outline-none"
              />
              <p className="mt-1 text-xs font-medium text-[#B8232E]">
                Please enter at least 8 characters describing your tattoo idea.
              </p>
            </div>

            <LiquidGlass radius="inner" className="p-4">
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#0D7A4E]" />
                <div>
                  <p className="text-sm font-semibold text-[#141414]">
                    Auto-Nested Glass Surface
                  </p>
                  <p className="mt-1 text-xs text-[#4E4C47]">
                    Inherits concentric corner radius (20px inside 32px) and disables inner
                    backdrop-filter automatically to prevent nested blur performance penalties.
                  </p>
                </div>
              </div>
            </LiquidGlass>
          </LiquidGlass>
        </section>
      </div>
    </main>
  );
}
