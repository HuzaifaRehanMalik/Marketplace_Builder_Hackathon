"use client";
import Image from "next/image";
import Link from "next/link";
import { ShoppingCart, X } from "lucide-react";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { finalPrice, formatPrice } from "@/lib/price";
import { useCart } from "./CartProvider";
import CartStatus from "./CartStatus";

export default function Cart() {
  const { items, total, count, remove } = useCart();
  return (
    <Sheet>
      <SheetTrigger className="relative" aria-label={`Shopping cart, ${count} items`}>
        <ShoppingCart />
        {count > 0 && (
          <span className="absolute -top-2 -right-3 min-w-5 h-5 px-1 rounded-full bg-[#B88E2F] text-white text-xs flex justify-center items-center">
            {count}
          </span>
        )}
      </SheetTrigger>
      <SheetContent className="bg-white w-[417px] max-w-full h-full max-h-[746px] flex flex-col">
        <SheetTitle className="text-3xl font-bold border-b border-[#D9D9D9] pb-5">Shopping Cart</SheetTitle>
        <SheetDescription className="sr-only">Products you have added</SheetDescription>
        <div className="flex-1 overflow-y-auto space-y-5">
          <CartStatus />
          {items.map((item) => (
            <div key={item.id} className="flex items-center gap-4">
              <Image src={item.imageUrl} alt="" width={100} height={100} className="rounded-lg object-cover w-[100px] h-[100px] bg-[#F9F1E7]" />
              <div className="flex-1">
                <h3 className="text-xl">{item.title}</h3>
                <p className="text-sm">
                  {item.qty} <span className="px-2">X</span>
                  <span className="text-[#B88E2F]">{formatPrice(finalPrice(item.price, item.discount))}</span>
                </p>
              </div>
              <button type="button" aria-label={`Remove ${item.title}`} className="rounded-full bg-[#9F9F9F] text-white p-1" onClick={() => remove(item.id)}>
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
        <div className="flex justify-between text-lg">
          <span>Subtotal</span>
          <span className="text-[#B88E2F] font-bold">{formatPrice(total)}</span>
        </div>
        <div className="flex justify-center gap-4 border-t border-gray-300 pt-4 text-sm">
          <SheetClose asChild>
            <Link href="/Cart" className="px-6 py-2 border border-black rounded-full hover:bg-gray-100">Cart</Link>
          </SheetClose>
          <SheetClose asChild>
            <Link href="/Checkout" className="px-6 py-2 border border-black rounded-full hover:bg-gray-100">Checkout</Link>
          </SheetClose>
        </div>
      </SheetContent>
    </Sheet>
  );
}
