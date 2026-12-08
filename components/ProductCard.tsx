
import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/data/products";

export default function ProductCard({
  product,
}: {
  product: Product;
}) {
  return (
    <article className="product-card">
      <Link href={`/product/${product.slug}`}>
        <div className="product-image">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, 25vw"
          />
        </div>
        <div className="product-info">
          <p className="muted">{product.category}</p>
          <h3>{product.name}</h3>
          <p className="price">
            ₹{product.price.toLocaleString("en-IN")}
            {product.originalPrice && (
              <span className="old-price">
                ₹{product.originalPrice.toLocaleString("en-IN")}
              </span>
            )}
          </p>
        </div>
      </Link>
    </article>
  );
}
