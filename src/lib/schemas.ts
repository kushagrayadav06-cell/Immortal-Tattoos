import { z } from "zod";

export const TATTOO_SIZES = ["Tiny (< 2 in)", "Small (2–4 in)", "Medium (4–7 in)", "Large / Sleeve"] as const;

export const bookingFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please share your name (at least 2 characters).")
    .max(80, "Name must be under 80 characters."),
  phone: z
    .string()
    .trim()
    .regex(/^[\d\s+\-()]{8,18}$/, "Please enter a valid phone or WhatsApp number."),
  tattooIdea: z
    .string()
    .trim()
    .min(8, "Tell us a little about your idea, mood, or story (at least 8 characters).")
    .max(1200, "Description is a bit long—please keep under 1200 characters."),
  placement: z
    .string()
    .trim()
    .min(2, "Please specify placement (e.g., inner forearm, collarbone).")
    .max(100, "Placement must be under 100 characters."),
  size: z.string().trim().min(2, "Please choose an approximate size."),
  style: z.string().trim().min(2, "Please select a style."),
  preferredArtist: z.string().trim().min(2, "Select an artist or 'Any Available Artist'."),
  preferredDate: z
    .string()
    .trim()
    .min(4, "Please choose a preferred session or consultation date."),
  isFirstTattoo: z.boolean().optional(),
});

export type BookingFormValues = z.infer<typeof bookingFormSchema>;

export interface StoredBooking extends BookingFormValues {
  id: string;
  createdAt: string;
  referenceImagePath?: string;
  referenceImageName?: string;
  whatsappUrl: string;
  status: "pending" | "contacted";
}
