
import Image from "next/image";
import { notFound } from "next/navigation";
import { products, getProduct } from "@/data/products";
import { createMetadata, SITE_URL } from "@/lib/seo";
import AddToCart from "@/components/AddToCart";
import FAQSection from "@/components/FAQSection";
import { productFAQs } from "@/data/faqs";
import { breadcrumbSchema } from "@/lib/schema";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);

  if (!product) return {};

  return createMetadata({
    title: `${product.name} | Buy Online`,
    description: product.description,
    path: `/product/${product.slug}`,
  });
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);

  if (!product) notFound();

  const productUrl = `${SITE_URL}/product/${product.slug}`;

  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.images,
    sku: `FORMA-${product.id}`,
    category: product.category,
    brand: {
      "@type": "Brand",
      name: "FORMA",
    },
    offers: {
      "@type": "Offer",
      url: productUrl,
      priceCurrency: "INR",
      price: product.price,
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
    },
  };

  const breadcrumbs = breadcrumbSchema([
    {
      name: "Home",
      url: SITE_URL,
    },
    {
      name: "Products",
      url: `${SITE_URL}/products`,
    },
    {
      name: product.name,
      url: productUrl,
    },
  ]);

  return (
    <section className="section container">
      <nav aria-label="Breadcrumb" className="breadcrumbs">
        <a href="/">Home</a> / <a href="/products">Products</a> / {product.name}
      </nav>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />

      <div className="product-detail">
        <div className="detail-image">
          <Image
            src={product.image}
            alt={product.name}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>

        <div className="detail-info">
          <p className="eyebrow">{product.category}</p>
          <h1>{product.name}</h1>
          <p className="price">
            ₹{product.price.toLocaleString("en-IN")}
          </p>
          <p>{product.description}</p>

          <p><strong>Available colors:</strong> {product.colors.join(", ")}</p>

          <AddToCart sizes={product.sizes} />

          <div className="product-benefits">
            <p>✓ Quality everyday essentials</p>
            <p>✓ Secure checkout (demo only)</p>
            <p>✓ Easy shopping experience</p>
          </div>
          <FAQSection
            title={`Questions about ${product.name}`}
            faqs={
              productFAQs[
              product.slug as keyof typeof productFAQs
              ] || []
            }
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify([
                schema,
                breadcrumbs,
              ]).replace(/</g, "\\u003c"),
            }}
          />
        </div>
      </div>
    </section>
  );
}
