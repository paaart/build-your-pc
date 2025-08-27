"use client";
import Link from "next/link";
import Image from "next/image";

export default function MainCategories({ items = [] }) {
  return (
    <section className="w-full px-4">
      <div className="grid gap-4 md:grid-cols-3">
        {items.map((item) => (
          <CategoryTile key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}

function CategoryTile({ item }) {
  const isVideo = item.type === "video";

  return (
    <Link
      href={item.href}
      className="group relative overflow-hidden rounded-app border border-border bg-surface"
    >
      <div className="relative h-52 w-full sm:h-64 md:h-72">
        {/* media */}
        {isVideo ? (
          <video
            className="absolute inset-0 h-full w-full object-cover"
            src={item.src}
            poster={item.poster}
            muted
            loop
            playsInline
            autoPlay
            aria-label={item.label}
          />
        ) : (
          <Image
            src={item.src}
            alt={item.label}
            fill
            sizes="(min-width: 1024px) 33vw, 100vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        )}

        {/* hover darken */}
        <div className="absolute inset-0 bg-black/40 opacity-0 transition-opacity group-hover:opacity-100" />

        {/* label pill */}
        <div className="absolute left-3 bottom-3">
          <div className="absolute left-3 bottom-3">
            <span className="inline-flex items-center gap-2 rounded-app bg-black/60 px-3 py-1.5 text-sm text-white backdrop-blur">
              {item.label}
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                className="opacity-90"
              >
                <path
                  fill="currentColor"
                  d="M10 6l6 6-6 6-1.4-1.4L13.2 12 8.6 7.4 10 6z"
                />
              </svg>
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
