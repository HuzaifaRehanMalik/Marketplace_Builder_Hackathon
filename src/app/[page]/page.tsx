import PageBanner from "../components/PageBanner";

const PAGES: Record<string, { title: string; text: string }> = {
  About: { title: "About", text: "Funiro is an online furniture store. Browse freely, and create an account only when you are ready to buy." },
  Blog: { title: "Blog", text: "No posts yet." },
  Contact: { title: "Contact", text: "400 University Drive Suite 200 Coral Gables, FL 33134 USA" },
  "Payment-Options": { title: "Payment Options", text: "We accept direct bank transfer and cash on delivery. For a bank transfer, use your order ID as the payment reference." },
  Returns: { title: "Returns", text: "To ask about a return, contact us with your order ID. You can find it on your account page." },
  "Privacy-Policies": { title: "Privacy Policies", text: "We store your name, email address, an encrypted form of your password, and the billing details of your orders. We use them to run your account and deliver your orders. Your cart is kept only in your browser." },
};

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(PAGES).map((page) => ({ page }));

export default function InfoPage({ params }: { params: { page: string } }) {
  const { title, text } = PAGES[params.page];
  return (
    <main>
      <PageBanner title={title} />
      <p className="max-w-2xl mx-auto px-4 pb-20 text-center leading-7">{text}</p>
    </main>
  );
}
