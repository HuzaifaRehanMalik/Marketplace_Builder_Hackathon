import { createHash, randomUUID } from "node:crypto";
import { createClient } from "@sanity/client";
import { client } from "@/sanityClient";

export interface User {
  _id: string;
  name: string;
  email: string;
  passwordHash: string;
  resetSentAt?: number;
}

export interface Order {
  _id: string;
  _createdAt: string;
  userId: string;
  status: string;
  paymentMethod: string;
  total: number;
  billing: Record<string, string>;
  items: { _key: string; productId: string; title: string; price: number; qty: number }[];
}

// The dataset is public. Sanity hides documents whose _id contains a "." from
// requests without a token, so every user and order _id must keep its prefix.
const userId = (email: string) => `user.${createHash("sha256").update(email).digest("hex")}`;

function db() {
  const token = process.env.SANITY_API_TOKEN;
  if (!token) throw new Error("SANITY_API_TOKEN is not set");
  const { projectId, dataset } = client.config();
  return createClient({
    projectId,
    dataset,
    token,
    useCdn: false,
    apiVersion: "2025-01-30",
    perspective: "raw",
    fetch: { cache: "no-store" },
  });
}

export const findUser = (email: string) => db().getDocument<User>(userId(email));

export const findUserById = (id: string) => db().getDocument<User>(id);

export const markResetSent = (id: string) => db().patch(id).set({ resetSentAt: Date.now() }).commit();

/** Fails if the user changed since `rev` was read, so one reset link cannot be used twice at once. */
export const setPassword = (id: string, rev: string, passwordHash: string) =>
  db().patch(id).ifRevisionId(rev).set({ passwordHash }).commit();

/** Returns null when the email is already registered. */
export async function createUser(user: Omit<User, "_id">) {
  try {
    return await db().create({ _id: userId(user.email), _type: "user", ...user });
  } catch (error) {
    if ((error as { statusCode?: number }).statusCode === 409) return null;
    throw error;
  }
}

export const createOrder = (order: Omit<Order, "_id" | "_createdAt" | "status">) =>
  db().create({ _id: `order.${randomUUID()}`, _type: "order", status: "pending", ...order });

export const getOrders = (id: string): Promise<Order[]> =>
  db().fetch(`*[_type == "order" && userId == $id && !(_id in path("drafts.**"))] | order(_createdAt desc)`, { id });
