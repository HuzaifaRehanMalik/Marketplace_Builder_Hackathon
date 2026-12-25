import { redirect } from "next/navigation";
import { formatPrice } from "@/lib/price";
import { getSession } from "@/lib/session";
import { getOrders } from "@/lib/store";
import { logout } from "../actions";
import PageBanner from "../components/PageBanner";
import SubmitButton from "../components/SubmitButton";

export default async function Account({ searchParams }: { searchParams: { placed?: string } }) {
  const session = getSession();
  if (!session) redirect("/Login?next=/Account");
  const orders = await getOrders(session.id);
  const placed = orders.some((order) => order._id === searchParams.placed);

  return (
    <main>
      <PageBanner title="My Account" />
      <div className="max-w-4xl mx-auto px-4 pb-20 space-y-6">
        {placed && <p role="status" className="bg-[#F9F1E7] p-4 font-semibold">Thank you! Your order has been placed.</p>}
        <p>{session.name} <span className="text-[#9F9F9F]">({session.email})</span></p>
        <h2 className="text-2xl font-bold">My Orders</h2>
        {orders.length === 0 && <p className="text-[#9F9F9F]">You have not placed any orders yet.</p>}
        {orders.map((order) => (
          <article key={order._id} className="border rounded-xl p-5 space-y-3">
            <div className="flex flex-wrap justify-between gap-2 bg-[#F9F1E7] p-3">
              <h3 className="break-all">Order {order._id.replace("order.", "")}</h3>
              <span className="capitalize text-[#B88E2F] font-bold">{order.status}</span>
            </div>
            {order.items.map((item) => (
              <p key={item._key} className="flex justify-between">
                <span><span className="text-[#9F9F9F]">{item.title}</span> x {item.qty}</span>
                <span>{formatPrice(item.price * item.qty)}</span>
              </p>
            ))}
            <p className="flex justify-between border-t pt-3 font-bold">
              <span>{order._createdAt.slice(0, 10)} · {order.paymentMethod}</span>
              <span className="text-[#B88E2F]">{formatPrice(order.total)}</span>
            </p>
          </article>
        ))}
        <form action={logout}><SubmitButton>Log Out</SubmitButton></form>
      </div>
    </main>
  );
}
