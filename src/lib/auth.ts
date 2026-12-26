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

// The current password hash is part of the signature, so a link stops working once the password changes.
const resetSignature = (body: string, passwordHash: string) => hmac(`reset:${body}:${passwordHash}`);

export function signReset(user: { _id: string; passwordHash: string }, expiresAt: number) {
  const body = Buffer.from(JSON.stringify({ id: user._id, expiresAt })).toString("base64url");
  return `${body}.${resetSignature(body, user.passwordHash).toString("base64url")}`;
}

/** Whose link this claims to be. Not proof of anything until verifyReset passes. */
export function resetUserId(token: string): string | null {
  try {
    const { id } = JSON.parse(Buffer.from(token.split(".")[0], "base64url").toString());
    return typeof id === "string" && /^user\.[0-9a-f]{64}$/.test(id) ? id : null;
  } catch {
    return null;
  }
}

export function verifyReset(token: string, passwordHash: string) {
  const [body, signature = ""] = token.split(".");
  const given = Buffer.from(signature, "base64url");
  const expected = resetSignature(body, passwordHash);
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) return false;
  return JSON.parse(Buffer.from(body, "base64url").toString()).expiresAt > Date.now();
}

// Only same-site paths: browsers read "//x", "/\x" and "/<tab>/x" as another host.
export const safeNext = (next: unknown) =>
  typeof next === "string" && /^\/(?!\/)[^\s\\]*$/.test(next) ? next : "/Account";
