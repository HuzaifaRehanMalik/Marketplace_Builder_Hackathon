import { getProducts } from "@/lib/products";
import PageBanner from "../components/PageBanner";
import ProductGrid from "../components/ProductCard";

export default async function Shop({ searchParams }: { searchParams: { q?: string | string[] } }) {
  const q = [searchParams.q ?? ""].flat()[0].trim().slice(0, 100);
  return (
    <main>
      <PageBanner title="Shop" />
      <form className="flex justify-center gap-2 px-4 pb-10" role="search">
        <input
          key={q}
          type="search"
          name="q"
          defaultValue={q}
          aria-label="Search products"
          placeholder="Search products"
          className="border rounded-xl p-2 w-full max-w-md"
        />
        <button className="bg-[#B88E2F] text-white font-bold px-6 hover:bg-[#a27924] transition">Search</button>
      </form>
      <ProductGrid products={await getProducts(q)} />
    </main>
  );
}
