import { NextResponse } from "next/server";
import { headers } from "next/headers";

export async function GET() {
  const h = await headers();
  const country = h.get("x-vercel-ip-country") ?? "";
  // Fallback: if Vercel header is absent (local dev), return unknown so client can use timezone fallback
  return NextResponse.json({ country, isNigeria: country === "NG" });
}
