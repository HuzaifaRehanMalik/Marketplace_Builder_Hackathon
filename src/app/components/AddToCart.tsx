"use client";
import { useEffect, useState } from "react";
import { useCart } from "./CartProvider";
import Quantity from "./Quantity";

export default function AddToCart({ id, withQuantity = false }: { id: string; withQuantity?: boolean }) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) return;
    const timer = setTimeout(() => setAdded(false), 1500);
    return () => clearTimeout(timer);
  }, [added]);

  return (
    <div className="flex items-center gap-5">
      {withQuantity && <Quantity value={qty} onChange={setQty} />}
      <button
        type="button"
        className="flex-1 bg-[#B88E2F] text-white font-bold py-3 px-6 hover:bg-[#a27924] transition"
        onClick={() => {
          add(id, qty);
          setAdded(true);
        }}
      >
        <span aria-live="polite">{added ? "Added ✓" : "Add to Cart"}</span>
      </button>
    </div>
  );
}
