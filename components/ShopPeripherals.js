"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";

function useIsMdUp() {
  const [mdUp, setMdUp] = useState(false);
  useEffect(() => {
    const mql = window.matchMedia("(min-width: 768px)");
    const handler = () => setMdUp(mql.matches);
    handler();
    mql.addEventListener?.("change", handler);
    return () => mql.removeEventListener?.("change", handler);
  }, []);
  return mdUp;
}

export default function ShopPeripherals({ title = "Shop Peripherals", data }) {
  const { filters, banner, products } = data;

  // --- price filter helpers (same as before) ---
  const priceOf = (p) =>
    typeof p.priceNum === "number"
      ? p.priceNum
      : Number(String(p.price).replace(/[^\d.]/g, "")) || 0;

  const FILTERS = useMemo(() => {
    const map = new Map();
    map.set("best", {
      label: "Best sellers",
      pred: () => true,
      sort: (a, b) => (b.popularity || 0) - (a.popularity || 0),
    });
    for (const f of filters) {
      const m = /under\s*([\d,]+)/i.exec(f);
      if (m) {
        const cap = Number(m[1].replace(/,/g, ""));
        map.set(f, { label: f, pred: (p) => priceOf(p) < cap });
      }
    }
    return map;
  }, [filters]);

  const [activeKey, setActiveKey] = useState(
    FILTERS.has("best") ? "best" : filters?.[0]
  );
  const isMdUp = useIsMdUp();

  // responsive page size:
  // mobile => 4 tiles total = 1 banner + 3 products
  // md+    => banner + 4 products
  const productsPerPage = isMdUp ? 4 : 3;

  const filtered = useMemo(() => {
    const def = FILTERS.get(activeKey) || FILTERS.get("best");
    let out = products.filter(def?.pred ?? (() => true));
    if (def?.sort) out = out.slice().sort(def.sort);
    return out;
  }, [products, FILTERS, activeKey]);

  const [page, setPage] = useState(0);
  useEffect(() => setPage(0), [activeKey, productsPerPage]); // reset when filter or breakpoint changes

  const maxPage = Math.max(0, Math.ceil(filtered.length / productsPerPage) - 1);
  const start = page * productsPerPage;
  const visible = filtered.slice(start, start + productsPerPage);

  const prev = () => setPage((p) => Math.max(p - 1, 0));
  const next = () => setPage((p) => Math.min(p + 1, maxPage));

  const pillLabels = useMemo(() => {
    const base = [];
    if (FILTERS.has("best")) base.push("Best sellers");
    for (const f of filters) if (/under/i.test(f)) base.push(f);
    return base.length
      ? base
      : Array.from(FILTERS.values()).map((f) => f.label);
  }, [FILTERS, filters]);

  return (
    <section className="w-full px-4">
      {/* Title + filters */}
      <div className="flex flex-col items-start md:flex-row md:items-center md:justify-between">
        <h2 className="text-base font-semibold">{title}</h2>
        <div className="mt-3 flex gap-3 md:mt-0">
          {pillLabels.map((label) => {
            const key = /best/i.test(label) ? "best" : label;
            const active = activeKey === key;
            return (
              <button
                key={label}
                onClick={() => setActiveKey(key)}
                className={[
                  "rounded-full px-3 py-1 text-sm transition-colors",
                  active
                    ? "bg-surface-2 text-fg"
                    : "bg-surface text-muted hover:text-fg",
                ].join(" ")}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Banner + products as a single grid */}
      <div className="mt-4 relative">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
          {/* banner counts as 1 tile */}
          <Link
            href={banner.href}
            className="group relative overflow-hidden rounded-app border border-border bg-surface"
          >
            <div className="relative aspect-square w-full">
              <Image
                src={banner.img}
                alt={banner.label}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, 20vw"
              />
            </div>
            <div className="absolute left-2 bottom-2">
              <span className="inline-flex items-center gap-1 rounded-app bg-black/70 px-2 py-1 text-xs text-white">
                {banner.label}
                <svg width="12" height="12" viewBox="0 0 24 24">
                  <path
                    fill="currentColor"
                    d="M10 6l6 6-6 6-1.4-1.4L13.2 12 8.6 7.4z"
                  />
                </svg>
              </span>
            </div>
          </Link>

          {/* visible products for this page */}
          {visible.map((item) => (
            <div
              key={item.id}
              className="group relative overflow-hidden rounded-app border border-border bg-surface-2"
            >
              <div className="relative aspect-square w-full">
                <Image
                  src={item.img}
                  alt={item.name}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, 20vw"
                />
              </div>
              <div className="p-3 text-sm">
                <div className="font-medium">{item.name}</div>
                <div className="text-muted">{item.price}</div>
                <button className="btn-secondary mt-2 w-full text-xs">
                  Add
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* arrows (not clipped) */}
        {page > 0 && (
          <button
            type="button"
            onClick={prev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 z-10 rounded-full bg-brand p-2 text-black shadow"
            aria-label="Previous"
          >
            ←
          </button>
        )}
        {page < maxPage && (
          <button
            type="button"
            onClick={next}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 z-10 rounded-full bg-brand p-2 text-black shadow"
            aria-label="Next"
          >
            →
          </button>
        )}
      </div>
    </section>
  );
}
