"use client";
import { useEffect, useMemo, useState } from "react";
import Image from "next/image";

export default function ProductsGrid({
  products,
  pageSize = 12,
  sort = "relevance",
  onSort,
  resetKey,
}) {
  const [page, setPage] = useState(0);

  // NEW: whenever resetKey changes, jump back to page 0
  useEffect(() => {
    setPage(0);
  }, [resetKey]);

  const sorted = useMemo(() => {
    const copy = products.slice();
    switch (sort) {
      case "price-asc":
        return copy.sort((a, b) => a.priceNum - b.priceNum);
      case "price-desc":
        return copy.sort((a, b) => b.priceNum - a.priceNum);
      case "rating-desc":
        return copy.sort((a, b) => (b.rating || 0) - (a.rating || 0));
      default:
        return copy; // relevance
    }
  }, [products, sort]);

  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize));
  const start = page * pageSize;
  const pageItems = sorted.slice(start, start + pageSize);

  function go(p) {
    const clamped = Math.min(Math.max(p, 0), totalPages - 1);
    setPage(clamped);
    if (typeof window !== "undefined")
      window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <section className="w-full">
      {/* toolbar */}
      <div className="mb-3 flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
        <div className="text-sm text-muted">{sorted.length} results</div>
        <div className="flex items-center gap-2">
          <label htmlFor="sort" className="text-sm text-muted">
            Sort
          </label>
          <select
            id="sort"
            className="rounded-app border border-border bg-surface-2 px-3 py-1.5 text-sm"
            value={sort}
            onChange={(e) => onSort?.(e.target.value)}
          >
            <option value="relevance">Relevance</option>
            <option value="price-asc">Price: Low → High</option>
            <option value="price-desc">Price: High → Low</option>
            <option value="rating-desc">Rating</option>
          </select>
        </div>
      </div>

      {/* grid */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
        {pageItems.map((p) => (
          <article
            key={p.id}
            className="group relative overflow-hidden rounded-app border border-border bg-surface"
          >
            <div className="relative aspect-square w-full">
              <Image
                src={p.img}
                alt={p.name}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                sizes="(max-width: 640px) 50vw, (max-width: 1280px) 33vw, 25vw"
              />
            </div>
            <div className="p-3">
              <h3 className="line-clamp-2 text-sm font-semibold">{p.name}</h3>
              <div className="mt-1 text-sm text-muted">
                {p.brand} • {p.category}
              </div>
              <div className="mt-2 flex items-center justify-between">
                <div className="text-base font-semibold">{p.price}</div>
                <div className="text-xs text-muted">{p.rating}★</div>
              </div>
              <button className="btn-primary mt-3 w-full text-sm">
                Add to cart
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* pagination */}
      <div className="mt-6 flex items-center justify-center gap-2">
        <button
          className="btn-secondary"
          onClick={() => go(page - 1)}
          disabled={page === 0}
        >
          Prev
        </button>
        <div className="rounded-app border border-border bg-surface-2 px-3 py-1 text-sm">
          Page {page + 1} / {totalPages}
        </div>
        <button
          className="btn-secondary"
          onClick={() => go(page + 1)}
          disabled={page + 1 >= totalPages}
        >
          Next
        </button>
      </div>
    </section>
  );
}
