"use client";

import React, { useEffect, useRef, useState } from "react";
import { useGlassContext } from "@/components/glass/GlassContext";

type CursorLabel = "" | "VIEW" | "DRAG" | "EXPLORE";

/**
 * Custom Ink-Dot Cursor:
 * - Small solid bone/gold ink dot with trailing outer ring
 * - Expands & displays "VIEW" / "DRAG" on annotated gallery & carousel surfaces
 * - Automatically disabled on touch devices and prefers-reduced-motion
 */
export function InkCursor() {
  const { isTouchDevice, prefersReducedMotion, capability } = useGlassContext();
  const [label, setLabel] = useState<CursorLabel>("");
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);

  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);

  const disabled = isTouchDevice || prefersReducedMotion || capability === "static";

  useEffect(() => {
    if (disabled || typeof window === "undefined") {
      document.documentElement.classList.remove("has-ink-cursor");
      return;
    }

    document.documentElement.classList.add("has-ink-cursor");

    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const animate = () => {
      ringX += (targetX - ringX) * 0.18;
      ringY += (targetY - ringY) * 0.18;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }
      rafId = window.requestAnimationFrame(animate);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      targetX = e.clientX;
      targetY = e.clientY;
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const tagged = target?.closest<HTMLElement>("[data-cursor]");
      const cursorTag = tagged?.getAttribute("data-cursor");
      if (cursorTag === "view") {
        setLabel("VIEW");
        setHovered(true);
      } else if (cursorTag === "drag") {
        setLabel("DRAG");
        setHovered(true);
      } else if (target?.closest("a, button, [role='button'], input, textarea, select")) {
        setLabel("");
        setHovered(true);
      } else {
        setLabel("");
        setHovered(false);
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    rafId = window.requestAnimationFrame(animate);

    return () => {
      document.documentElement.classList.remove("has-ink-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, [disabled]);

  if (disabled) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[120] transition-opacity duration-200 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* Inner ink dot */}
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 rounded-full bg-[#B8232E] transition-[width,height,opacity] duration-200 ${
          label ? "h-0 w-0 opacity-0" : hovered ? "h-1.5 w-1.5" : "h-2 w-2"
        }`}
      />
      {/* Trailing glass ring */}
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 flex items-center justify-center rounded-full border transition-[width,height,background-color,border-color] duration-200 ${
          label
            ? "h-16 w-16 border-[#B37E24]/80 bg-white/85 shadow-lg backdrop-blur-md"
            : hovered
              ? "h-11 w-11 border-[#B37E24]/85 bg-[#B37E24]/15"
              : "h-7 w-7 border-[#141414]/35 bg-transparent"
        }`}
      >
        {label && (
          <span className="text-[10px] font-semibold tracking-[0.2em] text-[#141414]">
            {label}
          </span>
        )}
      </div>
    </div>
  );
}
