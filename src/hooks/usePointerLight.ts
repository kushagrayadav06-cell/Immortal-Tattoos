"use client";

import { useEffect, useState, useCallback } from "react";

interface DeviceOrientationPermissionCapable {
  requestPermission?: () => Promise<"granted" | "denied">;
}

/**
 * Updates CSS variables `--global-light-x`, `--global-light-y`, and `--global-light-angle`
 * smoothly using requestAnimationFrame so specular glass highlights respond to cursor & mobile tilt.
 */
export function usePointerLight(enabled: boolean) {
  const [motionEnabled, setMotionEnabled] = useState(false);

  useEffect(() => {
    if (!enabled || typeof window === "undefined") return;

    let rafId = 0;
    let targetX = 32;
    let targetY = 24;
    let currentX = 32;
    let currentY = 24;

    const tick = () => {
      currentX += (targetX - currentX) * 0.14;
      currentY += (targetY - currentY) * 0.14;

      const dx = currentX - 50;
      const dy = currentY - 50;
      const angle = (Math.atan2(dy, dx) * 180) / Math.PI + 135;

      const root = document.documentElement;
      root.style.setProperty("--global-light-x", `${currentX.toFixed(2)}%`);
      root.style.setProperty("--global-light-y", `${currentY.toFixed(2)}%`);
      root.style.setProperty("--global-light-angle", `${angle.toFixed(1)}deg`);

      if (Math.abs(targetX - currentX) > 0.05 || Math.abs(targetY - currentY) > 0.05) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const scheduleTick = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      targetX = Math.max(5, Math.min(95, (e.clientX / window.innerWidth) * 100));
      targetY = Math.max(5, Math.min(95, (e.clientY / window.innerHeight) * 100));
      scheduleTick();
    };

    const onDeviceOrientation = (e: DeviceOrientationEvent) => {
      if (e.gamma == null || e.beta == null) return;
      targetX = Math.max(10, Math.min(90, 50 + e.gamma * 1.1));
      targetY = Math.max(10, Math.min(90, 50 + (e.beta - 35) * 0.9));
      scheduleTick();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    if (motionEnabled) {
      window.addEventListener("deviceorientation", onDeviceOrientation, { passive: true });
    }

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("deviceorientation", onDeviceOrientation);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [enabled, motionEnabled]);

  const requestDeviceTilt = useCallback(async () => {
    if (typeof window === "undefined") return false;
    const ctor = window.DeviceOrientationEvent as unknown as DeviceOrientationPermissionCapable | undefined;
    if (ctor && typeof ctor.requestPermission === "function") {
      try {
        const res = await ctor.requestPermission();
        const granted = res === "granted";
        setMotionEnabled(granted);
        return granted;
      } catch {
        return false;
      }
    }
    setMotionEnabled(true);
    return true;
  }, []);

  return { motionEnabled, requestDeviceTilt };
}
