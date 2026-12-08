
import { Suspense } from "react";
import ProductListing from "@/components/ProductListing";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Shop All Products | Clothing, Shoes & Accessories",
  description:
    "Explore clothing, footwear and accessories at FORMA.",
  path: "/products",
});

function ProductsFallback() {
  return (
    <div className="section container">
      <p>Loading products...</p>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <section className="section container">
      <p className="eyebrow">EXPLORE FORMA</p>
      <h1>Shop All Products</h1>

      <p className="muted">
        Discover timeless essentials for your everyday wardrobe.
      </p>

      <Suspense fallback={<ProductsFallback />}>
        <ProductListing />
      </Suspense>
    </section>
  );
}
