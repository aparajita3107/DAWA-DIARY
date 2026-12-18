# DAWA DIARY — Continuity of Care Across Hospitals

A consent-first, bilingual prototype for PS-01. It gives a fictional patient a portable visit history and a concise handoff for the next hospital.

## Stack

- Next.js App Router + TypeScript
- Geniffy TypeScript SDK for patient-scoped memory
- Server routes keep the Geniffy key out of the browser
- SQLite is planned for structured visit storage in the next iteration; this first scaffold uses Geniffy as the visit memory store.

## Geniffy integration

All Geniffy calls live in [lib/memory.ts](lib/memory.ts):
- `spaceFor(patientId)`: binds the SDK to `patient_<server-authenticated-id>`.
- `remember()`: saves each visit's diagnosis, medicines, allergies, tests, date and hospital.
- `recall()`: calls `briefing({ cue })` with the reason for the next visit before showing a doctor briefing.
- `patientContext()`: powers the "What do you remember?" panel.
- `correctMemory()`: exposes Geniffy's correction operation for a stopped medicine or dose change.
- `forget()`: erases the patient's entire Geniffy space.

The server-selected patient identity is validated in [lib/session.ts](lib/session.ts). The browser never sends a patient ID to choose a memory space. After explicit consent, the demo seeds two fictional cross-hospital visits (SSKM allergy and NRS prescription/test) into that patient's Geniffy space using stable external IDs, then fetches a fresh briefing. The demo sign-in is intentionally a single fictional patient, not production authentication.

## Run locally

Requires Node.js 18+.

```bash
npm install
cp .env.example .env.local
```

Set `GENIFFY_API_KEY` in `.env.local`. Set a long random `SESSION_SECRET` before deploying. Keep both server-side; never use a `NEXT_PUBLIC_` prefix.

Run the isolated Geniffy save → wait → briefing → forget check (uses a temporary space and deletes it afterward):

```bash
# Linux/macOS
export GENIFFY_API_KEY=your_key
npm run test:geniffy

# PowerShell
$env:GENIFFY_API_KEY="your_key"
npm run test:geniffy
```

```bash
npm run dev
```

Open http://localhost:3000, accept the fictional-data consent, and start the demo. Save a visit, then refresh the doctor briefing to show Geniffy recall.

## Important limitations before real use

- Demo only: no real patient data, no production authentication, no clinical use.
- Replace the demo session with verified patient/caregiver authentication and explicit revocable consent.
- Add durable structured storage and server-derived alert calculations; the current alerts are seeded demo examples, not clinical decision support.
- Add prescription/photo OCR with human confirmation, robust Bengali clinical terminology, audit logging, encryption, retention controls and security review.
- Add a clinician-approved drug/allergy interaction dataset before treating any alert as authoritative.

## Safety

Never enter real patient information into this buildathon demo. Allergy and repeat-test warnings are illustrative and must be verified by a qualified clinician.
