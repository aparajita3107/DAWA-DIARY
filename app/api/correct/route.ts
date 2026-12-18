import { NextResponse } from "next/server";
import { currentPatientId } from "@/lib/session";
import { correctMemory } from "@/lib/memory";
export const runtime = "nodejs";
export async function POST(request: Request) {
  const patientId = await currentPatientId();
  if (!patientId) return NextResponse.json({ error: "Sign in to the demo first." }, { status: 401 });
  const body = await request.json();
  const id = Number(body.memoryId), text = String(body.text || "").trim();
  if (!Number.isSafeInteger(id) || id <= 0 || !text || text.length > 2000) return NextResponse.json({ error: "Enter a valid Geniffy memory ID and correction (max 2,000 characters)." }, { status: 400 });
  try {
    await correctMemory(patientId, id, text);
    return NextResponse.json({ ok: true });
  } catch (error) {
    const e = error as Error & { requestId?: string };
    console.error("Geniffy correction failed", { message: e.message, requestId: e.requestId });
    return NextResponse.json({ error: e.message, requestId: e.requestId }, { status: 502 });
  }
}
