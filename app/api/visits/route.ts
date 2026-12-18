import { NextResponse } from "next/server";
import { currentPatientId } from "@/lib/session";
import { remember } from "@/lib/memory";
export const runtime = "nodejs";
export async function POST(request: Request) {
  const patientId = await currentPatientId();
  if (!patientId) return NextResponse.json({ error: "Sign in to the demo first." }, { status: 401 });
  const body = await request.json();
  if (["date", "hospital", "diagnosis"].some((key) => !String(body[key] || "").trim())) return NextResponse.json({ error: "Date, hospital and diagnosis are required." }, { status: 400 });
  const visit = {
    date: String(body.date), hospital: String(body.hospital).slice(0, 120),
    diagnosis: String(body.diagnosis).slice(0, 500), medicines: String(body.medicines || "").slice(0, 1000),
    allergies: String(body.allergies || "").slice(0, 500), tests: String(body.tests || "").slice(0, 500),
  };
  const note = [
    "Patient visit on " + visit.date + " at " + visit.hospital + ".",
    "Diagnosis: " + visit.diagnosis + ".",
    "Medicines prescribed: " + (visit.medicines || "Not recorded") + ".",
    "Allergies: " + (visit.allergies || "Not recorded") + ".",
    "Tests ordered or reported: " + (visit.tests || "Not recorded") + ".",
    "Patient-entered fictional demo record; verify against original clinical document."
  ].join("\n");
  try {
    const source = await remember(patientId, note, "visit-" + visit.date + "-" + visit.hospital.toLowerCase().replace(/[^a-z0-9]+/g, "-"));
    return NextResponse.json({ ok: true, sourceId: source.id, visit });
  } catch (error) {
    const e = error as Error & { requestId?: string };
    console.error("Geniffy save failed", { message: e.message, requestId: e.requestId });
    return NextResponse.json({ error: e.message, requestId: e.requestId }, { status: 502 });
  }
}
