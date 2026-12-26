import assert from "node:assert/strict";
import { test } from "node:test";
import { hashPassword, readSession, safeNext, signSession, verifyPassword } from "../src/lib/auth.ts";
import { cartTotal, finalPrice } from "../src/lib/price.ts";

process.env.AUTH_SECRET = "x".repeat(32);
const user = { id: "user.1", name: "A", email: "a@b.co" };

test("passwords", async () => {
  const hash = await hashPassword("correct horse");
  assert.equal(await verifyPassword("correct horse", hash), true);
  assert.equal(await verifyPassword("wrong", hash), false);
});

test("sessions reject tampering and expiry", () => {
  const token = signSession(user, Date.now() + 1000);
  assert.deepEqual(readSession(token), user);
  const forged = Buffer.from(JSON.stringify({ ...user, id: "user.2", expiresAt: Date.now() + 1000 })).toString("base64url");
  assert.equal(readSession(`${forged}.${token.split(".")[1]}`), null);
  assert.equal(readSession("garbage"), null);
  assert.equal(readSession(signSession(user, Date.now() - 1)), null);
});

test("login redirect stays on this site", () => {
  assert.equal(safeNext("/Checkout"), "/Checkout");
  for (const bad of ["//evil.com", "/\\evil.com", "/\t/evil.com", "https://evil.com", undefined, ["/x"]])
    assert.equal(safeNext(bad), "/Account");
});

test("discounts and totals", () => {
  assert.equal(finalPrice(150, 35), 97.5);
  assert.equal(cartTotal([{ price: 19.99, discount: 10, qty: 3 }, { price: 320, discount: 30, qty: 1 }]), 277.97);
});
