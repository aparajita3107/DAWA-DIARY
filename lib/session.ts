import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
const COOKIE = "dawa_demo_session";
function patientId() { return process.env.DEMO_PATIENT_ID || "demo-patient-001"; }
function signature(id: string) {
  const secret = process.env.SESSION_SECRET || "local-development-only-change-me";
  return createHmac("sha256", secret).update(id).digest("hex");
}
export function makeSession() { const id = patientId(); return id + "." + signature(id); }
export async function currentPatientId(): Promise<string | null> {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  const split = token.lastIndexOf(".");
  if (split < 1) return null;
  const id = token.slice(0, split), supplied = token.slice(split + 1), expected = signature(id);
  if (id !== patientId() || supplied.length !== expected.length) return null;
  return timingSafeEqual(Buffer.from(supplied), Buffer.from(expected)) ? id : null;
}
export const sessionCookieName = COOKIE;
