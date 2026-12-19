"use client";

import { useEffect, useState } from "react";
import { SITE_CONFIG } from "@/data/site";

export interface StudioLiveStatus {
  isOpen: boolean;
  badgeText: string;
  detailText: string;
}

function computeChandigarhStatus(): StudioLiveStatus {
  const now = new Date();
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: SITE_CONFIG.hours.timezone,
    hour: "numeric",
    minute: "numeric",
    hour12: false,
  }).formatToParts(now);

  const hourPart = Number(parts.find((p) => p.type === "hour")?.value ?? 12);
  const minutePart = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
  const totalMinutes = (hourPart === 24 ? 0 : hourPart) * 60 + minutePart;

  const openMinutes = SITE_CONFIG.hours.openHour * 60 + SITE_CONFIG.hours.openMinute;
  const closeMinutes = SITE_CONFIG.hours.closeHour * 60 + SITE_CONFIG.hours.closeMinute;

  const isOpen = totalMinutes >= openMinutes && totalMinutes < closeMinutes;
  const remaining = closeMinutes - totalMinutes;

  if (isOpen) {
    const detail =
      remaining <= 90
        ? `Closing soon (${remaining}m left)`
        : "Walk-ins & consults welcome today";
    return {
      isOpen: true,
      badgeText: `Open Now · ${SITE_CONFIG.hours.closesAtLabel}`,
      detailText: detail,
    };
  }

  return {
    isOpen: false,
    badgeText: `${SITE_CONFIG.hours.closesAtLabel} · ${SITE_CONFIG.hours.opensAtLabel}`,
    detailText: "Studio opens daily at 11:00 AM IST",
  };
}

export function useStudioStatus(): StudioLiveStatus {
  const [status, setStatus] = useState<StudioLiveStatus>({
    isOpen: true,
    badgeText: `Open Daily · ${SITE_CONFIG.hours.closesAtLabel}`,
    detailText: SITE_CONFIG.hours.display,
  });

  useEffect(() => {
    setStatus(computeChandigarhStatus());
    const timer = window.setInterval(() => {
      setStatus(computeChandigarhStatus());
    }, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  return status;
}
