import { createHmac, randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";

const scryptAsync = promisify(scrypt) as (password: string, salt: string, length: number) => Promise<Buffer>;

export interface Session {
  id: string;
  name: string;
  email: string;
}

export async function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  return `${salt}:${(await scryptAsync(password, salt, 64)).toString("hex")}`;
}

export async function verifyPassword(password: string, stored: string) {
  const [salt, hash] = stored.split(":");
  return timingSafeEqual(Buffer.from(hash, "hex"), await scryptAsync(password, salt, 64));
}

function hmac(body: string) {
  const secret = process.env.AUTH_SECRET;
  if (!secret || secret.length < 32) throw new Error("AUTH_SECRET must be set to at least 32 characters");
  return createHmac("sha256", secret).update(body).digest();
}

export function signSession(session: Session, expiresAt: number) {
  const body = Buffer.from(JSON.stringify({ ...session, expiresAt })).toString("base64url");
  return `${body}.${hmac(body).toString("base64url")}`;
}

export function readSession(token: string): Session | null {
  const [body, signature = ""] = token.split(".");
  const given = Buffer.from(signature, "base64url");
  const expected = hmac(body);
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) return null;
  const { expiresAt, ...session } = JSON.parse(Buffer.from(body, "base64url").toString());
  return expiresAt > Date.now() ? session : null;
}

// Only same-site paths: browsers read "//x", "/\x" and "/<tab>/x" as another host.
export const safeNext = (next: unknown) =>
  typeof next === "string" && /^\/(?!\/)[^\s\\]*$/.test(next) ? next : "/Account";
