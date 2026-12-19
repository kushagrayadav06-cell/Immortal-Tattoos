import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { bookingFormSchema, type StoredBooking } from "@/lib/schemas";
import { getBookingStore } from "@/lib/booking-store";
import { buildWhatsAppLink } from "@/data/site";

const MAX_UPLOAD_BYTES = 4 * 1024 * 1024;
const ALLOWED_MIME_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);

export async function POST(request: NextRequest) {
  try {
    const contentType = request.headers.get("content-type") || "";
    let rawPayload: Record<string, unknown> = {};
    let referenceFile: File | null = null;

    if (contentType.includes("multipart/form-data")) {
      const formData = await request.formData();
      rawPayload = {
        name: formData.get("name"),
        phone: formData.get("phone"),
        tattooIdea: formData.get("tattooIdea"),
        placement: formData.get("placement"),
        size: formData.get("size"),
        style: formData.get("style"),
        preferredArtist: formData.get("preferredArtist"),
        preferredDate: formData.get("preferredDate"),
        isFirstTattoo: formData.get("isFirstTattoo") === "true",
      };
      const maybeFile = formData.get("referenceImage");
      if (maybeFile instanceof File && maybeFile.size > 0) {
        referenceFile = maybeFile;
      }
    } else {
      rawPayload = (await request.json()) as Record<string, unknown>;
    }

    const parsed = bookingFormSchema.safeParse(rawPayload);
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please verify all required booking details.",
          issues: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const id = `IMM-${randomUUID().slice(0, 8).toUpperCase()}`;
    const store = getBookingStore();

    let referenceImagePath: string | undefined;
    let referenceImageName: string | undefined;

    if (referenceFile) {
      if (!ALLOWED_MIME_TYPES.has(referenceFile.type)) {
        return NextResponse.json(
          { ok: false, error: "Reference image must be JPG, PNG, or WebP." },
          { status: 400 }
        );
      }
      if (referenceFile.size > MAX_UPLOAD_BYTES) {
        return NextResponse.json(
          { ok: false, error: "Reference image must be 4 MB or smaller." },
          { status: 400 }
        );
      }
      const bytes = Buffer.from(await referenceFile.arrayBuffer());
      const saved = await store.saveUpload(bytes, referenceFile.name, id);
      referenceImagePath = saved.savedPath;
      referenceImageName = referenceFile.name;
    }

    const data = parsed.data;
    const lines = [
      `Hello Immortal Tattoos! I'd like to book a session.`,
      `Ref: ${id}`,
      `Name: ${data.name}`,
      `Phone: ${data.phone}`,
      `Style: ${data.style} (${data.size})`,
      `Placement: ${data.placement}`,
      `Preferred Artist: ${data.preferredArtist}`,
      `Preferred Date: ${data.preferredDate}`,
      data.isFirstTattoo ? `Note: This is my first tattoo` : null,
      `Idea: ${data.tattooIdea}`,
      referenceImageName ? `Reference attached: ${referenceImageName}` : null,
    ].filter(Boolean);

    const whatsappUrl = buildWhatsAppLink(lines.join("\n"));

    const record: StoredBooking = {
      ...data,
      id,
      createdAt: new Date().toISOString(),
      referenceImagePath,
      referenceImageName,
      whatsappUrl,
      status: "pending",
    };

    await store.create(record);

    const webhookUrl = process.env.BOOKING_WEBHOOK_URL;
    if (webhookUrl) {
      fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: record.id,
          name: record.name,
          style: record.style,
          preferredArtist: record.preferredArtist,
          preferredDate: record.preferredDate,
        }),
      }).catch(() => undefined);
    }

    return NextResponse.json(
      {
        ok: true,
        id: record.id,
        whatsappUrl: record.whatsappUrl,
        createdAt: record.createdAt,
        referenceImageName: record.referenceImageName,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to process booking request right now. Please try WhatsApp directly." },
      { status: 500 }
    );
  }
}
