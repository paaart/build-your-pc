"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function ShopBy({ title = "Shop by", data }) {
  const [tab, setTab] = useState("Categories"); // "Categories" | "Brands"

  const items = tab === "Categories" ? data.categories : data.brands;

  return (
    <section className="w-full px-4">
      {/* Header + tabs */}
      <div className="flex flex-col items-center text-center">
        <h2 className="text-lg font-semibold">{title}</h2>

        <div className="mt-3 inline-flex rounded-full bg-surface p-1">
          {["Categories", "Brands"].map((t) => {
            const active = tab === t;
            return (
              <button
                key={t}
                type="button"
                onClick={() => setTab(t)}
                className={[
                  "rounded-full px-3 py-1 text-sm transition-colors",
                  active ? "bg-surface-2 text-fg" : "text-muted hover:text-fg",
                ].join(" ")}
                aria-pressed={active}
              >
                {t}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tiles */}
      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
        {items.map((it) => (
          <Tile key={it.id} item={it} />
        ))}
      </div>
    </section>
  );
}

function Tile({ item }) {
  return (
    <Link
      href={item.href}
      className="group relative overflow-hidden rounded-app border border-border bg-surface"
    >
      <div className="relative aspect-square w-full">
        <Image
          src={item.img}
          alt={item.label}
          fill
          sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {/* subtle frame */}
        <div className="pointer-events-none absolute inset-0 rounded-app ring-1 ring-inset ring-border/60" />
        {/* hover darken + label */}
        <div className="absolute inset-0 bg-black/25 opacity-0 transition-opacity group-hover:opacity-100" />
        <div className="absolute inset-x-2 bottom-2 rounded-app bg-black/55 px-2 py-1 text-center text-sm text-white backdrop-blur">
          {item.label}
        </div>
      </div>
    </Link>
  );
}
