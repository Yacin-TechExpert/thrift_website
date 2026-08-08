import { products } from "@/data/products";
import ProductGrid from "@/components/products/ProductGrid";

export const metadata = {
  title: "Shop | North East Thrift Shop",
};

export default function ShopPage() {
  return (
    <>
      <section className="bg-black py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl font-bold uppercase tracking-tight text-white sm:text-5xl">
            Shop All
          </h1>
        </div>
      </section>

      <ProductGrid products={products} />
    </>
  );
}
