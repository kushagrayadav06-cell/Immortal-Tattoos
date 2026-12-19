import { NextResponse } from "next/server";
import { SITE_CONFIG } from "@/data/site";

export async function GET() {
  return NextResponse.json({
    ok: true,
    studio: SITE_CONFIG.name,
    location: SITE_CONFIG.address.plusCode,
    timestamp: new Date().toISOString(),
  });
}
