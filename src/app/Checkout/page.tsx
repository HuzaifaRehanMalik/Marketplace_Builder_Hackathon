import Image from "next/image";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import CheckoutForm from "../components/CheckoutForm";
import PageBanner from "../components/PageBanner";

export default function Checkout() {
  const session = getSession();
  if (!session) redirect("/Login?next=/Checkout");
  return (
    <main>
      <PageBanner title="Checkout" />
      <CheckoutForm email={session.email} />
      <Image src="/v-1.png" alt="High quality, warranty protection, free shipping, 24/7 support" width={5000} height={500} className="py-10" />
    </main>
  );
}
