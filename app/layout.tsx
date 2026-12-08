
import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "FORMA | Modern Everyday Essentials",
    template: "%s | FORMA",
  },
  keywords: ["products", "ecommerce", "categories", "Next.js", "items", "l7items", "test_items"],
  description:
    "Discover contemporary clothing, footwear and accessories at FORMA.",
  applicationName: "FORMA",
  verification: {
    google: "r2kujljBuO9luZASW6FORFR-9ohvjHkhaMF-t1zVD-w",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
