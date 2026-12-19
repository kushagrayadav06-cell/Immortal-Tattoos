"use client";

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { SITE_CONFIG } from "@/data/site";

interface SoundContextValue {
  enabled: boolean;
  toggleSound: () => void;
  playTick: (kind?: "hover" | "click" | "success") => void;
}

const SoundContext = createContext<SoundContextValue>({
  enabled: false,
  toggleSound: () => undefined,
  playTick: () => undefined,
});

export function SoundProvider({ children }: { children: React.ReactNode }) {
  const [enabled, setEnabled] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const ctxRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const audio = new Audio(SITE_CONFIG.media.ambientAudioSrc);
    audio.loop = true;
    audio.volume = 0.22;
    audio.preload = "none";
    audioRef.current = audio;

    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  const ensureAudioContext = useCallback(() => {
    if (typeof window === "undefined") return null;
    if (!ctxRef.current) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        ctxRef.current = new AudioCtx();
      }
    }
    if (ctxRef.current && ctxRef.current.state === "suspended") {
      ctxRef.current.resume().catch(() => undefined);
    }
    return ctxRef.current;
  }, []);

  const playTick = useCallback(
    (kind: "hover" | "click" | "success" = "click") => {
      if (!enabled) return;
      const ctx = ensureAudioContext();
      if (!ctx) return;

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      if (kind === "hover") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(340, now + 0.035);
        gain.gain.setValueAtTime(0.018, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);
      } else if (kind === "success") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(392, now);
        osc.frequency.exponentialRampToValueAtTime(587.33, now + 0.14);
        gain.gain.setValueAtTime(0.04, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);
      } else {
        osc.type = "sine";
        osc.frequency.setValueAtTime(280, now);
        osc.frequency.exponentialRampToValueAtTime(160, now + 0.045);
        gain.gain.setValueAtTime(0.03, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
      }

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + (kind === "success" ? 0.3 : 0.06));
    },
    [enabled, ensureAudioContext]
  );

  const toggleSound = useCallback(() => {
    setEnabled((prev) => {
      const next = !prev;
      const audio = audioRef.current;
      if (next) {
        ensureAudioContext();
        audio?.play().catch(() => undefined);
      } else {
        audio?.pause();
      }
      return next;
    });
  }, [ensureAudioContext]);

  return (
    <SoundContext.Provider value={{ enabled, toggleSound, playTick }}>
      {children}
    </SoundContext.Provider>
  );
}

export function useSoundFX() {
  return useContext(SoundContext);
}
