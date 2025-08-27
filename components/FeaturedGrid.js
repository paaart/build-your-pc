// components/FeaturedGrid.js
import Link from "next/link";
import Image from "next/image";

export default function FeaturedGrid({
  title = "Bestsellers",
  items = [], // [{ id, name, price, img }]
  viewAllHref = "/bestsellers",
  className = "",
}) {
  return (
    <section className={`w-full px-4 ${className}`}>
      <div className="rounded-app border border-border bg-surface p-5">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold">{title}</h2>
          {viewAllHref && (
            <Link href={viewAllHref} className="btn-secondary">
              View all
            </Link>
          )}
        </div>

        <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="group relative overflow-hidden rounded-app border border-border bg-surface-2"
            >
              <div className="relative aspect-square w-full">
                <Image
                  src={item.img}
                  alt={item.name}
                  fill
                  sizes="(min-width: 768px) 25vw, 50vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 transition-opacity group-hover:opacity-100" />
                <div className="absolute bottom-3 left-3 right-3 text-white drop-shadow">
                  <div className="font-medium">{item.name}</div>
                  <div className="text-sm">{item.price}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
