
import ProductListing from "@/components/ProductListing";
import { createMetadata } from "@/lib/seo";
import FAQSection from "@/components/FAQSection";
import { storeFAQs } from "@/data/faqs";
import { getCategory } from "@/data/products";
import { faqSchema } from "@/lib/schema";
import { notFound } from "next/navigation";

export const instant = false;

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();


  return createMetadata({
    title: `${category.category} | Buy Online`,
    description: category.description,
    path: `/category/${slug}`,
  });
}

export default async function ProductsPage({ params }: Props) {
  const { slug } = await params;

  const category = getCategory(slug);
  if (!category) notFound();
  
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
            faqSchema(storeFAQs)
          ).replace(/</g, "\\u003c"),
        }}
      />
    </section>
  );
}
