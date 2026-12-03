import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  // Hit Supabase REST health check first — this wakes the project even if Prisma times out
  try {
    await fetch("https://aaxbqwgrmllrsglowmeh.supabase.co/rest/v1/", { method: "HEAD" });
  } catch {
    // ignore — the request itself triggers the wake-up
  }

  // Then confirm DB is up via Prisma
  try {
    await prisma.$queryRaw`SELECT 1`;
  } catch {
    // DB may still be waking up — return ok anyway so cron doesn't stall
  }

  return NextResponse.json({ ok: true, ts: new Date().toISOString() });
}
