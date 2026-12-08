
"use client";

import { useMemo, useState } from "react";
import ProductCard from "./ProductCard";
import { products } from "@/data/products";

export default function ProductListing({
  category,
}: {
  category?: string;
}) {
  const [selectedCategory, setSelectedCategory] = useState(category || "All");
  const [sort, setSort] = useState("featured");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    let result = products.filter((p) => {
      const matchesCategory =
        selectedCategory === "All" ||
        p.category === selectedCategory;

      const matchesSearch = p.name
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });

    if (sort === "low") result = [...result].sort((a, b) => a.price - b.price);
    if (sort === "high") result = [...result].sort((a, b) => b.price - a.price);

    return result;
  }, [selectedCategory, search, sort]);

  return (
    <>
      <div className="listing-controls">
        {selectedCategory}
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products..."
          aria-label="Search products"
        />

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          aria-label="Filter by category"
        >
          <option>All</option>
          <option>Clothing</option>
          <option>Footwear</option>
          <option>Accessories</option>
        </select>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          aria-label="Sort products"
        >
          <option value="featured">Featured</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
        </select>
      </div>

      <p className="muted">{filtered.length} products</p>

      <div className="product-grid">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p>No products found. Try another search.</p>
      )}
    </>
  );
}
