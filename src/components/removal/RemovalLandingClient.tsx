"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Loader2,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { REMOVAL_CONFIG } from "@/data/removal";
import { SITE_CONFIG, buildWhatsAppLink } from "@/data/site";
import { InkEraserHero } from "@/components/removal/InkEraserHero";
import { useStudioStatus } from "@/hooks/useStudioStatus";
import { cn } from "@/lib/utils";

export function RemovalLandingClient() {
  const studioStatus = useStudioStatus();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [goal, setGoal] = useState<"Full Removal" | "Cover-up Lightening" | "Selective Edit">(
    "Cover-up Lightening"
  );
  const [area, setArea] = useState("");
  const [date, setDate] = useState(() => new Date().toISOString().split("T")[0]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<{ id: string; whatsappUrl: string } | null>(null);

  const handleConsultSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (name.trim().length < 2) {
      setError("Please enter your name.");
      return;
    }
    if (!/^[\d\s+\-()]{8,18}$/.test(phone.trim())) {
      setError("Please enter a valid phone or WhatsApp number.");
      return;
    }
    if (area.trim().length < 3) {
      setError("Tell us the tattoo placement / area you'd like to treat.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          tattooIdea: `Tattoo Removal Inquiry (${goal}): ${area.trim()}`,
          placement: area.trim(),
          size: "Medium (4–7 in)",
          style: "Tattoo Removal",
          preferredArtist: "Any Available Artist",
          preferredDate: date,
          isFirstTattoo: false,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Unable to submit right now.");
        return;
      }
      setSuccess({ id: data.id, whatsappUrl: data.whatsappUrl });
    } catch {
      setError("Network error. You can message us directly on WhatsApp below.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F2F2F2] text-[#141414] selection:bg-[#111111] selection:text-white">
      <main id="main-content">
        {/* 1. Exact 100vh Video Hero + Integrated Light Header */}
        <InkEraserHero />

        {/* 2. SERVICES */}
        <section
          id="removal-services"
          className="border-t border-black/10 bg-[#F2F2F2] px-6 py-24 md:px-12"
        >
          <div className="mx-auto max-w-6xl">
            <div className="mb-12 flex flex-col justify-between gap-4 border-b border-black/10 pb-6 md:flex-row md:items-end">
              <div>
                <span className="text-[11px] font-semibold tracking-[0.22em] text-[#8B6B2E] uppercase">
                  01 · Services
                </span>
                <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#141414] uppercase md:text-5xl">
                  Precision Clearance &amp; Cover-Up Prep
                </h2>
              </div>
              <p className="max-w-md text-sm text-[#525252]">
                Whether erasing past ink completely or lightening dark pigment before a new custom
                piece, every pass prioritizes skin health.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {REMOVAL_CONFIG.services.map((srv) => (
                <div
                  key={srv.id}
                  className="flex flex-col justify-between rounded-2xl border border-black/10 bg-white p-7 shadow-xs transition-shadow hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs font-semibold tracking-[0.18em] text-[#141414]/45 uppercase">
                      <span>{srv.number}</span>
                      <span>{srv.sessionsEstimate}</span>
                    </div>
                    <h3 className="mt-5 text-2xl font-semibold text-[#141414]">{srv.title}</h3>
                    <p className="mt-1 text-xs font-medium text-[#8B6B2E] uppercase">
                      {srv.subtitle}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-[#525252]">
                      {srv.description}
                    </p>
                  </div>

                  <a
                    href="#removal-start-fresh"
                    className="mt-7 inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] text-[#141414] uppercase underline underline-offset-4"
                  >
                    Book Assessment <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. ABOUT US */}
        <section
          id="removal-about"
          className="border-y border-black/10 bg-white px-6 py-24 md:px-12"
        >
          <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-7">
              <span className="text-[11px] font-semibold tracking-[0.22em] text-[#8B6B2E] uppercase">
                02 · About Us
              </span>
              <h2 className="text-3xl font-semibold tracking-tight text-[#141414] uppercase md:text-5xl">
                Ink Artists Who Understand Ink Physics.
              </h2>
              <p className="text-sm leading-relaxed text-[#525252] md:text-base">
                Backed by Chandigarh&apos;s trusted team at{" "}
                <strong className="text-[#141414]">{SITE_CONFIG.name}</strong> (
                {SITE_CONFIG.address.line1}), our laser studio pairs deep knowledge of how pigment
                sits in dermis layers with calm, unhurried care.
              </p>
              <p className="text-sm leading-relaxed text-[#525252]">
                No harsh sales pitches, honest session estimates, and seamless handoff if your goal
                is lightening an old mark for a fresh fine-line or realism piece.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5">
              <div className="rounded-2xl border border-black/10 bg-[#F2F2F2] p-6">
                <p className="text-3xl font-semibold text-[#141414]">4.8 ★</p>
                <p className="mt-1 text-xs text-[#525252]">
                  Rated across {SITE_CONFIG.reviews.count} Chandigarh studio reviews
                </p>
              </div>
              <div className="rounded-2xl border border-black/10 bg-[#F2F2F2] p-6">
                <p className="text-3xl font-semibold text-[#141414]">Safe</p>
                <p className="mt-1 text-xs text-[#525252]">
                  {SITE_CONFIG.inclusivity.badgeTitle} · Hygienic private station
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 4. OUR PROCESS */}
        <section id="removal-process" className="mx-auto max-w-6xl px-6 py-24 md:px-12">
          <div className="mb-12">
            <span className="text-[11px] font-semibold tracking-[0.22em] text-[#8B6B2E] uppercase">
              03 · Our Process
            </span>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#141414] uppercase md:text-5xl">
              Four Calm Clinical Steps
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {REMOVAL_CONFIG.process.map((item) => (
              <div key={item.step} className="rounded-2xl border border-black/10 bg-white p-6">
                <span className="text-xs font-bold tracking-[0.2em] text-[#8B6B2E]">
                  STEP {item.step}
                </span>
                <h3 className="mt-3 text-lg font-semibold text-[#141414]">{item.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#525252]">{item.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 5. GALLERY */}
        <section
          id="removal-before-after"
          className="border-y border-black/10 bg-white px-6 py-24 md:px-12"
        >
          <div className="mx-auto max-w-6xl space-y-12">
            <div className="text-center">
              <span className="text-[11px] font-semibold tracking-[0.22em] text-[#8B6B2E] uppercase">
                04 · Gallery
              </span>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#141414] uppercase md:text-5xl">
                Laser Clearance Results
              </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {REMOVAL_CONFIG.beforeAfter.map((item) => (
                <div
                  key={item.id}
                  className="overflow-hidden rounded-2xl border border-black/10 bg-[#F2F2F2]"
                >
                  <div className="relative aspect-[4/3] w-full">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      loading="lazy"
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <div className="flex items-center justify-between text-[10px] font-semibold tracking-[0.16em] text-[#8B6B2E] uppercase">
                      <span>{item.sessions}</span>
                      <span>{item.outcome}</span>
                    </div>
                    <h3 className="mt-2 text-lg font-semibold text-[#141414]">{item.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#525252]">{item.summary}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. PRICING */}
        <section id="removal-pricing" className="mx-auto max-w-6xl px-6 py-24 md:px-12">
          <div className="mb-12 text-center">
            <span className="text-[11px] font-semibold tracking-[0.22em] text-[#8B6B2E] uppercase">
              05 · Transparent Pricing
            </span>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#141414] uppercase md:text-5xl">
              Per-Session &amp; Fade Packs
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {REMOVAL_CONFIG.pricing.map((tier) => (
              <div
                key={tier.id}
                className={cn(
                  "flex flex-col justify-between rounded-2xl border p-7",
                  tier.highlighted
                    ? "border-[#111111] bg-[#111111] text-white shadow-lg"
                    : "border-black/10 bg-white text-[#141414]"
                )}
              >
                <div>
                  <span
                    className={cn(
                      "text-[10px] font-semibold tracking-[0.2em] uppercase",
                      tier.highlighted ? "text-[#C8A25E]" : "text-[#8B6B2E]"
                    )}
                  >
                    {tier.sizeRange}
                  </span>
                  <h3 className="mt-2 text-2xl font-semibold">{tier.tier}</h3>
                  <p className="mt-4 text-4xl font-semibold">
                    {tier.perSession}
                    <span className="text-xs font-normal opacity-65"> / session</span>
                  </p>
                  <p className="mt-1.5 text-xs opacity-75">{tier.packageNote}</p>

                  <ul className="mt-6 space-y-2.5 border-t border-current/15 pt-5 text-xs">
                    {tier.features.map((f) => (
                      <li key={f} className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 shrink-0 text-[#C8A25E]" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#removal-start-fresh"
                  className={cn(
                    "mt-8 inline-flex items-center justify-center rounded-sm px-4 py-3 text-xs font-semibold tracking-[0.16em] uppercase transition-colors",
                    tier.highlighted
                      ? "bg-white text-[#111111] hover:bg-[#EAEAEA]"
                      : "bg-[#111111] text-white hover:bg-[#2a2a2a]"
                  )}
                >
                  Reserve Consult
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* 7. REAL STORIES */}
        <section
          id="removal-stories"
          className="border-y border-black/10 bg-white px-6 py-24 md:px-12"
        >
          <div className="mx-auto max-w-6xl">
            <div className="mb-10">
              <span className="text-[11px] font-semibold tracking-[0.22em] text-[#8B6B2E] uppercase">
                06 · Real Stories
              </span>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#141414] uppercase md:text-5xl">
                Fresh Canvases Across Chandigarh
              </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {REMOVAL_CONFIG.stories.map((st) => (
                <div key={st.id} className="rounded-2xl border border-black/10 bg-[#F2F2F2] p-7">
                  <span className="text-[10px] font-semibold tracking-[0.18em] text-[#8B6B2E] uppercase">
                    {st.tag}
                  </span>
                  <p className="mt-4 text-sm leading-relaxed text-[#141414]/85">
                    &ldquo;{st.quote}&rdquo;
                  </p>
                  <p className="mt-5 text-xs font-medium text-[#525252]">{st.context}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 8. START FRESH */}
        <section id="removal-start-fresh" className="mx-auto max-w-6xl px-6 py-24 md:px-12">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <span className="text-[11px] font-semibold tracking-[0.22em] text-[#8B6B2E] uppercase">
                07 · Start Fresh
              </span>
              <h2 className="text-3xl font-semibold tracking-tight text-[#141414] uppercase md:text-5xl">
                Book Your Removal Consult
              </h2>
              <p className="text-sm leading-relaxed text-[#525252]">
                Drop by {SITE_CONFIG.address.full} or send a photo via WhatsApp to get an honest
                session plan and pricing quote.
              </p>

              <div className="space-y-3 rounded-2xl border border-black/10 bg-white p-6 text-xs">
                <p className="font-semibold text-[#141414]">{studioStatus.badgeText}</p>
                <p className="flex items-center gap-2 text-[#525252]">
                  <MapPin className="h-4 w-4 text-[#8B6B2E]" />
                  {SITE_CONFIG.address.full}
                </p>
                <p className="flex items-center gap-2 text-[#525252]">
                  <Phone className="h-4 w-4 text-[#8B6B2E]" />
                  <a href={SITE_CONFIG.contact.phoneHref} className="underline">
                    {SITE_CONFIG.contact.phoneDisplay}
                  </a>
                </p>
                <div className="pt-2">
                  <a
                    href={buildWhatsAppLink(
                      "Hi Immortal Tattoos! I'd like a tattoo removal / cover-up fading consultation."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-sm bg-[#111111] px-4 py-2.5 text-[11px] font-semibold tracking-[0.14em] text-white uppercase"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    WhatsApp Desk
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-black/10 bg-white p-7 shadow-xs md:p-9">
                {success ? (
                  <div className="py-8 text-center">
                    <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
                    <h3 className="mt-4 text-2xl font-semibold text-[#141414]">
                      Request Received · {success.id}
                    </h3>
                    <p className="mt-2 text-sm text-[#525252]">
                      Open WhatsApp below to send your tattoo removal note directly to our desk.
                    </p>
                    <div className="mt-6 flex flex-wrap justify-center gap-3">
                      <a
                        href={success.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-sm bg-[#111111] px-5 py-3 text-xs font-semibold tracking-[0.14em] text-white uppercase"
                      >
                        <MessageCircle className="h-4 w-4" />
                        Send on WhatsApp
                      </a>
                      <button
                        type="button"
                        onClick={() => setSuccess(null)}
                        className="rounded-sm border border-black/20 px-4 py-3 text-xs uppercase"
                      >
                        New Request
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleConsultSubmit} className="space-y-5">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="rem-name"
                          className="mb-1.5 block text-[11px] font-semibold tracking-[0.14em] text-[#525252] uppercase"
                        >
                          Your Name *
                        </label>
                        <input
                          id="rem-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g., Kabir Mehta"
                          className="w-full rounded-sm border border-black/20 bg-[#F9F9F9] px-3.5 py-2.5 text-sm focus:border-[#111111] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="rem-phone"
                          className="mb-1.5 block text-[11px] font-semibold tracking-[0.14em] text-[#525252] uppercase"
                        >
                          Phone / WhatsApp *
                        </label>
                        <input
                          id="rem-phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="097800 83856"
                          className="w-full rounded-sm border border-black/20 bg-[#F9F9F9] px-3.5 py-2.5 text-sm focus:border-[#111111] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <span className="mb-1.5 block text-[11px] font-semibold tracking-[0.14em] text-[#525252] uppercase">
                        Goal
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {(
                          ["Cover-up Lightening", "Full Removal", "Selective Edit"] as const
                        ).map((g) => (
                          <button
                            key={g}
                            type="button"
                            onClick={() => setGoal(g)}
                            className={cn(
                              "rounded-sm border px-3.5 py-2 text-xs font-medium transition-colors",
                              goal === g
                                ? "border-[#111111] bg-[#111111] text-white"
                                : "border-black/15 bg-white text-[#525252]"
                            )}
                          >
                            {g}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="rem-area"
                          className="mb-1.5 block text-[11px] font-semibold tracking-[0.14em] text-[#525252] uppercase"
                        >
                          Placement &amp; Ink Notes *
                        </label>
                        <input
                          id="rem-area"
                          type="text"
                          value={area}
                          onChange={(e) => setArea(e.target.value)}
                          placeholder="e.g., 3-inch black forearm script"
                          className="w-full rounded-sm border border-black/20 bg-[#F9F9F9] px-3.5 py-2.5 text-sm focus:border-[#111111] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="rem-date"
                          className="mb-1.5 block text-[11px] font-semibold tracking-[0.14em] text-[#525252] uppercase"
                        >
                          Preferred Date
                        </label>
                        <input
                          id="rem-date"
                          type="date"
                          value={date}
                          onChange={(e) => setDate(e.target.value)}
                          className="w-full rounded-sm border border-black/20 bg-[#F9F9F9] px-3.5 py-2.5 text-sm focus:border-[#111111] focus:outline-none"
                        />
                      </div>
                    </div>

                    {error && <p className="text-xs text-red-700">{error}</p>}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#111111] px-6 py-3.5 text-xs font-semibold tracking-[0.16em] text-white uppercase transition-colors hover:bg-[#2a2a2a] disabled:opacity-50"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Saving Request...
                        </>
                      ) : (
                        "Book Laser Assessment"
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-black/10 bg-white px-6 py-8 md:px-12">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-xs text-[#525252] sm:flex-row">
          <p>
            {REMOVAL_CONFIG.pageTitle} · {SITE_CONFIG.name} ({SITE_CONFIG.address.line1})
          </p>
          <Link href="/" className="font-semibold text-[#141414] underline underline-offset-4">
            Return to Main Studio Website
          </Link>
        </div>
      </footer>
    </div>
  );
}
