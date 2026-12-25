"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { getCartProducts } from "../actions";
import { cartTotal } from "@/lib/price";
import type { Product } from "@/lib/products";

const KEY = "cart";

type Quantities = Record<string, number>;

function read(): Quantities {
  try {
    const entries = Object.entries(JSON.parse(localStorage.getItem(KEY) ?? "{}") as Quantities);
    return Object.fromEntries(entries.filter(([, qty]) => Number.isInteger(qty) && qty >= 1 && qty <= 99));
  } catch {
    return {};
  }
}

function useCartState() {
  const [quantities, setQuantities] = useState<Quantities>({});
  const [products, setProducts] = useState<Product[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const ids = Object.keys(quantities).sort().join();

  useEffect(() => setQuantities(read()), []);

  useEffect(() => {
    let stale = false;
    // Read storage, not state: on first render the state is still empty.
    const wanted = Object.keys(read());
    setStatus("loading");
    (wanted.length ? getCartProducts(wanted) : Promise.resolve([])).then(
      (found) => {
        if (stale) return;
        setProducts(found);
        setStatus("ready");
      },
      () => !stale && setStatus("error")
    );
    return () => {
      stale = true;
    };
  }, [ids]);

  const save = (next: Quantities) => {
    localStorage.setItem(KEY, JSON.stringify(next));
    setQuantities(next);
  };

  const items = products.filter((p) => quantities[p.id]).map((p) => ({ ...p, qty: quantities[p.id] }));

  return {
    items,
    status,
    total: cartTotal(items),
    count: Object.values(quantities).reduce((sum, qty) => sum + qty, 0),
    add: (id: string, qty = 1) => {
      const cart = read();
      save({ ...cart, [id]: Math.min((cart[id] ?? 0) + qty, 99) });
    },
    setQty: (id: string, qty: number) => save({ ...read(), [id]: Math.min(Math.max(qty, 1), 99) }),
    remove: (id: string) => {
      const { [id]: _removed, ...rest } = read();
      save(rest);
    },
    clear: () => save({}),
  };
}

const CartContext = createContext<ReturnType<typeof useCartState> | null>(null);

export default function CartProvider({ children }: { children: React.ReactNode }) {
  return <CartContext.Provider value={useCartState()}>{children}</CartContext.Provider>;
}

export function useCart() {
  const cart = useContext(CartContext);
  if (!cart) throw new Error("useCart must be used inside CartProvider");
  return cart;
}
