"use client";

import React, { createContext, useCallback, useContext, useState } from "react";

interface BookingContextValue {
  preselectedArtist: string;
  preselectedStyle: string;
  quickBookOpen: boolean;
  setQuickBookOpen: (open: boolean) => void;
  selectBookingTarget: (opts: { artist?: string; style?: string; scroll?: boolean }) => void;
}

const BookingContext = createContext<BookingContextValue>({
  preselectedArtist: "Any Available Artist",
  preselectedStyle: "Fine Line",
  quickBookOpen: false,
  setQuickBookOpen: () => undefined,
  selectBookingTarget: () => undefined,
});

export function BookingSelectionProvider({ children }: { children: React.ReactNode }) {
  const [preselectedArtist, setPreselectedArtist] = useState("Any Available Artist");
  const [preselectedStyle, setPreselectedStyle] = useState("Realism");
  const [quickBookOpen, setQuickBookOpen] = useState(false);

  const selectBookingTarget = useCallback(
    ({ artist, style, scroll = true }: { artist?: string; style?: string; scroll?: boolean }) => {
      if (artist) setPreselectedArtist(artist);
      if (style) setPreselectedStyle(style);
      if (scroll) {
        const el = document.getElementById("booking");
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    },
    []
  );

  return (
    <BookingContext.Provider
      value={{
        preselectedArtist,
        preselectedStyle,
        quickBookOpen,
        setQuickBookOpen,
        selectBookingTarget,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBookingSelection() {
  return useContext(BookingContext);
}
