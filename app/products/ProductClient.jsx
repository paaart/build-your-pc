"use client";

import { useMemo, useState } from "react";
import MediaQuad from "@/components/MediaQuad";
import ProductsFilters, {
  FilterOpenerButton,
} from "@/components/ProductsFilters";
import ProductsGrid from "@/components/ProductsGrid";

export default function ProductsClient({
  initialProducts,
  initialFacets,
  heroMedia,
}) {
  // === your same state ===
  const [q, setQ] = useState("");
  const [filters, setFilters] = useState({
    categories: [],
    brands: [],
    price: null,
    rating: null,
  });
  const [sort, setSort] = useState("relevance");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const facets = initialFacets;

  const activeRange = useMemo(
    () => facets.priceRanges.find((r) => r.id === filters.price) || null,
    [filters.price, facets.priceRanges]
  );

  const filtered = useMemo(() => {
    const qNorm = q.trim().toLowerCase();

    // start from initialProducts (already mapped to Grid shape)
    let list = initialProducts.filter((p) => {
      if (qNorm) {
        const hay = `${p.name} ${p.brand} ${p.category}`.toLowerCase();
        if (!hay.includes(qNorm)) return false;
      }
      if (filters.categories.length && !filters.categories.includes(p.category))
        return false;
      if (filters.brands.length && !filters.brands.includes(p.brand))
        return false;
      if (activeRange) {
        if (p.priceNum < activeRange.min || p.priceNum >= activeRange.max)
          return false;
      }
      if (filters.rating && (p.rating || 0) < filters.rating) return false;

      return true;
    });

    // local sort (same options you had)
    if (sort === "price-asc") {
      list = list.slice().sort((a, b) => (a.priceNum ?? 0) - (b.priceNum ?? 0));
    } else if (sort === "price-desc") {
      list = list.slice().sort((a, b) => (b.priceNum ?? 0) - (a.priceNum ?? 0));
    } else if (sort === "rating-desc") {
      list = list.slice().sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
    }

    return list;
  }, [initialProducts, q, filters, activeRange, sort]);

  // keep your resetKey logic for pagination reset in ProductsGrid
  const resetKey = useMemo(
    () => JSON.stringify({ q, filters, sort }),
    [q, filters, sort]
  );

  return (
    <main id="main" className="space-y-8">
      <MediaQuad items={heroMedia} />

      {/* Static search pill above PLP section */}
      <section className="px-4">
        <div className="mx-auto mb-4 flex w-full max-w-md items-center rounded-full border border-border bg-surface-2 pl-4 pr-2">
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search here"
            className="w-full bg-transparent py-2 text-sm outline-none placeholder:text-muted"
            spellCheck={false}
            autoComplete="off"
            aria-label="Search products"
          />
          <button
            className="text-muted hover:text-fg"
            onClick={() => setQ((v) => v.trim())}
            aria-label="Search"
          >
            🔍
          </button>
        </div>

        {/* Two-column layout */}
        <div className="flex gap-4">
          <ProductsFilters
            facets={facets}
            value={filters}
            onChange={setFilters}
            search={q}
            onSearch={setQ}
            mobileOpen={filtersOpen}
            onCloseMobile={() => setFiltersOpen(false)}
          />
          <div className="min-w-0 flex-1">
            <div className="mb-3 flex items-center justify-between lg:hidden">
              <FilterOpenerButton onClick={() => setFiltersOpen(true)} />
            </div>

            <ProductsGrid
              products={filtered}
              sort={sort}
              onSort={setSort}
              resetKey={resetKey}
            />
          </div>
        </div>
      </section>
    </main>
  );
}
