"use client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useFormState } from "react-dom";
import { finalPrice, formatPrice } from "@/lib/price";
import { placeOrder } from "../actions";
import { useCart } from "./CartProvider";
import CartStatus from "./CartStatus";
import SubmitButton from "./SubmitButton";

export default function CheckoutForm({ email }: { email: string }) {
    const router = useRouter();
    const { items, total, clear } = useCart();
    const [{ error, orderId }, action] = useFormState(placeOrder, {});

    useEffect(() => {
        if (!orderId) return;
        clear();
        router.push(`/Account?placed=${orderId}`);
        // eslint-disable-next-line react-hooks/exhaustive-deps -- run once per placed order
    }, [orderId]);

    return (
        <form action={action} className="flex flex-col lg:flex-row justify-evenly items-start px-4 md:px-10 pb-10">
            <input type="hidden" name="cart" value={JSON.stringify(Object.fromEntries(items.map((i) => [i.id, i.qty])))} />
            <input type="hidden" name="total" value={total} />
            <div className="w-full lg:w-[608px] max-w-xl p-4 space-y-4">
                <h2 className="text-2xl font-bold">Billing Details</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label htmlFor="firstName" className="block text-sm font-medium">First Name</label>
                        <input
                            type="text"
                            id="firstName"
                            name="firstName"
                            className="mt-1 block w-full border rounded-xl p-2"
                            required
                        />
                    </div>
                    <div>
                        <label htmlFor="lastName" className="block text-sm font-medium">Last Name</label>
                        <input
                            type="text"
                            id="lastName"
                            name="lastName"
                            className="mt-1 block w-full border rounded-xl p-2"
                            required
                        />
                    </div>
                </div>

                <div>
                    <label htmlFor="companyName" className="block text-sm font-medium">Company Name (Optional)</label>
                    <input
                        type="text"
                        id="companyName"
                        name="companyName"
                        className="mt-1 block w-full border rounded-xl p-2"
                    />
                </div>

                <div>
                    <label htmlFor="country" className="block text-sm font-medium">Country / Region</label>
                    <select
                        id="country"
                        name="country"
                        className="mt-1 block w-full border rounded-xl p-2"
                    >
                        <option value="Pakistan">Pakistan</option>
                        <option value="India">India</option>
                        <option value="United States">United States</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="streetAddress" className="block text-sm font-medium">Street Address</label>
                    <input
                        type="text"
                        id="streetAddress"
                        name="streetAddress"
                        className="mt-1 block w-full border rounded-xl p-2"
                        required
                    />
                </div>

                <div>
                    <label htmlFor="city" className="block text-sm font-medium">Town / City</label>
                    <input
                        type="text"
                        id="city"
                        name="city"
                        className="mt-1 block w-full border rounded-xl p-2"
                        required
                    />
                </div>

                <div>
                    <label htmlFor="province" className="block text-sm font-medium">Province</label>
                    <input
                        type="text"
                        id="province"
                        name="province"
                        className="mt-1 block w-full border rounded-xl p-2"
                        required
                    />
                </div>

                <div>
                    <label htmlFor="zipCode" className="block text-sm font-medium">ZIP Code</label>
                    <input
                        type="text"
                        id="zipCode"
                        name="zipCode"
                        className="mt-1 block w-full border rounded-xl p-2"
                        required
                    />
                </div>

                <div>
                    <label htmlFor="phone" className="block text-sm font-medium">Phone</label>
                    <input
                        type="text"
                        id="phone"
                        name="phone"
                        className="mt-1 block w-full border rounded-xl p-2"
                        required
                    />
                </div>

                <div>
                    <label htmlFor="email" className="block text-sm font-medium">Email Address</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        defaultValue={email}
                        className="mt-1 block w-full border rounded-xl p-2"
                        required
                    />
                </div>

                <div>
                    <label htmlFor="additionalInfo" className="block text-sm font-medium">Additional Information</label>
                    <textarea
                        id="additionalInfo"
                        name="additionalInfo"
                        className="mt-1 block w-full border rounded-xl p-2"
                    />
                </div>
            </div>
            <div className="w-full lg:w-[500px] p-4 space-y-5">
                <div className="flex justify-between text-xl font-semibold">
                    <h2>Product</h2>
                    <h2>Subtotal</h2>
                </div>
                <CartStatus />
                {items.map((item) => (
                    <p key={item.id} className="flex justify-between">
                        <span><span className="text-[#9F9F9F]">{item.title}</span> x {item.qty}</span>
                        <span>{formatPrice(finalPrice(item.price, item.discount) * item.qty)}</span>
                    </p>
                ))}
                <p className="flex justify-between items-center border-b pb-8">
                    <span>Total</span>
                    <span className="text-xl text-[#B88E2F] font-bold">{formatPrice(total)}</span>
                </p>
                <fieldset className="space-y-3">
                    <legend className="font-semibold mb-3">Payment Method</legend>
                    <label className="block">
                        <input type="radio" name="paymentMethod" value="Direct Bank Transfer" className="mr-2" required />
                        Direct Bank Transfer
                    </label>
                    <p className="text-[#9F9F9F]">Make your payment directly into our bank account. Please use your Order ID as the payment reference. Your order will not be shipped until the funds have cleared in our account.</p>
                    <label className="block">
                        <input type="radio" name="paymentMethod" value="Cash On Delivery" className="mr-2" />
                        Cash On Delivery
                    </label>
                </fieldset>
                <p>
                    Your personal data will be used to support your experience throughout this website, to manage access to your account, and for other purposes described in our <a href="/Privacy-Policies" target="_blank" className="font-bold">privacy policy.</a>
                </p>
                {error && <p role="alert" className="text-red-600">{error}</p>}
                <SubmitButton disabled={items.length === 0 || !!orderId}>Place order</SubmitButton>
            </div>
        </form>
    );
}
