"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Volume2, VolumeX, X, Phone, Sparkles } from "lucide-react";
import { SITE_CONFIG, buildWhatsAppLink } from "@/data/site";
import { GLASS_SPRING } from "@/data/glass";
import { LiquidGlass } from "@/components/glass/LiquidGlass";
import { LiquidButton } from "@/components/glass/LiquidButton";
import { StudioLogoSeal } from "@/components/ui/StudioCrest";
import { useGlassContext } from "@/components/glass/GlassContext";
import { useSoundFX } from "@/hooks/useSoundFX";
import { cn } from "@/lib/utils";

interface SplatterDot {
  id: number;
  dx: number;
  dy: number;
  size: number;
  gold: boolean;
}

export function Navbar() {
  const pathname = usePathname();
  const { capability, prefersReducedMotion } = useGlassContext();
  const { enabled: soundEnabled, toggleSound, playTick } = useSoundFX();

  const [menuOpen, setMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [compact, setCompact] = useState(false);
  const [activeHash, setActiveHash] = useState("#philosophy");
  const [splatters, setSplatters] = useState<SplatterDot[]>([]);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setCompact(y > 90);
      if (y > 260 && y > lastY + 8 && !menuOpen) {
        setHidden(true);
      } else if (y < lastY - 6 || y <= 140) {
        setHidden(false);
      }
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [menuOpen]);

  useEffect(() => {
    if (pathname !== "/") return;
    const ids = SITE_CONFIG.navLinks.map((l) => l.href.replace("#", ""));
    let rafId = 0;

    const updateActive = () => {
      rafId = 0;
      const anchor = window.innerHeight * 0.42;
      let matched = `#${ids[0]}`;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= anchor) {
          matched = `#${id}`;
        }
      }
      setActiveHash(matched);
    };

    const onScrollSpy = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateActive);
    };

    updateActive();
    window.addEventListener("scroll", onScrollSpy, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScrollSpy);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [pathname]);

  const triggerInkSplatter = () => {
    playTick("click");
    if (prefersReducedMotion) return;
    const dots: SplatterDot[] = Array.from({ length: 14 }, (_, i) => {
      const angle = (i / 14) * Math.PI * 2 + Math.random() * 0.4;
      const dist = 26 + Math.random() * 44;
      return {
        id: Date.now() + i,
        dx: Math.cos(angle) * dist,
        dy: Math.sin(angle) * dist,
        size: 3 + Math.random() * 6,
        gold: i % 3 !== 0,
      };
    });
    setSplatters(dots);
    window.setTimeout(() => setSplatters([]), 650);
  };

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: hidden ? -110 : 0, opacity: hidden ? 0 : 1 }}
        transition={GLASS_SPRING}
        className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-4 md:top-6"
      >
        <div className="pointer-events-auto relative">
          <LiquidGlass
            layoutId="nav-shell"
            tone="noir"
            tier="control"
            radius="pill"
            className={cn(
              "transition-all duration-300",
              compact ? "px-3 py-1.5 md:px-4" : "px-4 py-2 md:px-6 md:py-2.5"
            )}
          >
            <nav aria-label="Primary navigation" className="flex items-center gap-3 md:gap-5">
              {/* Studio Mark + Easter Egg Splatter */}
              <div className="relative flex items-center">
                <Link
                  href="/"
                  onClick={triggerInkSplatter}
                  className="group flex items-center gap-2.5 rounded-full pr-2 text-left"
                  aria-label="Immortal Tattoos home"
                >
                  <StudioLogoSeal
                    size={36}
                    priority
                    className="transition-transform duration-300 group-hover:scale-105 group-hover:rotate-6"
                  />
                  <span className="font-display text-lg font-semibold tracking-[0.16em] text-[#F5EFE6] uppercase">
                    Immortal
                  </span>
                </Link>

                {/* Easter egg ink splatter particles */}
                <AnimatePresence>
                  {splatters.map((dot) => (
                    <motion.span
                      key={dot.id}
                      initial={{ x: 16, y: 16, scale: 0.4, opacity: 1 }}
                      animate={{ x: 16 + dot.dx, y: 16 + dot.dy, scale: 1.1, opacity: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.55, ease: "easeOut" }}
                      style={{
                        width: dot.size,
                        height: dot.size,
                        backgroundColor: dot.gold ? "#B37E24" : "#B8232E",
                      }}
                      className="pointer-events-none absolute top-0 left-0 rounded-full"
                    />
                  ))}
                </AnimatePresence>
              </div>

              {/* Desktop links with optional gooey active indicator */}
              <div
                className={cn(
                  "hidden items-center gap-1 lg:flex",
                  capability === "full" && "liquid-goo-stage"
                )}
              >
                {SITE_CONFIG.navLinks.map((link) => {
                  const href = pathname === "/" ? link.href : `/${link.href}`;
                  const active = pathname === "/" && activeHash === link.href;
                  return (
                    <a
                      key={link.href}
                      href={href}
                      onClick={() => playTick("click")}
                      className={cn(
                        "relative rounded-full px-3.5 py-1.5 text-xs font-medium tracking-[0.14em] uppercase transition-colors",
                        active ? "text-[#111113] font-semibold" : "text-[#F4EFE6]/90 hover:text-white"
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId="nav-active-goo"
                          transition={GLASS_SPRING}
                          className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-[#F0D390] via-[#DFB664] to-[#C8963E] shadow-[0_2px_12px_rgba(223,182,100,0.35)]"
                        />
                      )}
                      {link.label}
                    </a>
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <Link
                  href="/tattoo-removal"
                  className={cn(
                    "hidden rounded-full border px-3 py-1.5 text-[10px] font-semibold tracking-[0.18em] uppercase transition-colors sm:inline-flex",
                    pathname === "/tattoo-removal"
                      ? "border-[#E25560] bg-[#B8232E] text-white"
                      : "border-[#E25560]/45 bg-[#B8232E]/25 text-[#FFD9DC] hover:border-[#E25560] hover:bg-[#B8232E]/40"
                  )}
                >
                  Removal
                </Link>
                <Link
                  href="/styleguide"
                  className={cn(
                    "hidden rounded-full border px-3 py-1.5 text-[10px] font-semibold tracking-[0.18em] uppercase transition-colors sm:inline-flex",
                    pathname === "/styleguide"
                      ? "border-[#9B94FF] bg-[#4A3CC9] text-white"
                      : "border-[#9B94FF]/60 bg-[#4A3CC9]/38 text-[#F2F0FF] hover:border-[#9B94FF] hover:bg-[#4A3CC9]/55"
                  )}
                >
                  Glass UI
                </Link>

                {/* Ambient Sound Toggle */}
                <button
                  type="button"
                  onClick={toggleSound}
                  aria-label={soundEnabled ? "Mute ambient studio sound" : "Enable ambient studio sound"}
                  title={soundEnabled ? "Sound ON" : "Sound OFF"}
                  className={cn(
                    "flex h-9 w-9 items-center justify-center rounded-full border transition-colors",
                    soundEnabled
                      ? "border-[#DFB664] bg-[#DFB664]/20 text-[#DFB664]"
                      : "border-white/15 bg-white/8 text-[#F4EFE6]/75 hover:border-[#DFB664]/60 hover:text-white"
                  )}
                >
                  {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
                </button>

                {/* Mobile & Fullscreen Menu Morph Trigger */}
                <button
                  type="button"
                  onClick={() => {
                    playTick("click");
                    setMenuOpen(true);
                  }}
                  aria-label="Open studio navigation menu"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/18 bg-white/10 text-[#F4EFE6] transition-colors hover:border-[#DFB664] lg:hidden"
                >
                  <Menu className="h-4 w-4" />
                </button>

                <a
                  href={pathname === "/" ? "#booking" : "/#booking"}
                  onClick={() => playTick("click")}
                  className="hidden rounded-full border border-[#DFB664]/70 bg-gradient-to-r from-[#DFB664] via-[#C8963E] to-[#B37E24] px-4 py-1.5 text-xs font-semibold tracking-[0.14em] text-[#111113] uppercase shadow-[0_6px_18px_rgba(200,150,62,0.35)] transition-all hover:brightness-110 lg:inline-flex"
                >
                  Book Session
                </a>
              </div>
            </nav>
          </LiquidGlass>
        </div>
      </motion.header>

      {/* Morphed Fullscreen Glass Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-[#141414]/35 p-4 backdrop-blur-xl"
          >
            <LiquidGlass
              layoutId="nav-shell"
              tier="panel"
              scrim
              className="flex max-h-[90vh] w-full max-w-lg flex-col justify-between bg-[#F7F5F1]/92 p-7"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-2xl tracking-[0.2em] text-[#141414] uppercase">
                  Immortal Tattoos
                </span>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-black/15 bg-white/75 text-[#141414]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="my-8 flex flex-col gap-3">
                {SITE_CONFIG.navLinks.map((link, idx) => (
                  <motion.a
                    key={link.href}
                    href={pathname === "/" ? link.href : `/${link.href}`}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ ...GLASS_SPRING, delay: idx * 0.04 }}
                    onClick={() => {
                      playTick("click");
                      setMenuOpen(false);
                    }}
                    className="group flex items-baseline justify-between border-b border-black/10 py-2.5"
                  >
                    <span className="font-display text-3xl text-[#141414] transition-colors group-hover:text-[#B8232E]">
                      {link.label}
                    </span>
                    <span className="text-xs font-semibold tracking-[0.2em] text-[#B37E24]">
                      0{idx + 1}
                    </span>
                  </motion.a>
                ))}
                <Link
                  href="/tattoo-removal"
                  onClick={() => setMenuOpen(false)}
                  className="mt-2 flex items-center justify-between rounded-2xl border border-[#B8232E]/25 bg-[#B8232E]/10 px-4 py-3 text-xs font-medium tracking-[0.16em] text-[#141414] uppercase"
                >
                  <span className="flex items-center gap-2">
                    <Sparkles className="h-3.5 w-3.5 text-[#B8232E]" />
                    Tattoo Removal Landing Page Concept
                  </span>
                  <span className="text-[#9E1C26]">/tattoo-removal</span>
                </Link>
                <Link
                  href="/styleguide"
                  onClick={() => setMenuOpen(false)}
                  className="mt-2 flex items-center justify-between rounded-2xl border border-[#4A3CC9]/20 bg-[#4A3CC9]/8 px-4 py-3 text-xs font-medium tracking-[0.16em] text-[#141414] uppercase"
                >
                  <span className="flex items-center gap-2">
                    <Sparkles className="h-3.5 w-3.5 text-[#4A3CC9]" />
                    Liquid Glass Styleguide
                  </span>
                  <span className="text-[#4A3CC9]">/styleguide</span>
                </Link>
              </div>

              <div className="flex flex-col gap-3 border-t border-black/10 pt-5">
                <p className="text-xs text-[#4E4C47]">
                  {SITE_CONFIG.address.full} · {SITE_CONFIG.hours.shortDisplay}
                </p>
                <div className="flex flex-wrap gap-2.5">
                  <LiquidButton
                    href={SITE_CONFIG.contact.phoneHref}
                    variant="glass"
                    size="sm"
                    magnetic={false}
                  >
                    <Phone className="h-3.5 w-3.5" />
                    {SITE_CONFIG.contact.phoneDisplay}
                  </LiquidButton>
                  <LiquidButton
                    href={buildWhatsAppLink("Hi Immortal Tattoos! I'd love to book a tattoo consultation.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="gold"
                    size="sm"
                    magnetic={false}
                  >
                    WhatsApp Studio
                  </LiquidButton>
                </div>
              </div>
            </LiquidGlass>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
