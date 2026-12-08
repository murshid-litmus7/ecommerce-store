
import { Suspense } from "react";
import ProductListing from "@/components/ProductListing";
import { createMetadata } from "@/lib/seo";
import FAQSection from "@/components/FAQSection";
import { storeFAQs } from "@/data/faqs";
import { getCategory, products } from "@/data/products";
import { SITE_URL } from "@/lib/seo";
import { itemListSchema } from "@/lib/schema";
import { faqSchema } from "@/lib/schema";
import { notFound } from "next/navigation";

export const instant = false;

type Props = {
  params: Promise<{ slug: string }>;
};

export const metadata = createMetadata({
  title: "Shop All Products | Clothing, Shoes & Accessories",
  description:
    "Explore clothing, footwear and accessories at FORMA.",
  path: "/category/All",
});

function ProductsFallback() {
  return (
    <div className="section container">
      <p>Loading products...</p>
    </div>
  );
}

export default async function ProductsPage({ params }: Props) {
  const { slug } = await params;

  const category = getCategory(slug);
  if (!category && slug !== 'All') notFound();
  
  return (
    <section className="section container">
      <p className="eyebrow">EXPLORE FORMA</p>
      <h1>Shop All Products</h1>

      <p className="muted">
        Discover timeless essentials for your everyday wardrobe.
      </p>

      <ProductListing category={slug} />
      <FAQSection faqs={storeFAQs} />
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
