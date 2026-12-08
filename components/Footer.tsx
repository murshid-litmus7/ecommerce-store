
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <h2>FORMA.</h2>
          <p>Everyday essentials. Thoughtfully selected.</p>
        </div>
        <div>
          <Link href="/">Home</Link>
          <Link href="/category/All">Shop</Link>
        </div>
        <p>© 2026 FORMA. All rights reserved.</p>
      </div>
    </footer>
  );
}
