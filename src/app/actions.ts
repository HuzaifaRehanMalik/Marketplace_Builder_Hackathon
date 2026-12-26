"use server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { hashPassword, resetUserId, safeNext, signReset, verifyPassword, verifyReset } from "@/lib/auth";
import { sendResetEmail } from "@/lib/email";
import { cartTotal, finalPrice } from "@/lib/price";
import { getProductsByIds } from "@/lib/products";
import { getSession, startSession } from "@/lib/session";
import { createOrder, createUser, findUser, findUserById, markResetSent, setPassword } from "@/lib/store";

const UNAVAILABLE = "Something went wrong on our side. Please try again later.";

const text = (form: FormData, name: string, max = 200) => String(form.get(name) ?? "").trim().slice(0, max);

// shortcut: no rate limit on login attempts, add one (or a captcha) before real traffic
export async function login(_: string | undefined, form: FormData) {
  const email = text(form, "email").toLowerCase();
  const password = String(form.get("password") ?? "");
  if (!email || !password || password.length > 200) return "Wrong email or password.";
  try {
    const user = await findUser(email);
    if (!user || !(await verifyPassword(password, user.passwordHash))) return "Wrong email or password.";
    startSession({ id: user._id, name: user.name, email: user.email });
  } catch (error) {
    console.error("Login failed:", error);
    return UNAVAILABLE;
  }
  redirect(safeNext(form.get("next")));
}

export async function register(_: string | undefined, form: FormData) {
  const name = text(form, "name");
  const email = text(form, "email").toLowerCase();
  const password = String(form.get("password") ?? "");
  if (!name) return "Enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "Enter a valid email address.";
  if (password.length < 8 || password.length > 200) return "Password must be 8 to 200 characters.";
  try {
    const user = await createUser({ name, email, passwordHash: await hashPassword(password) });
    if (!user) return "An account with this email already exists.";
    startSession({ id: user._id, name, email });
  } catch (error) {
    console.error("Registration failed:", error);
    return UNAVAILABLE;
  }
  redirect(safeNext(form.get("next")));
}

const MINUTE = 60 * 1000;

export async function requestPasswordReset(
  _: { error?: string; sent?: boolean },
  form: FormData
): Promise<{ error?: string; sent?: boolean }> {
  const email = text(form, "email").toLowerCase();
  if (!email) return { error: "Enter your email address." };
  try {
    const user = await findUser(email);
    // At most one email a minute per account, so nobody can flood an inbox.
    if (user && Date.now() - (user.resetSentAt ?? 0) > MINUTE) {
      await sendResetEmail(user.email, signReset(user, Date.now() + 60 * MINUTE));
      await markResetSent(user._id);
    }
  } catch (error) {
    console.error("Password reset email failed:", error);
    return { error: UNAVAILABLE };
  }
  return { sent: true };
}

export async function resetPassword(_: string | undefined, form: FormData) {
  const token = String(form.get("token") ?? "");
  const password = String(form.get("password") ?? "");
  if (password.length < 8 || password.length > 200) return "Password must be 8 to 200 characters.";
  if (password !== form.get("confirm")) return "The passwords do not match.";
  try {
    const id = resetUserId(token);
    const user = id && (await findUserById(id));
    if (!user || !verifyReset(token, user.passwordHash)) return "This link is invalid or has expired. Request a new one.";
    await setPassword(user._id, user._rev, await hashPassword(password));
    cookies().delete("session");
  } catch (error) {
    console.error("Password reset failed:", error);
    return UNAVAILABLE;
  }
  redirect("/Login?reset=1");
}

export async function logout() {
  cookies().delete("session");
  redirect("/");
}

export async function getCartProducts(ids: string[]) {
  if (!Array.isArray(ids) || ids.length > 100 || ids.some((id) => typeof id !== "string")) return [];
  return getProductsByIds(ids);
}

const REQUIRED = ["firstName", "lastName", "country", "streetAddress", "city", "province", "zipCode", "phone", "email"];
const PAYMENT_METHODS = ["Direct Bank Transfer", "Cash On Delivery"];

function parseCart(json: string): Map<string, number> | null {
  try {
    const entries = Object.entries(JSON.parse(json) as Record<string, number>);
    const valid = entries.every(([, qty]) => Number.isInteger(qty) && qty >= 1 && qty <= 99);
    return valid && entries.length > 0 && entries.length <= 100 ? new Map(entries) : null;
  } catch {
    return null;
  }
}

export async function placeOrder(
  _: { error?: string; orderId?: string },
  form: FormData
): Promise<{ error?: string; orderId?: string }> {
  const session = getSession();
  if (!session) redirect("/Login?next=/Checkout");

  const cart = parseCart(String(form.get("cart") ?? ""));
  if (!cart) return { error: "Your cart is empty or invalid." };
  if (REQUIRED.some((field) => !text(form, field))) return { error: "Please fill in all required billing details." };
  const paymentMethod = text(form, "paymentMethod");
  if (!PAYMENT_METHODS.includes(paymentMethod)) return { error: "Choose a payment method." };

  try {
    // Prices come from Sanity, never from the browser.
    const products = await getProductsByIds(Array.from(cart.keys()));
    if (products.length !== cart.size) return { error: "A product in your cart is no longer available. Reload the page." };
    const lines = products.map((p) => ({ ...p, qty: cart.get(p.id)! }));
    const total = cartTotal(lines);
    if (total !== Number(form.get("total"))) return { error: "Prices have changed. Reload the page to see the new total." };

    const billing = Object.fromEntries(
      [...REQUIRED, "companyName"].map((field) => [field, text(form, field)])
    );
    const order = await createOrder({
      userId: session.id,
      paymentMethod,
      total,
      billing: { ...billing, additionalInfo: text(form, "additionalInfo", 2000) },
      items: lines.map((p) => ({
        _key: p.id,
        productId: p.id,
        title: p.title,
        price: finalPrice(p.price, p.discount),
        qty: p.qty,
      })),
    });
    return { orderId: order._id };
  } catch (error) {
    console.error("Order failed:", error);
    return { error: UNAVAILABLE };
  }
}
