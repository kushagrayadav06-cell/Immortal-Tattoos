"use client";

import React from "react";
import { Clock, HeartHandshake, MapPin, MessageCircle, Phone, Star } from "lucide-react";
import { SITE_CONFIG, buildWhatsAppLink } from "@/data/site";
import { BookingForm } from "@/components/ui/BookingForm";
import { LiquidGlass } from "@/components/glass/LiquidGlass";
import { StudioLogoSeal } from "@/components/ui/StudioCrest";
import { useStudioStatus } from "@/hooks/useStudioStatus";
import { cn } from "@/lib/utils";

export function BookingSection() {
  const studioStatus = useStudioStatus();

  const whatsappDirect = buildWhatsAppLink(
    "Hello Immortal Tattoos! I'd love to discuss a tattoo idea and available slots at Sector 27D."
  );

  return (
    <section
      id="booking"
      data-glass-tint="crimson-ink"
      className="relative px-4 py-24 md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 max-w-2xl">
          <span className="text-xs font-semibold tracking-[0.26em] text-[#B8232E] uppercase">
            08 · Reserve Your Session
          </span>
          <h2 className="mt-2 font-display text-4xl text-[#141414] md:text-6xl">
            Bring Your Story to Skin
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#4E4C47] md:text-base">
            <strong className="text-[#9E1C26]">{SITE_CONFIG.bookingPolicy}.</strong> Share your
            concept in three quick steps, then open WhatsApp or drop by Sector 27D to finalize your
            stencil.
          </p>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-12">
          {/* Left: Multi-step Liquid Glass Booking Form */}
          <div className="lg:col-span-7">
            <BookingForm instanceId="section" />
          </div>

          {/* Right: Floating Liquid Glass Studio Concierge Card (Noir Luxury Contrast) */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <LiquidGlass tone="noir" tier="panel" scrim radius="panel" className="space-y-6 p-6 md:p-8">
              {/* Live Hours Status & Official Studio Seal */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/12 pb-5">
                <div className="flex items-center gap-3">
                  <StudioLogoSeal size={42} ring />
                  <span
                    className={cn(
                      "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold",
                      studioStatus.isOpen
                        ? "border-emerald-400/45 bg-emerald-500/18 text-emerald-300"
                        : "border-[#DFB664]/50 bg-[#DFB664]/15 text-[#DFB664]"
                    )}
                  >
                    <span
                      className={cn(
                        "h-2 w-2 rounded-full",
                        studioStatus.isOpen ? "animate-pulse bg-emerald-400" : "bg-[#DFB664]"
                      )}
                    />
                    {studioStatus.badgeText}
                  </span>
                </div>

                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#DFB664]">
                  <Star className="h-3.5 w-3.5 fill-[#DFB664] text-[#DFB664]" />
                  {SITE_CONFIG.reviews.rating} ({SITE_CONFIG.reviews.count})
                </span>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#FF7A85]" />
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.18em] text-[#F5EFE6]/55 uppercase">
                      Studio Phone
                    </p>
                    <a
                      href={SITE_CONFIG.contact.phoneHref}
                      className="mt-0.5 block font-display text-2xl text-[#F5EFE6] transition-colors hover:text-[#DFB664]"
                    >
                      {SITE_CONFIG.contact.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#DFB664]" />
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.18em] text-[#F5EFE6]/55 uppercase">
                      Address &amp; Plus Code
                    </p>
                    <p className="mt-0.5 text-sm leading-relaxed text-[#F5EFE6]/88">
                      {SITE_CONFIG.address.line1}
                      <br />
                      {SITE_CONFIG.address.line2}
                    </p>
                    <p className="mt-1 text-xs font-medium text-[#DFB664]">{SITE_CONFIG.address.plusCode}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#9B94FF]" />
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.18em] text-[#F5EFE6]/55 uppercase">
                      Studio Hours
                    </p>
                    <p className="mt-0.5 text-sm text-[#F5EFE6]/88">{SITE_CONFIG.hours.display}</p>
                    <p className="mt-0.5 text-xs text-[#F5EFE6]/60">{studioStatus.detailText}</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row lg:flex-col xl:flex-row">
                <a
                  href={whatsappDirect}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#DFB664]/70 bg-gradient-to-r from-[#DFB664] to-[#B37E24] px-5 py-3 text-xs font-semibold tracking-[0.14em] text-[#111113] uppercase shadow-sm transition-all hover:brightness-110"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Desk
                </a>

                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-3 text-xs font-semibold tracking-[0.14em] text-[#F5EFE6] uppercase transition-colors hover:border-[#DFB664] hover:bg-white/16"
                >
                  <Phone className="h-4 w-4 text-[#DFB664]" />
                  Tap to Call
                </a>
              </div>

              <div className="flex items-center gap-3 rounded-[18px] border border-white/12 bg-white/6 px-4 py-3 text-xs text-[#F5EFE6]/80">
                <HeartHandshake className="h-4 w-4 shrink-0 text-[#FF7A85]" />
                <span>
                  {SITE_CONFIG.inclusivity.badgeTitle} · Walk-in consultations &amp; nervous
                  first-timers always welcome.
                </span>
              </div>
            </LiquidGlass>
          </div>
        </div>
      </div>
    </section>
  );
}
