import { cookies } from "next/headers";
import { readSession, signSession, type Session } from "./auth";

const WEEK = 60 * 60 * 24 * 7;

export function getSession() {
  const token = cookies().get("session")?.value;
  return token ? readSession(token) : null;
}

export function startSession(session: Session) {
  cookies().set("session", signSession(session, Date.now() + WEEK * 1000), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: WEEK,
  });
}
