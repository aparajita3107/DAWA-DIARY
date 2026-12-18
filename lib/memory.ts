import { Geniffy } from "geniffy";
let singleton: Geniffy | undefined;
function client() {
  if (!process.env.GENIFFY_API_KEY) throw new Error("GENIFFY_API_KEY is not configured. Add it to .env.local.");
  singleton ??= new Geniffy();
  return singleton;
}
export function spaceFor(patientId: string) { return client().space("patient_" + patientId); }
export async function recall(patientId: string, cue: string): Promise<string> {
  const result = await spaceFor(patientId).briefing({ cue });
  return result || "Nothing is known about this patient yet.";
}
export async function remember(patientId: string, text: string, externalId?: string) {
  const mem = spaceFor(patientId);
  const source = await mem.memories.add({ text, title: "DAWA DIARY visit", ...(externalId ? { externalId } : {}) });
  await mem.sources.wait(source.id);
  return source;
}
export async function patientContext(patientId: string) {
  return spaceFor(patientId).context("What health history, allergies, medicines and tests are recorded for this patient?");
}
export async function correctMemory(patientId: string, memoryId: number, text: string) {
  return spaceFor(patientId).memories.correct(memoryId, text);
}
export async function forget(patientId: string) {
  return client().forgetSpace("patient_" + patientId);
}
