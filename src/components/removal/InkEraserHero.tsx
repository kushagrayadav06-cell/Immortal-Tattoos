"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { REMOVAL_CONFIG } from "@/data/removal";

interface TrailPoint {
  x: number;
  y: number;
  r: number;
  bornAt: number;
}

/**
 * Flood-fills exterior near-white studio backdrop (#F3F3F3) from image edges
 * so the portrait composites cleanly over the giant background brush graffiti.
 */
function buildTransparentPortraitCanvas(img: HTMLImageElement): HTMLCanvasElement {
  const w = img.naturalWidth || img.width;
  const h = img.naturalHeight || img.height;
  const off = document.createElement("canvas");
  off.width = w;
  off.height = h;
  const ctx = off.getContext("2d", { willReadFrequently: true });
  if (!ctx) return off;

  ctx.drawImage(img, 0, 0, w, h);
  const imageData = ctx.getImageData(0, 0, w, h);
  const data = imageData.data;

  const isBg = (x: number, y: number, idx: number) => {
    const o = idx * 4;
    const r = data[o];
    const g = data[o + 1];
    const b = data[o + 2];
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    // Strict bright threshold avoids leaking into heather-grey cotton; allow softer corner vignette threshold only outside torso bounds
    const inCornerVignetteMargin = y > h * 0.78 && (x < w * 0.16 || x > w * 0.84);
    const threshold = inCornerVignetteMargin ? 174 : 206;
    return min > threshold && max - min < 14;
  };

  const visited = new Uint8Array(w * h);
  const queue = new Int32Array(w * h);
  let head = 0;
  let tail = 0;

  const pushIfBg = (x: number, y: number) => {
    const idx = y * w + x;
    if (!visited[idx] && isBg(x, y, idx)) {
      visited[idx] = 1;
      queue[tail++] = idx;
    }
  };

  // Seed along top, side edges, outer bottom vignette margins, and pure-white waist gaps
  for (let x = 0; x < w; x++) {
    pushIfBg(x, 0);
    const oBottom = ((h - 1) * w + x) * 4;
    const minBottom = Math.min(data[oBottom], data[oBottom + 1], data[oBottom + 2]);
    if (x < w * 0.16 || x > w * 0.84 || minBottom > 216) {
      pushIfBg(x, h - 1);
    }
  }
  for (let y = 0; y < h; y++) {
    pushIfBg(0, y);
    pushIfBg(w - 1, y);
  }

  while (head < tail) {
    const idx = queue[head++];
    data[idx * 4 + 3] = 0;
    const x = idx % w;
    const y = (idx - x) / w;
    if (x > 0) pushIfBg(x - 1, y);
    if (x < w - 1) pushIfBg(x + 1, y);
    if (y > 0) pushIfBg(x, y - 1);
    if (y < h - 1) pushIfBg(x, y + 1);
  }

  // Soft 1px feathering along background silhouette to prevent grey haloing
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const idx = y * w + x;
      if (visited[idx]) continue;
      if (visited[idx - 1] || visited[idx + 1] || visited[idx - w] || visited[idx + w]) {
        const o = idx * 4;
        const max = Math.max(data[o], data[o + 1], data[o + 2]);
        const min = Math.min(data[o], data[o + 1], data[o + 2]);
        if (min > 192 && max - min < 16) {
          data[o + 3] = 95;
        }
      }
    }
  }

  ctx.putImageData(imageData, 0, 0);
  return off;
}

interface InkEraserHeroProps {
  /** Standalone /tattoo-removal includes the exact video top navigation bar; embedded omits navbar for homepage section */
  embedded?: boolean;
  eyebrowNote?: string;
  ctaHref?: string;
  ctaLabel?: string;
}

export function InkEraserHero({
  embedded = false,
  eyebrowNote,
  ctaHref = "#removal-before-after",
  ctaLabel = REMOVAL_CONFIG.hero.ctaPrimary,
}: InkEraserHeroProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const trailRef = useRef<TrailPoint[]>([]);
  const pointerRef = useRef<{ x: number; y: number; smoothX: number; smoothY: number; inside: boolean }>({
    x: 0,
    y: 0,
    smoothX: 0,
    smoothY: 0,
    inside: false,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let baseReady: HTMLCanvasElement | null = null;
    let cleanReady: HTMLCanvasElement | null = null;
    let cancelled = false;

    const imgBase = new window.Image();
    imgBase.src = REMOVAL_CONFIG.hero.portraitTattooed;
    imgBase.onload = () => {
      if (!cancelled) baseReady = buildTransparentPortraitCanvas(imgBase);
    };

    const imgClean = new window.Image();
    imgClean.src = REMOVAL_CONFIG.hero.portraitClean;
    imgClean.onload = () => {
      if (!cancelled) cleanReady = buildTransparentPortraitCanvas(imgClean);
    };

    // Low-res metaball mask canvas (fast SDF thresholding) + full-res composite canvas
    const metaCanvas = document.createElement("canvas");
    const metaCtx = metaCanvas.getContext("2d", { willReadFrequently: true });
    const compCanvas = document.createElement("canvas");
    const compCtx = compCanvas.getContext("2d");

    const resize = () => {
      const rect = stage.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      compCanvas.width = canvas.width;
      compCanvas.height = canvas.height;
      // 0.28 scale metaball mask (~220px wide) keeps threshold loop under 0.25ms
      metaCanvas.width = Math.max(120, Math.floor(rect.width * 0.28));
      metaCanvas.height = Math.max(120, Math.floor(rect.height * 0.28));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize, { passive: true });

    let rafId = 0;
    const startTime = performance.now();

    const drawPortraitFlushBottom = (
      targetCtx: CanvasRenderingContext2D,
      source: HTMLCanvasElement,
      w: number,
      h: number
    ) => {
      // Scale portrait large and flush at bottom edge, matching video composition
      const scale = Math.max((h * 0.96) / source.height, (w * 0.85) / source.width);
      const dw = source.width * scale;
      const dh = source.height * scale;
      const dx = (w - dw) / 2;
      const dy = h - dh;
      targetCtx.drawImage(source, dx, dy, dw, dh);
    };

    const render = (now: number) => {
      rafId = window.requestAnimationFrame(render);
      if (!baseReady || !cleanReady || !metaCtx || !compCtx) return;

      const rect = stage.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      if (w < 10 || h < 10) return;

      const dpr = canvas.width / w;

      // Smooth pointer inertia
      if (pointerRef.current.inside) {
        pointerRef.current.smoothX += (pointerRef.current.x - pointerRef.current.smoothX) * 0.26;
        pointerRef.current.smoothY += (pointerRef.current.y - pointerRef.current.smoothY) * 0.26;
      }

      ctx.clearRect(0, 0, w, h);
      drawPortraitFlushBottom(ctx, baseReady, w, h);

      // Prune trail points older than 1250ms
      const lifetime = 1250;
      trailRef.current = trailRef.current.filter((p) => now - p.bornAt < lifetime);

      const points: TrailPoint[] = [...trailRef.current];
      const elapsed = (now - startTime) / 1000;

      if (pointerRef.current.inside) {
        points.push({
          x: pointerRef.current.smoothX,
          y: pointerRef.current.smoothY,
          r: Math.min(w, h) * 0.19,
          bornAt: now,
        });
      } else if (points.length === 0) {
        // Gentle idle sweep matching the organic motion in the reference video
        const sx = w * (0.5 + Math.sin(elapsed * 0.85) * 0.15);
        const sy = h * (0.56 + Math.cos(elapsed * 1.15) * 0.16);
        const sx2 = w * (0.5 + Math.sin((elapsed - 0.28) * 0.85) * 0.15);
        const sy2 = h * (0.56 + Math.cos((elapsed - 0.28) * 1.15) * 0.16);
        points.push(
          { x: sx, y: sy, r: Math.min(w, h) * 0.2, bornAt: now },
          { x: sx2, y: sy2, r: Math.min(w, h) * 0.16, bornAt: now - 260 }
        );
      }

      if (points.length === 0) return;

      // 1. Draw soft overlapping circles onto metaCanvas
      const mw = metaCanvas.width;
      const mh = metaCanvas.height;
      const sx = mw / w;
      const sy = mh / h;

      metaCtx.clearRect(0, 0, mw, mh);
      for (const pt of points) {
        const age = Math.max(0, now - pt.bornAt);
        const life = Math.max(0, 1 - age / lifetime);
        const mr = pt.r * sx * (0.72 + 0.34 * life);
        const mx = pt.x * sx;
        const my = pt.y * sy;
        const grad = metaCtx.createRadialGradient(mx, my, 0, mx, my, mr);
        grad.addColorStop(0, `rgba(255,255,255,${(life * 0.95).toFixed(3)})`);
        grad.addColorStop(0.5, `rgba(255,255,255,${(life * 0.58).toFixed(3)})`);
        grad.addColorStop(1, "rgba(255,255,255,0)");
        metaCtx.fillStyle = grad;
        metaCtx.beginPath();
        metaCtx.arc(mx, my, mr, 0, Math.PI * 2);
        metaCtx.fill();
      }

      // 2. Metaball alpha contrast threshold -> sharp liquid organic edge!
      const imgData = metaCtx.getImageData(0, 0, mw, mh);
      const d = imgData.data;
      for (let i = 3; i < d.length; i += 4) {
        const a = d[i];
        if (a < 102) {
          d[i] = 0;
        } else if (a > 128) {
          d[i] = 255;
        } else {
          d[i] = (a - 102) * 9.8;
        }
      }
      metaCtx.putImageData(imgData, 0, 0);

      // 3. Composite clean portrait through crisp upscaled metaball mask
      compCtx.setTransform(1, 0, 0, 1, 0, 0);
      compCtx.clearRect(0, 0, compCanvas.width, compCanvas.height);
      compCtx.imageSmoothingEnabled = true;
      compCtx.drawImage(metaCanvas, 0, 0, compCanvas.width, compCanvas.height);

      compCtx.globalCompositeOperation = "source-in";
      compCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawPortraitFlushBottom(compCtx, cleanReady, w, h);
      compCtx.globalCompositeOperation = "source-over";

      ctx.drawImage(compCanvas, 0, 0, w, h);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const pushPointer = (clientX: number, clientY: number) => {
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    if (!pointerRef.current.inside) {
      pointerRef.current.smoothX = x;
      pointerRef.current.smoothY = y;
    }
    pointerRef.current.x = x;
    pointerRef.current.y = y;
    pointerRef.current.inside = true;

    const now = performance.now();
    const last = trailRef.current[trailRef.current.length - 1];
    if (!last || Math.hypot(x - last.x, y - last.y) > 12 || now - last.bornAt > 36) {
      trailRef.current.push({
        x,
        y,
        r: Math.min(rect.width, rect.height) * (0.14 + Math.random() * 0.05),
        bornAt: now,
      });
      if (trailRef.current.length > 16) trailRef.current.shift();
    }
  };

  return (
    <section
      ref={heroRef}
      id={embedded ? "removal-concept" : "removal-hero"}
      data-glass-tint={embedded ? "smoke-dark" : undefined}
      onPointerMove={(e) => pushPointer(e.clientX, e.clientY)}
      onPointerLeave={() => {
        pointerRef.current.inside = false;
      }}
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#F2F2F2] text-[#141414] select-none"
    >
      {/* Exact Video Top Bar (shown on /tattoo-removal; omitted when embedded inside main page) */}
      {!embedded && (
        <header className="relative z-30 mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4 px-6 pt-5 pb-2 md:px-12">
          {/* Left: 4-point sparkle + Undo Studio */}
          <Link
            href="/"
            title="Back to Immortal Tattoos Studio"
            className="flex items-center gap-2 text-[15px] font-semibold tracking-tight text-[#111111]"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4 text-[#111111]" fill="currentColor" aria-hidden="true">
              <path d="M12 2L14.3 9.7L22 12L14.3 14.3L12 22L9.7 14.3L2 12L9.7 9.7L12 2Z" />
            </svg>
            <span>Undo Studio</span>
          </Link>

          {/* Center-Left Nav */}
          <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex">
            <Link
              href="/"
              className="text-[10.5px] font-medium tracking-[0.08em] text-[#222222] uppercase hover:text-black"
            >
              HOME
            </Link>
            <a
              href="#removal-services"
              className="text-[10.5px] font-medium tracking-[0.08em] text-[#222222] uppercase hover:text-black"
            >
              SERVICES
            </a>
            <a
              href="#removal-about"
              className="text-[10.5px] font-medium tracking-[0.08em] text-[#222222] uppercase hover:text-black"
            >
              ABOUT US
            </a>
            <a
              href="#removal-before-after"
              className="text-[10.5px] font-medium tracking-[0.08em] text-[#222222] uppercase hover:text-black"
            >
              GALLERY
            </a>
          </nav>

          {/* Center-Right Nav + START FRESH */}
          <div className="flex items-center gap-6">
            <nav aria-label="Details" className="hidden items-center gap-6 xl:flex">
              <a
                href="#removal-process"
                className="text-[10.5px] font-medium tracking-[0.08em] text-[#222222] uppercase hover:text-black"
              >
                OUR PROCESS
              </a>
              <a
                href="#removal-before-after"
                className="text-[10.5px] font-medium tracking-[0.08em] text-[#222222] uppercase hover:text-black"
              >
                BEFORE &amp; AFTER
              </a>
              <a
                href="#removal-pricing"
                className="text-[10.5px] font-medium tracking-[0.08em] text-[#222222] uppercase hover:text-black"
              >
                PRICING
              </a>
              <a
                href="#removal-stories"
                className="text-[10.5px] font-medium tracking-[0.08em] text-[#222222] uppercase hover:text-black"
              >
                REAL STORIES
              </a>
            </nav>

            <a
              href="#removal-start-fresh"
              className="rounded-[4px] bg-[#111111] px-5 py-2.5 text-[10.5px] font-semibold tracking-[0.12em] text-white uppercase transition-colors hover:bg-[#2a2a2a]"
            >
              START FRESH
            </a>
          </div>
        </header>
      )}

      {/* Giant Rough Brush-Stroke Graffiti Wordmark Behind Portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[48%] z-0 flex -translate-y-1/2 justify-center overflow-hidden lg:top-auto lg:bottom-[6%] lg:translate-y-0"
      >
        <svg viewBox="0 0 1600 320" className="w-[106vw] max-w-none opacity-[0.23]">
          <defs>
            <filter id="brush-rough" x="-5%" y="-10%" width="110%" height="120%">
              <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" result="n" />
              <feDisplacementMap in="SourceGraphic" in2="n" scale="9" />
            </filter>
          </defs>
          <text
            x="800"
            y="245"
            textAnchor="middle"
            filter="url(#brush-rough)"
            style={{ fontFamily: "var(--font-marker)" }}
            fontSize="240"
            letterSpacing="-4"
            fill="#A6A6A6"
          >
            MARKED OVER
          </text>
        </svg>
      </div>

      {/* Main Hero Canvas Container */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center py-6 md:px-12 px-6 lg:justify-end lg:py-0">
        {/* Desktop Floating Left & Right Copy Aligned Beside Huge Center Portrait */}
        <div className="relative flex w-full flex-1 flex-col items-center justify-center lg:block lg:min-h-[84vh]">
          {/* Left Typography: DROP THE INK, BE FREE */}
          <div className="z-20 mt-1 mb-4 text-center lg:absolute lg:top-[30%] lg:left-0 lg:mt-0 lg:mb-0 lg:max-w-[360px] lg:text-left">
            {eyebrowNote && (
              <p className="mb-3 text-[10px] font-semibold tracking-[0.22em] text-[#666666] uppercase">
                {eyebrowNote}
              </p>
            )}
            {embedded ? (
              <h2 className="text-[clamp(2.4rem,4.5vw,4.15rem)] leading-[0.98] font-normal tracking-[-0.025em] text-[#141414] uppercase">
                <span className="block">DROP THE</span>
                <span className="block whitespace-nowrap">
                  <span
                    style={{ fontFamily: "var(--font-marker)" }}
                    className="inline-block pr-1 text-[1.06em] font-normal tracking-normal text-[#111111] -rotate-2"
                  >
                    INK
                  </span>
                  , BE FREE
                </span>
              </h2>
            ) : (
              <h1 className="text-[clamp(2.4rem,4.5vw,4.15rem)] leading-[0.98] font-normal tracking-[-0.025em] text-[#141414] uppercase">
                <span className="block">DROP THE</span>
                <span className="block whitespace-nowrap">
                  <span
                    style={{ fontFamily: "var(--font-marker)" }}
                    className="inline-block pr-1 text-[1.06em] font-normal tracking-normal text-[#111111] -rotate-2"
                  >
                    INK
                  </span>
                  , BE FREE
                </span>
              </h1>
            )}
          </div>

          {/* Huge Bottom-Flush Interactive Portrait Canvas (ZERO pills or overlays on top!) */}
          <div
            ref={stageRef}
            className="relative z-10 mx-auto aspect-[4/3] w-full max-w-[440px] cursor-crosshair lg:absolute lg:bottom-0 lg:left-1/2 lg:h-[85vh] lg:w-[62vw] lg:max-w-[880px] lg:-translate-x-1/2 lg:aspect-auto"
          >
            <canvas
              ref={canvasRef}
              aria-label="Interactive tattoo removal portrait: sweep cursor across tattoos to reveal restored clean skin"
              className="h-full w-full"
            />
          </div>

          {/* Right Typography: YOUR SKIN, RESTORED + SEE RESULTS */}
          <div className="z-20 mt-4 mb-4 space-y-3.5 text-center lg:absolute lg:top-[34%] lg:right-0 lg:mt-0 lg:mb-0 lg:max-w-[320px] lg:space-y-4 lg:text-left">
            <h2 className="text-[19px] font-normal tracking-[0.02em] text-[#141414] uppercase md:text-[22px]">
              {REMOVAL_CONFIG.hero.subHeading}
            </h2>
            <p className="mx-auto max-w-[290px] text-[12.5px] leading-[1.45] text-[#525252] lg:mx-0">
              {REMOVAL_CONFIG.hero.subCopy}
            </p>
            <div className="pt-1">
              {ctaHref.startsWith("/") ? (
                <Link
                  href={ctaHref}
                  className="inline-flex items-center justify-center rounded-[3px] border border-[#C6C6C6] bg-[#EAEAEA]/60 px-5 py-2.5 text-[10px] font-semibold tracking-[0.14em] text-[#141414] uppercase transition-colors hover:border-[#111111] hover:bg-[#111111] hover:text-white"
                >
                  {ctaLabel}
                </Link>
              ) : (
                <a
                  href={ctaHref}
                  className="inline-flex items-center justify-center rounded-[3px] border border-[#C6C6C6] bg-[#EAEAEA]/60 px-5 py-2.5 text-[10px] font-semibold tracking-[0.14em] text-[#141414] uppercase transition-colors hover:border-[#111111] hover:bg-[#111111] hover:text-white"
                >
                  {ctaLabel}
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
