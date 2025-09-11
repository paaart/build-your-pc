"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useCart } from "@/app/lib/cart";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");
  const pathname = usePathname();
  const { itemsCount, openCart } = useCart();

  const links = [
    { href: "/bestsellers", label: "Bestsellers" },
    { href: "/refurbished", label: "Refurbished Laptops" },
    { href: "/pc-builder", label: "Custom PC Builder" },
    { href: "/products", label: "All Products" },
    { href: "/help", label: "Help & Support" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-surface backdrop-blur">
      <div className="flex h-14 items-center justify-between p-4">
        <Link
          href="/"
          className="flex items-center gap-2 shrink-0"
          onClick={() => setMenuOpen(false)}
        >
          <Image src="/logo.png" alt="Brand" width={100} height={32} priority />
        </Link>

        <nav
          aria-label="Primary"
          className="hidden min-w-0 lg:block lg:max-w-[52rem]"
        >
          <ul className="flex items-center gap-4 overflow-x-auto whitespace-nowrap pr-2">
            {links.map(({ href, label }) => {
              const active = pathname?.startsWith(href);
              return (
                <li key={href} className="shrink-0">
                  <Link
                    href={href}
                    className={[
                      "relative px-1 py-1 text-sm transition-colors outline-none",
                      active
                        ? "text-fg font-medium"
                        : "text-muted hover:text-fg",
                    ].join(" ")}
                  >
                    {label}
                    {active && (
                      <span className="absolute -bottom-1 left-0 h-[2px] w-full bg-brand rounded-full" />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <form action="/search" className="hidden lg:flex items-center gap-2">
            <input
              type="text"
              name="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search here"
              className="rounded-app border border-border bg-surface-2 px-3 py-1.5 text-sm placeholder:text-muted"
            />
          </form>

          <Link
            href="/signin"
            className="btn-secondary hidden sm:inline-flex h-9"
          >
            Sign in
          </Link>

          <button
            onClick={() => {
              console.log("clicked");
              openCart();
            }}
            className="relative inline-flex h-9 items-center gap-2 rounded-lg bg-[#ffa62b] px-3 text-sm font-medium text-black"
            aria-label="Cart"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="currentColor"
                d="M7 4h-2l-1 2H1v2h2l3.6 7.59l-1.35 2.45A1.994 1.994 0 0 0 6 20h12v-2H6.42a.25.25 0 0 1-.22-.37L7.1 15h7.45a2 2 0 0 0 1.79-1.11l3.58-6.49A1 1 0 0 0 19 6H7.42l-.7-2Z"
              />
            </svg>
            Cart
            {itemsCount > 0 && (
              <span className="absolute -right-2 -top-2 rounded-full bg-black px-1.5 text-[10px] text-white">
                {itemsCount}
              </span>
            )}
          </button>

          <button
            className="inline-flex h-9 w-9 items-center justify-center rounded-app border border-border lg:hidden"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <svg width="18" height="18" viewBox="0 0 24 24">
              <path
                fill="currentColor"
                d="M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z"
              />
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="lg:hidden border-t border-border bg-surface">
          <div className="p-4">
            <form action="/search" className="flex items-center gap-2">
              <input
                type="text"
                name="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search here"
                className="w-full rounded-app border border-border bg-surface-2 px-3 py-2 text-sm placeholder:text-muted"
              />
              <button type="submit" className="btn-secondary">
                Search
              </button>
            </form>

            <nav aria-label="Mobile primary" className="mt-4">
              <ul className="grid gap-1 text-sm">
                {links.map(({ href, label }) => {
                  const active = pathname?.startsWith(href);
                  return (
                    <li key={href}>
                      <Link
                        href={href}
                        onClick={() => setMenuOpen(false)}
                        className={[
                          "block rounded-app px-3 py-2",
                          active
                            ? "bg-surface-2 text-fg"
                            : "text-muted hover:bg-surface-2 hover:text-fg",
                        ].join(" ")}
                      >
                        {label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="mt-4">
              <Link
                href="/signin"
                onClick={() => setMenuOpen(false)}
                className="btn-secondary w-full"
              >
                Sign in
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
