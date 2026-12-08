
"use client";

import { useState } from "react";

export default function AddToCart({
  sizes,
}: {
  sizes: string[];
}) {
  const [size, setSize] = useState(sizes[0]);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  return (
    <div className="purchase-panel">
      <label htmlFor="size">Select size</label>
      <select
        id="size"
        value={size}
        onChange={(e) => setSize(e.target.value)}
      >
        {sizes.map((s) => (
          <option key={s}>{s}</option>
        ))}
      </select>

      <label htmlFor="quantity">Quantity</label>
      <input
        id="quantity"
        type="number"
        min="1"
        max="10"
        value={quantity}
        onChange={(e) =>
          setQuantity(Math.max(1, Math.min(10, Number(e.target.value) || 1)))
        }
      />

      <button
        className="btn add-btn"
        onClick={() => setAdded(true)}
      >
        Add to cart
      </button>

      {added && (
        <p role="status">
          Added {quantity} item(s), size {size}, to your demo cart.
        </p>
      )}
    </div>
  );
}
