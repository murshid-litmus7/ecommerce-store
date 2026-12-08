
import Link from "next/link";

export default function Header() {
  return (
    <header className="header">
      <div className="container header-inner">
        <Link href="/" className="logo">FORMA.</Link>
        <nav>
          <Link href="/">Home</Link>
          <Link href="/products">Shop All</Link>
          <Link href="/products?category=Clothing">Clothing</Link>
          <Link href="/products?category=Footwear">Footwear</Link>
          <Link href="/products?category=Accessories">Accessories</Link>
        </nav>
        <Link href="/products" className="cart-link">
          Explore Store →
        </Link>
      </div>
    </header>
  );
}
