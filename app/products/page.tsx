
import ProductListing from "@/components/ProductListing";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Shop All Products | Clothing, Shoes & Accessories",
  description:
    "Explore the complete FORMA collection of clothing, footwear and accessories. Find your everyday essentials.",
  path: "/products",
});

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;

  const validCategories = ["Clothing", "Footwear", "Accessories"];
  const selectedCategory = validCategories.includes(category || "")
    ? category
    : undefined;

  const title = selectedCategory
    ? `${selectedCategory} Collection`
    : "Shop All Products";

  return (
    <section className="section container">
      <p className="eyebrow">EXPLORE FORMA</p>
      <h1>{title}</h1>
      <p className="muted">
        Discover timeless essentials for your everyday wardrobe.
      </p>
      <ProductListing category={selectedCategory} />
    </section>
  );
}
