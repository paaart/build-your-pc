"use client";
import { useEffect } from "react";

/* Small, compact opener you can place in the page toolbar */
export function FilterOpenerButton({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="shrink-0 rounded-app border border-border bg-surface-2 px-3 py-1.5 text-sm"
      aria-label="Open filters"
    >
      Filters
    </button>
  );
}

export default function ProductsFilters({
  facets,
  value,
  onChange,
  search,
  onSearch,
  /* new controlled mobile props */
  mobileOpen = false,
  onCloseMobile,
}) {
  useEffect(() => {
    document.documentElement.style.overflow = mobileOpen ? "hidden" : "";
    return () => (document.documentElement.style.overflow = "");
  }, [mobileOpen]);

  function toggleSet(key, item) {
    const set = new Set(value[key]);
    set.has(item) ? set.delete(item) : set.add(item);
    onChange({ ...value, [key]: Array.from(set) });
  }
  function setPrice(rangeId) {
    onChange({ ...value, price: rangeId });
  }
  function clearAll() {
    onChange({ categories: [], brands: [], price: null, rating: null });
  }

  const DesktopSidebar = (
    <aside className="hidden w-72 shrink-0 rounded-app border border-border bg-surface p-4 lg:block">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-base font-semibold">Filters</h3>
        <button onClick={clearAll} className="text-sm text-muted hover:text-fg">
          Clear
        </button>
      </div>

      {/* Desktop search */}
      <div className="mb-4 flex items-center rounded-app border border-border bg-surface-2 pl-3 pr-2">
        <input
          type="search"
          value={search}
          onChange={(e) => onSearch?.(e.target.value)}
          placeholder="Search products"
          className="w-full bg-transparent px-2 py-1.5 text-sm outline-none placeholder:text-muted"
          spellCheck={false}
        />
      </div>

      <Section title="Categories">
        <ul className="space-y-2">
          {facets.categories.map((c) => (
            <li key={c}>
              <label className="flex cursor-pointer items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  className="accent-[--color-brand]"
                  checked={value.categories.includes(c)}
                  onChange={() => toggleSet("categories", c)}
                />
                {c}
              </label>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Brands">
        <ul className="space-y-2">
          {facets.brands.map((b) => (
            <li key={b}>
              <label className="flex cursor-pointer items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  className="accent-[--color-brand]"
                  checked={value.brands.includes(b)}
                  onChange={() => toggleSet("brands", b)}
                />
                {b}
              </label>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Price">
        <ul className="space-y-2">
          {facets.priceRanges.map((r) => (
            <li key={r.id}>
              <label className="flex cursor-pointer items-center gap-2 text-sm">
                <input
                  type="radio"
                  name="price"
                  className="accent-[--color-brand]"
                  checked={value.price === r.id}
                  onChange={() => setPrice(r.id)}
                />
                {r.label}
              </label>
            </li>
          ))}
          <li>
            <label className="flex cursor-pointer items-center gap-2 text-sm">
              <input
                type="radio"
                name="price"
                className="accent-[--color-brand]"
                checked={value.price === null}
                onChange={() => setPrice(null)}
              />
              Any
            </label>
          </li>
        </ul>
      </Section>

      <Section title="Rating">
        <div className="flex gap-2">
          {[5, 4, 3].map((r) => (
            <button
              key={r}
              onClick={() =>
                onChange({ ...value, rating: value.rating === r ? null : r })
              }
              className={[
                "rounded-app border px-3 py-1 text-sm",
                value.rating === r
                  ? "border-[--color-brand] bg-[--color-brand] text-black"
                  : "border-border bg-surface-2 text-white",
              ].join(" ")}
              aria-pressed={value.rating === r}
            >
              {r}★ & up
            </button>
          ))}
        </div>
      </Section>
    </aside>
  );

  return (
    <>
      {/* Desktop */}
      {DesktopSidebar}

      {/* Mobile drawer (controlled by parent) */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={onCloseMobile}
          />
          <div className="absolute inset-y-0 right-0 w-80 max-w-[85vw] overflow-auto rounded-l-2xl border border-border bg-surface p-4">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-base font-semibold">Filters</h3>
              <button className="btn-secondary" onClick={onCloseMobile}>
                Done
              </button>
            </div>

            {/* Mobile search */}
            <div className="mb-4 flex items-center rounded-app border border-border bg-surface-2 pl-3 pr-2">
              <input
                type="search"
                value={search}
                onChange={(e) => onSearch?.(e.target.value)}
                placeholder="Search products"
                className="w-full bg-transparent px-2 py-1.5 text-sm outline-none placeholder:text-muted"
                spellCheck={false}
              />
            </div>

            {/* Same sections as desktop */}
            <MobileSection title="Categories">
              <ul className="space-y-2">
                {facets.categories.map((c) => (
                  <li key={c}>
                    <label className="flex cursor-pointer items-center gap-2 text-sm">
                      <input
                        type="checkbox"
                        className="accent-[--color-brand]"
                        checked={value.categories.includes(c)}
                        onChange={() => toggleSet("categories", c)}
                      />
                      {c}
                    </label>
                  </li>
                ))}
              </ul>
            </MobileSection>

            <MobileSection title="Brands">
              <ul className="space-y-2">
                {facets.brands.map((b) => (
                  <li key={b}>
                    <label className="flex cursor-pointer items-center gap-2 text-sm">
                      <input
                        type="checkbox"
                        className="accent-[--color-brand]"
                        checked={value.brands.includes(b)}
                        onChange={() => toggleSet("brands", b)}
                      />
                      {b}
                    </label>
                  </li>
                ))}
              </ul>
            </MobileSection>

            <MobileSection title="Price">
              <ul className="space-y-2">
                {facets.priceRanges.map((r) => (
                  <li key={r.id}>
                    <label className="flex cursor-pointer items-center gap-2 text-sm">
                      <input
                        type="radio"
                        name="price-m"
                        className="accent-[--color-brand]"
                        checked={value.price === r.id}
                        onChange={() => setPrice(r.id)}
                      />
                      {r.label}
                    </label>
                  </li>
                ))}
                <li>
                  <label className="flex cursor-pointer items-center gap-2 text-sm">
                    <input
                      type="radio"
                      name="price-m"
                      className="accent-[--color-brand]"
                      checked={value.price === null}
                      onChange={() => setPrice(null)}
                    />
                    Any
                  </label>
                </li>
              </ul>
            </MobileSection>

            <MobileSection title="Rating">
              <div className="flex gap-2">
                {[5, 4, 3].map((r) => (
                  <button
                    key={r}
                    onClick={() =>
                      onChange({
                        ...value,
                        rating: value.rating === r ? null : r,
                      })
                    }
                    className={[
                      "rounded-app border px-3 py-1 text-sm",
                      value.rating === r
                        ? "border-[--color-brand] bg-[--color-brand] text-black"
                        : "border-border bg-surface-2 text-white",
                    ].join(" ")}
                    aria-pressed={value.rating === r}
                  >
                    {r}★ & up
                  </button>
                ))}
              </div>
            </MobileSection>

            <div className="mt-4">
              <button
                className="text-sm text-muted hover:text-fg"
                onClick={clearAll}
              >
                Clear all
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function Section({ title, children }) {
  return (
    <div className="mb-6">
      <h4 className="mb-2 text-sm font-semibold text-white/80">{title}</h4>
      {children}
    </div>
  );
}
function MobileSection({ title, children }) {
  return (
    <div className="mb-6">
      <h4 className="mb-2 text-sm font-semibold">{title}</h4>
      {children}
    </div>
  );
}
