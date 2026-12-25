import { getProducts } from "@/lib/products";
import HeroSection from "./components/HeroSection";
import ProductGrid from "./components/ProductCard";

export default async function Home() {
  return (
    <main>
      <HeroSection />
      <ProductGrid products={await getProducts()} />
    </main>
  );
}
