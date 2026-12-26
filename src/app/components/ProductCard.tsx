import Image from "next/image";
import Link from "next/link";
import { finalPrice, formatPrice } from "@/lib/price";
import type { Product } from "@/lib/products";
import AddToCart from "./AddToCart";

export default function ProductGrid({ products }: { products: Product[] }) {
  if (products.length === 0) return <p className="text-center text-[#9F9F9F] py-10">No products found.</p>;
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 px-4 md:px-10 pb-10">
      {products.map((product) => (
        <article key={product.id} className="group flex flex-col bg-[#F4F5F7] hover:shadow-lg transition-shadow duration-300">
          <Link href={`/productPage/${product.id}`} className="flex-1">
            <div className="relative h-[300px] overflow-hidden">
              <Image
                src={product.imageUrl}
                alt=""
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
              {(product.discount > 0 || product.isNew) && (
                <span
                  className={`absolute top-5 right-5 w-12 h-12 rounded-full flex justify-center items-center text-sm font-medium text-white ${
                    product.discount > 0 ? "bg-[#E97171]" : "bg-[#2EC1AC]"
                  }`}
                >
                  {product.discount > 0 ? `-${product.discount}%` : "New"}
                </span>
              )}
            </div>
            <div className="p-4 pb-0">
              <h3 className="text-xl font-semibold text-[#3A3A3A]">{product.title}</h3>
              <p className="text-[#898989] mt-2 text-sm line-clamp-2">{product.description}</p>
              <p className="mt-3 flex items-center gap-3">
                <span className="text-lg font-semibold text-[#3A3A3A]">
                  {formatPrice(finalPrice(product.price, product.discount))}
                </span>
                {product.discount > 0 && <s className="text-sm text-[#898989]">{formatPrice(product.price)}</s>}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {product.tags.map((tag) => (
                  <span key={tag} className="text-xs text-[#B88E2F] bg-[#FFF3E3] px-2 py-1 rounded-full">
                    {tag.trim()}
                  </span>
                ))}
              </div>
            </div>
          </Link>
          <div className="p-4">
            <AddToCart id={product.id} />
          </div>
        </article>
      ))}
    </div>
  );
}
