"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef } from "react";

export default function MediaQuad({ items = [] }) {
  // Optional: autoplay videos without sound and pause when offscreen
  const vidsRef = useRef([]);

  useEffect(() => {
    const els = vidsRef.current.filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          const v = e.target;
          if (v.tagName !== "VIDEO") return;
          if (e.isIntersecting) v.play().catch(() => {});
          else v.pause();
        });
      },
      { threshold: 0.25 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);

  return (
    <section className="w-full px-4">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {items.map((m, i) => (
          <Link
            key={m.id ?? i}
            href={m.href ?? "#"}
            className="group relative overflow-hidden rounded-app border border-border bg-surface"
          >
            <div className="relative aspect-[4/3] w-full sm:aspect-[16/9]">
              {m.type === "video" ? (
                <video
                  ref={(el) => (vidsRef.current[i] = el)}
                  className="absolute inset-0 h-full w-full object-cover"
                  src={m.src}
                  poster={m.poster}
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-label={m.alt ?? ""}
                />
              ) : (
                <Image
                  src={m.src}
                  alt={m.alt ?? ""}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  // 2 cols on mobile (~50vw), 4 cols on md+ (~25vw)
                  sizes="(max-width: 768px) 50vw, 25vw"
                  priority={i === 0}
                />
              )}

              {/* hover overlay + label pill */}
              <div className="absolute inset-0 bg-black/30 opacity-0 transition-opacity group-hover:opacity-100" />
              {m.label && (
                <span className="absolute left-2 bottom-2 inline-flex items-center gap-2 rounded-app bg-black/60 px-3 py-1.5 text-sm text-white backdrop-blur">
                  {m.label}
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      fill="currentColor"
                      d="M10 6l6 6-6 6-1.4-1.4L13.2 12 8.6 7.4z"
                    />
                  </svg>
                </span>
              )}

              {/* play icon if video */}
              {m.type === "video" && (
                <div className="pointer-events-none absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-full bg-black/50 text-white">
                  ▶
                </div>
              )}
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
