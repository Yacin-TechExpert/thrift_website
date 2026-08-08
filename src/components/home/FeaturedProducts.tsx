import { getFeaturedProducts } from "@/data/products";
import ProductGrid from "@/components/products/ProductGrid";

export default function FeaturedProducts() {
  const featured = getFeaturedProducts();

  return (
    <ProductGrid products={featured} />
  );
}
