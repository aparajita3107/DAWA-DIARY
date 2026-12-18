import { NextResponse } from "next/server";
import { currentPatientId } from "@/lib/session";
import { remember } from "@/lib/memory";
export const runtime = "nodejs";
const examples = [
  { id: "seed-sskm-2026-11-04", text: "Fictional demo patient visit on 2026-11-04 at SSKM Hospital, Kolkata. Diagnosis: Type 2 diabetes follow-up. Medicines: Metformin 500 mg twice daily. Recorded allergy: Penicillin (rash). Tests: fasting blood glucose and HbA1c. This is invented test data, not a real clinical record." },
  { id: "seed-nrs-2026-12-02", text: "Fictional demo patient visit on 2026-12-02 at NRS Medical College, Kolkata. Diagnosis: fever and throat infection. Medicines: Amoxicillin 500 mg three times daily. Tests: CBC and fasting blood glucose. This is invented test data, not a real clinical record." }
];
export async function POST() {
  const patientId = await currentPatientId();
  if (!patientId) return NextResponse.json({ error: "Sign in to the demo first." }, { status: 401 });
  try {
    for (const item of examples) await remember(patientId, item.text, item.id);
    return NextResponse.json({ ok: true, saved: examples.length });
  } catch (error) {
    const e = error as Error & { requestId?: string };
    console.error("Geniffy demo seed failed", { message: e.message, requestId: e.requestId });
    return NextResponse.json({ error: e.message, requestId: e.requestId }, { status: 502 });
  }
}
