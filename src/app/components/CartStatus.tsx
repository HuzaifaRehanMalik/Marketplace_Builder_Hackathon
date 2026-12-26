"use client";
import { useCart } from "./CartProvider";

export default function CartStatus() {
  const { items, status } = useCart();
  if (status === "error") return <p role="alert" className="text-red-600">Could not load your cart. Reload the page to try again.</p>;
  if (items.length > 0) return null;
  return <p className="text-[#9F9F9F]">{status === "loading" ? "Loading your cart..." : "Your cart is empty."}</p>;
}
