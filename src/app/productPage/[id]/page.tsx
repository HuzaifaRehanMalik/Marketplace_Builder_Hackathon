import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { finalPrice, formatPrice } from "@/lib/price";
import { getProduct, getProducts } from "@/lib/products";
import AddToCart from "../../components/AddToCart";
import ProductGrid from "../../components/ProductCard";

export default async function ProductPage({ params: { id } }: { params: { id: string } }) {
  const [product, all] = await Promise.all([getProduct(id), getProducts()]);
  if (!product) notFound();

  const related = all
    .filter((p) => p.id !== id)
    .map((p) => ({ p, shared: p.tags.filter((tag) => product.tags.includes(tag)).length }))
    .sort((a, b) => b.shared - a.shared)
    .slice(0, 4)
    .map(({ p }) => p);

  return (
    <main>
      <div className="bg-[#F9F1E7] w-full h-20 flex items-center px-5">
        <Link href="/" className="text-[#9F9F9F] px-2 hover:underline">Home &gt;</Link>
        <Link href="/Shop" className="text-[#9F9F9F] px-2 hover:underline">Shop &gt;</Link>
        <span className="text-black px-2">{product.title}</span>
      </div>

      <div className="flex flex-col md:flex-row justify-center items-start gap-10 px-4 md:px-10 py-10">
        <Image
          src={product.imageUrl}
          alt={product.title}
          width={500}
          height={500}
          priority
          className="rounded-lg object-cover w-full md:w-[45%] max-w-[500px] aspect-square bg-[#F9F1E7]"
        />
        <div className="w-full md:w-1/2">
          <h1 className="text-4xl font-bold">{product.title}</h1>
          <p className="text-[#9F9F9F] text-2xl font-bold py-3 flex items-center gap-4">
            {formatPrice(finalPrice(product.price, product.discount))}
            {product.discount > 0 && (
              <>
                <s className="text-base font-normal">{formatPrice(product.price)}</s>
                <span className="text-base text-[#E97171]">-{product.discount}%</span>
              </>
            )}
          </p>
          <p className="text-[#555555] my-3 leading-6 line-clamp-4">{product.description}</p>
          <div className="py-5 max-w-md">
            <AddToCart id={product.id} withQuantity />
          </div>
          {product.tags.length > 0 && (
            <p className="py-6 border-t text-[#9F9F9F]">
              <span className="font-bold text-gray-600">Tags:</span> {product.tags.map((tag) => tag.trim()).join(", ")}
            </p>
          )}
        </div>
      </div>

      <section className="border-t px-4 py-10 max-w-4xl mx-auto">
        <h2 className="text-center font-bold text-xl mb-6">Description</h2>
        <p className="leading-7 text-[#9F9F9F] whitespace-pre-line">{product.description}</p>
      </section>

      <section className="border-t">
        <h2 className="text-center font-extrabold text-3xl mb-10 p-5">Related Products</h2>
        <ProductGrid products={related} />
        <div className="flex justify-center pb-10">
          <Link href="/Shop" className="border text-[#B88E2F] w-40 h-10 flex justify-center items-center">Show More</Link>
        </div>
      </section>
    </main>
  );
}
