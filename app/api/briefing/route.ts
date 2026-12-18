import { NextResponse } from "next/server";
import { currentPatientId } from "@/lib/session";
import { recall, patientContext } from "@/lib/memory";
export const runtime = "nodejs";
export async function POST(request: Request) {
  const patientId = await currentPatientId();
  if (!patientId) return NextResponse.json({ error: "Sign in to the demo first." }, { status: 401 });
  const { reason = "General OPD consultation" } = await request.json();
  try {
    const cue = "Prepare a concise doctor handoff for this reason for visit: " + String(reason).slice(0, 300);
    const [briefing, context] = await Promise.all([recall(patientId, cue), patientContext(patientId)]);
    return NextResponse.json({ briefing, context });
  } catch (error) {
    const e = error as Error & { requestId?: string };
    console.error("Geniffy briefing failed", { message: e.message, requestId: e.requestId });
    return NextResponse.json({ error: e.message, requestId: e.requestId }, { status: 502 });
  }
}
