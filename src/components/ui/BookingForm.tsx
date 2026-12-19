"use client";

import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  ImagePlus,
  Loader2,
  MessageCircle,
  Sparkles,
  X,
} from "lucide-react";
import { bookingFormSchema, TATTOO_SIZES, type BookingFormValues } from "@/lib/schemas";
import { MARQUEE_STYLES } from "@/data/services";
import { SITE_CONFIG } from "@/data/site";
import { GLASS_SPRING } from "@/data/glass";
import { LiquidGlass } from "@/components/glass/LiquidGlass";
import { LiquidButton } from "@/components/glass/LiquidButton";
import { LiquidSegmented } from "@/components/glass/LiquidSegmented";
import { useBookingSelection } from "@/components/providers/BookingContext";
import { useSoundFX } from "@/hooks/useSoundFX";
import { cn } from "@/lib/utils";

const STEPS = [
  { id: 1, title: "Your Details" },
  { id: 2, title: "Your Vision" },
  { id: 3, title: "Session & Artist" },
];

interface BookingSuccessState {
  id: string;
  whatsappUrl: string;
  referenceImageName?: string;
}

export function BookingForm({
  compact = false,
  instanceId = "main",
}: {
  compact?: boolean;
  instanceId?: string;
}) {
  const { preselectedArtist, preselectedStyle } = useBookingSelection();
  const { playTick } = useSoundFX();
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState(1);
  const [referenceFile, setReferenceFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState<BookingSuccessState | null>(null);

  const todayStr = new Date().toISOString().split("T")[0];

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    trigger,
    reset,
    formState: { errors },
  } = useForm<BookingFormValues>({
    resolver: zodResolver(bookingFormSchema),
    defaultValues: {
      name: "",
      phone: "",
      tattooIdea: "",
      placement: "",
      size: TATTOO_SIZES[1],
      style: preselectedStyle || "Realism",
      preferredArtist: preselectedArtist || "Any Available Artist",
      preferredDate: todayStr,
      isFirstTattoo: false,
    },
    mode: "onTouched",
  });

  useEffect(() => {
    if (preselectedArtist) setValue("preferredArtist", preselectedArtist);
  }, [preselectedArtist, setValue]);

  useEffect(() => {
    if (preselectedStyle) setValue("style", preselectedStyle);
  }, [preselectedStyle, setValue]);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const currentSize = watch("size");
  const currentStyle = watch("style");
  const currentArtist = watch("preferredArtist");
  const isFirstTattoo = watch("isFirstTattoo");

  const handleNext = async () => {
    let valid = false;
    if (step === 1) {
      valid = await trigger(["name", "phone"]);
    } else if (step === 2) {
      valid = await trigger(["tattooIdea", "placement", "size", "style"]);
    }
    if (valid) {
      playTick("click");
      setDirection(1);
      setStep((s) => Math.min(3, s + 1));
    }
  };

  const handleBack = () => {
    playTick("click");
    setDirection(-1);
    setStep((s) => Math.max(1, s - 1));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setFileError(null);
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setFileError("Please select a JPG, PNG, or WebP reference image.");
      return;
    }
    if (file.size > 4 * 1024 * 1024) {
      setFileError("Image must be 4 MB or smaller.");
      return;
    }
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setReferenceFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const clearFile = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setReferenceFile(null);
    setPreviewUrl(null);
    setFileError(null);
  };

  const onSubmit = async (values: BookingFormValues) => {
    if (step < 3) {
      await handleNext();
      return;
    }
    setSubmitting(true);
    setSubmitError(null);

    try {
      const formData = new FormData();
      formData.append("name", values.name);
      formData.append("phone", values.phone);
      formData.append("tattooIdea", values.tattooIdea);
      formData.append("placement", values.placement);
      formData.append("size", values.size);
      formData.append("style", values.style);
      formData.append("preferredArtist", values.preferredArtist);
      formData.append("preferredDate", values.preferredDate);
      formData.append("isFirstTattoo", String(Boolean(values.isFirstTattoo)));
      if (referenceFile) {
        formData.append("referenceImage", referenceFile);
      }

      const res = await fetch("/api/bookings", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        setSubmitError(data.error || "Something went wrong saving your booking.");
        return;
      }

      playTick("success");
      setSuccess({
        id: data.id,
        whatsappUrl: data.whatsappUrl,
        referenceImageName: data.referenceImageName,
      });
    } catch {
      setSubmitError("Network error while sending request. Please try WhatsApp directly.");
    } finally {
      setSubmitting(false);
    }
  };

  const inputBase =
    "w-full rounded-[16px] border border-black/15 bg-white/85 px-4 py-3 text-sm text-[#141414] placeholder:text-[#78746D] shadow-[inset_0_2px_6px_rgba(20,20,24,0.05),inset_1px_1px_0_rgba(255,255,255,0.9)] transition-all duration-200 focus:border-[#B37E24] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#B37E24]/25";

  if (success) {
    return (
      <LiquidGlass tier="panel" scrim className={cn("p-7 md:p-10", compact && "p-6")}>
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={GLASS_SPRING}
          className="flex flex-col items-center text-center"
        >
          <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-emerald-600/45 bg-emerald-50 text-[#0D7A4E] shadow-[0_0_28px_rgba(13,122,78,0.18)]">
            <CheckCircle2 className="h-8 w-8" />
          </div>

          <span className="text-xs font-semibold tracking-[0.26em] text-[#0D7A4E] uppercase">
            Request Received · {success.id}
          </span>
          <h3 className="mt-2 font-display text-3xl text-[#141414] md:text-4xl">
            Your Canvas Awaits
          </h3>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-[#4E4C47]">
            Thank you for trusting Immortal Tattoos. Open WhatsApp below to send your saved brief
            straight to our studio desk for instant slot confirmation.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <LiquidButton
              href={success.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="gold"
              size="lg"
            >
              <MessageCircle className="h-4 w-4" />
              Send Details on WhatsApp
            </LiquidButton>

            <LiquidButton
              variant="ghost"
              size="md"
              onClick={() => {
                setSuccess(null);
                setStep(1);
                clearFile();
                reset();
              }}
            >
              Submit Another Request
            </LiquidButton>
          </div>
        </motion.div>
      </LiquidGlass>
    );
  }

  const artistOptions = [
    "Any Available Artist",
    ...SITE_CONFIG.artists.map((a) => a.name),
    "Piercing / Sakshi",
  ];

  return (
    <LiquidGlass tier="panel" scrim className={cn("p-6 md:p-9", compact && "p-5 md:p-7")}>
      {/* Progress Header */}
      <div className="mb-7">
        <div className="flex items-center justify-between text-xs font-semibold tracking-[0.2em] uppercase">
          <span className="text-[#986719]">
            Step {step} of {STEPS.length} · {STEPS[step - 1].title}
          </span>
          <span className="text-[#525252]">{Math.round((step / STEPS.length) * 100)}%</span>
        </div>
        <div className="mt-3 h-2 w-full overflow-hidden rounded-full border border-black/10 bg-black/8 p-0.5">
          <motion.div
            animate={{ width: `${(step / STEPS.length) * 100}%` }}
            transition={GLASS_SPRING}
            className="h-full rounded-full bg-gradient-to-r from-[#4A3CC9] via-[#B37E24] to-[#B8232E]"
          />
        </div>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && step < 3 && (e.target as HTMLElement).tagName !== "TEXTAREA") {
            e.preventDefault();
            void handleNext();
          }
        }}
        noValidate
      >
        <AnimatePresence mode="wait" custom={direction}>
          {step === 1 && (
            <motion.div
              key="step-1"
              custom={direction}
              initial={{ opacity: 0, x: direction * 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -24 }}
              transition={GLASS_SPRING}
              className="space-y-5"
            >
              <div>
                <label
                  htmlFor={`booking-name-${instanceId}`}
                  className="mb-2 block text-xs font-semibold tracking-[0.16em] text-[#2A2825] uppercase"
                >
                  Your Full Name *
                </label>
                <input
                  id={`booking-name-${instanceId}`}
                  type="text"
                  placeholder="e.g., Aarav Sharma"
                  className={inputBase}
                  {...register("name")}
                />
                {errors.name && (
                  <p className="mt-1.5 text-xs font-medium text-[#B8232E]">{errors.name.message}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor={`booking-phone-${instanceId}`}
                  className="mb-2 block text-xs font-semibold tracking-[0.16em] text-[#2A2825] uppercase"
                >
                  Phone / WhatsApp Number *
                </label>
                <input
                  id={`booking-phone-${instanceId}`}
                  type="tel"
                  placeholder="e.g., +91 98765 43210"
                  className={inputBase}
                  {...register("phone")}
                />
                {errors.phone && (
                  <p className="mt-1.5 text-xs font-medium text-[#B8232E]">{errors.phone.message}</p>
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  playTick("click");
                  setValue("isFirstTattoo", !isFirstTattoo);
                }}
                className={cn(
                  "flex w-full items-center justify-between rounded-[18px] border px-4 py-3.5 text-left transition-all",
                  isFirstTattoo
                    ? "border-[#B37E24] bg-[#FEF7E8] text-[#141414]"
                    : "border-black/12 bg-white/75 text-[#4E4C47] hover:border-black/25"
                )}
              >
                <span className="flex items-center gap-2.5 text-sm">
                  <Sparkles className="h-4 w-4 text-[#B8232E]" />
                  This is my first tattoo (we&apos;ll allot extra consultation time)
                </span>
                <span
                  className={cn(
                    "h-5 w-9 rounded-full p-0.5 transition-colors",
                    isFirstTattoo ? "bg-[#0D7A4E]" : "bg-black/15"
                  )}
                >
                  <motion.span
                    animate={{ x: isFirstTattoo ? 16 : 0 }}
                    transition={GLASS_SPRING}
                    className="block h-4 w-4 rounded-full bg-white shadow-xs"
                  />
                </span>
              </button>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step-2"
              custom={direction}
              initial={{ opacity: 0, x: direction * 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -24 }}
              transition={GLASS_SPRING}
              className="space-y-5"
            >
              <div>
                <label
                  htmlFor={`booking-idea-${instanceId}`}
                  className="mb-2 block text-xs font-semibold tracking-[0.16em] text-[#2A2825] uppercase"
                >
                  Tattoo Concept or Story *
                </label>
                <textarea
                  id={`booking-idea-${instanceId}`}
                  rows={3}
                  placeholder="Describe the mood, symbols, or meaning behind your piece..."
                  className={cn(inputBase, "resize-none")}
                  {...register("tattooIdea")}
                />
                {errors.tattooIdea && (
                  <p className="mt-1.5 text-xs font-medium text-[#B8232E]">{errors.tattooIdea.message}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor={`booking-placement-${instanceId}`}
                  className="mb-2 block text-xs font-semibold tracking-[0.16em] text-[#2A2825] uppercase"
                >
                  Placement on Body *
                </label>
                <input
                  id={`booking-placement-${instanceId}`}
                  type="text"
                  placeholder="e.g., Inner forearm, collarbone, upper back"
                  className={inputBase}
                  {...register("placement")}
                />
                {errors.placement && (
                  <p className="mt-1.5 text-xs font-medium text-[#B8232E]">{errors.placement.message}</p>
                )}
              </div>

              <div>
                <span className="mb-2 block text-xs font-semibold tracking-[0.16em] text-[#2A2825] uppercase">
                  Approximate Size *
                </span>
                <LiquidSegmented
                  options={TATTOO_SIZES}
                  value={currentSize}
                  onChange={(val) => setValue("size", val)}
                  layoutId={`booking-size-thumb-${instanceId}`}
                  ariaLabel="Tattoo size"
                  className="w-full"
                />
              </div>

              <div>
                <span className="mb-2 block text-xs font-semibold tracking-[0.16em] text-[#2A2825] uppercase">
                  Preferred Style *
                </span>
                <div className="flex flex-wrap gap-2">
                  {MARQUEE_STYLES.map((styleName) => {
                    const active = currentStyle === styleName;
                    return (
                      <button
                        key={styleName}
                        type="button"
                        onClick={() => {
                          playTick("click");
                          setValue("style", styleName);
                        }}
                        className={cn(
                          "rounded-full border px-3.5 py-1.5 text-xs font-medium tracking-wide transition-all",
                          active
                            ? "border-[#141414] bg-gradient-to-r from-[#141414] to-[#27231E] text-white shadow-sm"
                            : "border-black/12 bg-white/75 text-[#4E4C47] hover:border-[#B37E24] hover:text-[#141414]"
                        )}
                      >
                        {styleName}
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step-3"
              custom={direction}
              initial={{ opacity: 0, x: direction * 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -24 }}
              transition={GLASS_SPRING}
              className="space-y-5"
            >
              <div>
                <span className="mb-2 block text-xs font-semibold tracking-[0.16em] text-[#2A2825] uppercase">
                  Preferred Artist
                </span>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                  {artistOptions.map((artistName) => {
                    const active = currentArtist === artistName;
                    return (
                      <button
                        key={artistName}
                        type="button"
                        onClick={() => {
                          playTick("click");
                          setValue("preferredArtist", artistName);
                        }}
                        className={cn(
                          "rounded-[16px] border px-3 py-2.5 text-center text-xs font-medium transition-all",
                          active
                            ? "border-[#B37E24] bg-gradient-to-r from-[#141414] to-[#27231E] text-white shadow-sm"
                            : "border-black/12 bg-white/75 text-[#4E4C47] hover:border-[#B37E24]/60 hover:text-[#141414]"
                        )}
                      >
                        {artistName === "Any Available Artist" ? "Any Artist" : artistName}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor={`booking-date-${instanceId}`}
                  className="mb-2 block text-xs font-semibold tracking-[0.16em] text-[#2A2825] uppercase"
                >
                  Preferred Date *
                </label>
                <div className="relative">
                  <Calendar className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#B37E24]" />
                  <input
                    id={`booking-date-${instanceId}`}
                    type="date"
                    min={todayStr}
                    className={cn(inputBase, "pl-11")}
                    {...register("preferredDate")}
                  />
                </div>
                {errors.preferredDate && (
                  <p className="mt-1.5 text-xs font-medium text-[#B8232E]">
                    {errors.preferredDate.message}
                  </p>
                )}
              </div>

              <div>
                <span className="mb-2 block text-xs font-semibold tracking-[0.16em] text-[#2A2825] uppercase">
                  Optional Reference Image (JPG / PNG / WebP, max 4 MB)
                </span>
                {previewUrl && referenceFile ? (
                  <div className="flex items-center justify-between gap-3 rounded-[18px] border border-[#B37E24]/45 bg-white/85 p-3">
                    <div className="flex items-center gap-3 overflow-hidden">
                      <img
                        src={previewUrl}
                        alt="Reference preview"
                        className="h-12 w-12 rounded-[10px] object-cover"
                      />
                      <div className="min-w-0">
                        <p className="truncate text-xs font-medium text-[#141414]">
                          {referenceFile.name}
                        </p>
                        <p className="text-[11px] text-[#525252]">
                          {(referenceFile.size / 1024).toFixed(0)} KB
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={clearFile}
                      aria-label="Remove reference image"
                      className="rounded-full border border-black/15 p-1.5 text-[#525252] hover:text-[#141414]"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ) : (
                  <label className="flex cursor-pointer items-center justify-center gap-2.5 rounded-[18px] border border-dashed border-black/20 bg-white/65 px-4 py-4 text-xs text-[#4E4C47] transition-colors hover:border-[#B37E24] hover:text-[#141414]">
                    <ImagePlus className="h-4 w-4 text-[#B8232E]" />
                    <span>Upload inspiration sketch or placement photo (optional)</span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={handleFileChange}
                      className="sr-only"
                    />
                  </label>
                )}
                {fileError && <p className="mt-1.5 text-xs font-medium text-[#B8232E]">{fileError}</p>}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {submitError && (
          <p className="mt-4 rounded-xl border border-[#B8232E] bg-[#FEF2F2] px-4 py-2.5 text-xs font-medium text-[#9E1C26]">
            {submitError}
          </p>
        )}

        {/* Step Navigation */}
        <div className="mt-8 flex items-center justify-between gap-4 border-t border-black/10 pt-5">
          {step > 1 ? (
            <LiquidButton variant="ghost" size="sm" onClick={handleBack}>
              <ArrowLeft className="h-3.5 w-3.5" />
              Back
            </LiquidButton>
          ) : (
            <span className="text-[11px] font-medium text-[#525252]">No deposit required to consult</span>
          )}

          {step < 3 ? (
            <LiquidButton key="booking-next-btn" variant="gold" size="md" onClick={handleNext}>
              Continue
              <ArrowRight className="h-4 w-4" />
            </LiquidButton>
          ) : (
            <LiquidButton
              key="booking-submit-btn"
              type="submit"
              variant="gold"
              size="md"
              disabled={submitting}
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  Request Session
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </LiquidButton>
          )}
        </div>
      </form>
    </LiquidGlass>
  );
}
