"use client";
import { useState } from "react";
import { useCart } from "@/app/lib/cart";

export default function ProductInfo({ product }) {
  const [qty, setQty] = useState(1);
  const inStock = product.inStock;
  const { addItem } = useCart();

  function dec() {
    setQty((q) => Math.max(1, q - 1));
  }
  function inc() {
    setQty((q) => Math.min(99, q + 1));
  }

  return (
    <section aria-labelledby="pdp-title" className="space-y-3">
      <h1 id="pdp-title" className="text-xl font-semibold">
        {product.name}
      </h1>

      <div className="flex items-center gap-3 text-sm text-muted">
        <div className="rounded-app border border-border bg-surface-2 px-2 py-0.5">
          {product.brand}
        </div>
        <div>SKU: {product.sku}</div>
        <div className="ml-auto">
          {product.rating}★ ({product.reviewsCount})
        </div>
      </div>

      <div className="text-2xl font-semibold">
        ₹{product.price.toLocaleString("en-IN")}
      </div>

      <div className="flex items-center gap-2">
        <label htmlFor="qty" className="sr-only">
          Quantity
        </label>
        <div className="inline-flex items-center rounded-app border border-border">
          <button type="button" onClick={dec} className="px-3 py-1.5">
            −
          </button>
          <input
            id="qty"
            value={qty}
            onChange={(e) =>
              setQty(Math.max(1, Math.min(99, Number(e.target.value) || 1)))
            }
            className="w-12 bg-transparent text-center outline-none"
            inputMode="numeric"
            pattern="[0-9]*"
            aria-label="Quantity"
          />
          <button type="button" onClick={inc} className="px-3 py-1.5">
            ＋
          </button>
        </div>

        <button
          className="btn-primary px-4 py-2"
          onClick={() =>
            addItem({
              id: product.slug || product.id,
              name: product.name,
              priceNum: product.priceNum || product.price || 0,
              img: product.images?.[0]?.src || product.mainImage || "",
            })
          }
        >
          Add to cart
        </button>
        <button className="btn-secondary px-4 py-2">Buy now</button>
      </div>

      {inStock ? (
        <p className="text-sm text-green-400">In stock — ships in 24 hours</p>
      ) : (
        <p className="text-sm text-red-400">Out of stock</p>
      )}

      {/* Highlights */}
      {product.highlights?.length > 0 && (
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-white/80">
          {product.highlights.map((h, i) => (
            <li key={i}>{h}</li>
          ))}
        </ul>
      )}
    </section>
  );
}
