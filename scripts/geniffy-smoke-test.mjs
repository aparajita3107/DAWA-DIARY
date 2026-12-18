import { randomUUID } from "node:crypto";
import { Geniffy } from "geniffy";

if (!process.env.GENIFFY_API_KEY) {
  console.error("Set GENIFFY_API_KEY in your shell before running this test.");
  process.exit(1);
}
const client = new Geniffy();
const spaceName = "dawa-smoke-" + randomUUID();
const mem = client.space(spaceName);
try {
  const source = await mem.memories.add({
    text: "Fictional smoke-test note: the patient reports a penicillin allergy causing a rash.",
    title: "DAWA DIARY Geniffy smoke test"
  });
  await mem.sources.wait(source.id);
  const briefing = await mem.briefing({ cue: "Check recorded medicine allergies before prescribing an antibiotic." });
  if (!briefing.toLowerCase().includes("penicillin")) {
    throw new Error("Briefing did not retrieve the smoke-test allergy note.");
  }
  console.log("PASS: Geniffy saved the note and returned it in a later briefing.");
} finally {
  await client.forgetSpace(spaceName);
  console.log("Cleaned up the temporary Geniffy test space.");
}
