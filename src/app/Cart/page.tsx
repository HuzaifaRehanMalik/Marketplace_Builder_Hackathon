"use client";
import Image from "next/image";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import { finalPrice, formatPrice } from "@/lib/price";
import { useCart } from "../components/CartProvider";
import CartStatus from "../components/CartStatus";
import PageBanner from "../components/PageBanner";
import Quantity from "../components/Quantity";

export default function CartPage() {
  const { items, total, setQty, remove } = useCart();
  return (
    <main>
      <PageBanner title="Cart" />
      <div className="flex flex-col lg:flex-row justify-between items-start gap-8 px-4 md:px-10">
        <div className="relative w-full lg:flex-1 overflow-x-auto">
          <table className="w-full min-w-[600px] text-left">
            <thead className="bg-[#F9F1E7] h-[55px]">
              <tr>
                <th className="font-normal p-4" colSpan={2}>Product</th>
                <th className="font-normal p-4">Price</th>
                <th className="font-normal p-4">Quantity</th>
                <th className="font-normal p-4">Subtotal</th>
                <th><span className="sr-only">Remove</span></th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => {
                const price = finalPrice(item.price, item.discount);
                return (
                  <tr key={item.id} className="text-[#9F9F9F]">
                    <td className="p-4">
                      <Image src={item.imageUrl} alt="" width={100} height={100} className="rounded-lg object-cover w-[100px] h-[100px] bg-[#F9F1E7]" />
                    </td>
                    <td className="p-4"><Link href={`/productPage/${item.id}`}>{item.title}</Link></td>
                    <td className="p-4">{formatPrice(price)}</td>
                    <td className="p-4 text-black"><Quantity value={item.qty} onChange={(qty) => setQty(item.id, qty)} /></td>
                    <td className="p-4 text-black">{formatPrice(price * item.qty)}</td>
                    <td className="p-4">
                      <button type="button" aria-label={`Remove ${item.title}`} onClick={() => remove(item.id)}>
                        <Trash2 className="text-[#B88E2F]" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <div className="p-4"><CartStatus /></div>
        </div>
        <div className="bg-[#F9F1E7] w-full lg:w-[393px] h-[390px]">
          <h2 className="text-center font-extrabold text-4xl p-4">Cart Totals</h2>
          <div className="flex justify-between m-10">
            <h3>Subtotal</h3>
            <p className="text-[#9F9F9F]">{formatPrice(total)}</p>
          </div>
          <div className="flex justify-between m-10">
            <h3>Total</h3>
            <p className="text-xl text-[#B88E2F]">{formatPrice(total)}</p>
          </div>
          {items.length > 0 && (
            <Link href="/Checkout" className="border border-black rounded-xl w-[222px] h-[60px] mx-auto flex justify-center items-center">
              Check Out
            </Link>
          )}
        </div>
      </div>
      <Image src="/v-1.png" alt="High quality, warranty protection, free shipping, 24/7 support" width={5000} height={500} className="py-10" />
    </main>
  );
}
