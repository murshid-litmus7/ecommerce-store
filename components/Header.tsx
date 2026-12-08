
import Link from "next/link";

export default function Header() {
  return (
    <header className="header">
      <div className="container header-inner">
        <Link href="/" className="logo">FORMA.</Link>
        <nav>
          <Link href="/">Home</Link>
          {/* <Link href="/category">Shop All</Link> */}
          <Link href="/category/Clothing">Clothing</Link>
          <Link href="/category/Footwear">Footwear</Link>
          <Link href="/category/Accessories">Accessories</Link>
        </nav>
        <Link href="/category/All" className="cart-link">
          Explore Store →
        </Link>
      </div>
    </header>
  );
}
