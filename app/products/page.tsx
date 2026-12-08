
import { Suspense } from "react";
import ProductListing from "@/components/ProductListing";
import { createMetadata } from "@/lib/seo";
import FAQSection from "@/components/FAQSection";
import { storeFAQs } from "@/data/faqs";
import { products } from "@/data/products";
import { SITE_URL } from "@/lib/seo";
import { itemListSchema } from "@/lib/schema";
import { faqSchema } from "@/lib/schema";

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
        <FAQSection faqs={storeFAQs} />
      </Suspense>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            itemListSchema(
              products.map((product) => ({
                name: product.name,
                url: `${SITE_URL}/product/${product.slug}`,
              }))
            )
          ).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            faqSchema(storeFAQs)
          ).replace(/</g, "\\u003c"),
        }}
      />
    </section>
  );
}
