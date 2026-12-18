import { NextResponse } from "next/server";
import { makeSession, sessionCookieName } from "@/lib/session";
export const runtime = "nodejs";
export async function POST() {
  const response = NextResponse.json({ ok: true, demo: true });
  response.cookies.set(sessionCookieName, makeSession(), { httpOnly: true, sameSite: "strict", secure: process.env.NODE_ENV === "production", path: "/", maxAge: 60 * 60 * 8 });
  return response;
}
