
import Link from "next/link";
import Image from "next/image";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";
import { createMetadata } from "@/lib/seo";
import {
  organizationSchema,
  websiteSchema,
} from "@/lib/schema";

export const metadata = createMetadata({
  title: "Modern Clothing, Footwear & Accessories",
  description:
    "Shop modern everyday clothing, sneakers and accessories at FORMA. Discover timeless essentials for your wardrobe.",
});

export default function HomePage() {
  const featured = products.filter((p) => p.featured);

  return (
    <>
      <section className="hero">
        <Image
          src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1800"
          alt="Modern fashion collection"
          fill
          priority
          sizes="100vw"
        />
        <div className="hero-overlay" />
        <div className="hero-content">
          <p>THE NEW EVERYDAY</p>
          <h1>Style that speaks<br />without saying.</h1>
          <p>Discover timeless essentials made for everyday living.</p>
          <Link href="/products" className="btn">
            Explore Collection →
          </Link>
        </div>
      </section>

      <section className="section container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">CURATED FOR YOU</p>
            <h2>Shop by category</h2>
          </div>
        </div>

        <div className="category-grid">
          {["Clothing", "Footwear", "Accessories"].map((category) => (
            <Link
              href={`/products?category=${category}`}
              className="category-card"
              key={category}
            >
              <span>{category}</span>
              <span>Explore →</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">THE EDIT</p>
            <h2>Featured essentials</h2>
          </div>
          <Link href="/products">View all →</Link>
        </div>

        <div className="product-grid">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="section container">
        <p className="eyebrow">ABOUT FORMA</p>

        <h2>What is FORMA?</h2>

        <p>
          FORMA is an online fashion and lifestyle store
          offering contemporary clothing, footwear and
          everyday accessories. Discover versatile
          essentials designed for modern everyday living.
        </p>

        <h2>What products can you find at FORMA?</h2>

        <p>
          FORMA offers clothing, footwear and accessories
          including linen shirts, cotton T-shirts,
          sneakers, tote bags and sunglasses.
        </p>

        <h2>How can you shop at FORMA?</h2>

        <p>
          Browse our product collections, explore product
          descriptions, compare available sizes and colors,
          and select your preferred products.
        </p>
      </section>

      <section className="promo container">
        <p>LESS, BUT BETTER.</p>
        <h2>Build a wardrobe<br />that lasts.</h2>
        <Link href="/products" className="btn">
          Shop the collection
        </Link>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            organizationSchema(),
            websiteSchema(),
          ]).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
