import Image from "next/image";
import Link from "next/link";

const COLUMNS = [
  { title: "Explore", links: [["Home", "/"], ["Shop", "/Shop"], ["Blog", "/Blog"], ["About", "/About"], ["Contact", "/Contact"]] },
  { title: "Help", links: [["Payment Options", "/Payment-Options"], ["Returns", "/Returns"], ["Privacy Policies", "/Privacy-Policies"]] },
  { title: "Account", links: [["My Orders", "/Account"], ["Cart", "/Cart"], ["Forgot Password", "/Forgot-Password"]] },
];

export default function Footer() {
  return (
    <footer className="bg-[#F9F1E7] text-[#333333]">
      <div className="max-w-6xl mx-auto px-6 py-14 grid grid-cols-2 md:grid-cols-5 gap-x-8 gap-y-10">
        <div className="col-span-2 space-y-4">
          <Link href="/" className="inline-block">
            <Image src="/Logo.png" alt="Home" width={120} height={120} />
          </Link>
          <address className="not-italic text-sm leading-6">
            400 University Drive Suite 200
            <br />
            Coral Gables, FL 33134 USA
          </address>
        </div>
        {COLUMNS.map(({ title, links }) => (
          <nav key={title} aria-label={title}>
            <h2 className="font-bold mb-3">{title}</h2>
            <ul className="text-sm">
              {links.map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="inline-block py-1.5 hover:underline underline-offset-4 decoration-[#B88E2F]">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="max-w-6xl mx-auto px-6 py-6 border-t border-[#E3D3BC] text-sm flex flex-wrap justify-between gap-x-8 gap-y-2">
        <p>© {new Date().getFullYear()} Furniro. All rights reserved.</p>
        <p>
          Made by{" "}
          <a
            href="https://huzaifa-rehan-portfolio.vercel.app"
            target="_blank"
            rel="noopener"
            className="font-bold underline underline-offset-4 decoration-[#B88E2F]"
          >
            Huzaifa Rehan
          </a>
        </p>
      </div>
    </footer>
  );
}
