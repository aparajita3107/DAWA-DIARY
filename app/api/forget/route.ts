import { NextResponse } from "next/server";
import { currentPatientId, sessionCookieName } from "@/lib/session";
import { forget } from "@/lib/memory";
export const runtime = "nodejs";
export async function DELETE() {
  const patientId = await currentPatientId();
  if (!patientId) return NextResponse.json({ error: "Sign in to the demo first." }, { status: 401 });
  try {
    await forget(patientId);
    const response = NextResponse.json({ ok: true });
    response.cookies.delete(sessionCookieName);
    return response;
  } catch (error) {
    const e = error as Error & { requestId?: string };
    console.error("Geniffy forget failed", { message: e.message, requestId: e.requestId });
    return NextResponse.json({ error: e.message, requestId: e.requestId }, { status: 502 });
  }
}
