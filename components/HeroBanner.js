"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import mockData from "../app/data/MockData";

const AUTOPLAY_MS = 4500;

export default function HeroBanner() {
  const { slides, promo } = mockData;
  const [index, setIndex] = useState(0);
  const timerRef = useRef(null);
  const isHovering = useRef(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    function start() {
      clear();
      timerRef.current = setInterval(() => {
        if (!isHovering.current) {
          setIndex((i) => (i + 1) % slides.length);
        }
      }, AUTOPLAY_MS);
    }
    function clear() {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    start();
    return clear;
  }, [slides.length]);

  function go(to) {
    const n = slides.length;
    setIndex((to + n) % n);
  }

  return (
    <section className="p-4" aria-label="Featured banners">
      <div className="grid gap-4 grid-cols-1 md:grid-cols-3">
        <div
          className="relative h-[220px] sm:h-[280px] md:h-[400px] md:col-span-2 overflow-hidden rounded-app border border-border bg-surface"
          onMouseEnter={() => (isHovering.current = true)}
          onMouseLeave={() => (isHovering.current = false)}
          role="region"
          aria-roledescription="carousel"
          aria-label="Sponsored products"
        >
          {slides.map((s, i) => (
            <Slide
              key={s.id ?? i}
              active={i === index}
              href={s.href}
              image={s.image}
              alt={s.alt}
              headline={s.headline}
              subline={s.subline}
            />
          ))}

          {slides.length > 1 && (
            <>
              <button
                type="button"
                className="absolute left-2 top-1/2 -translate-y-1/2 rounded-app bg-surface/80 p-2 text-fg border border-border hover:bg-surface-2"
                onClick={() => go(index - 1)}
                aria-label="Previous slide"
              >
                <svg width="18" height="18" viewBox="0 0 24 24">
                  <path
                    fill="currentColor"
                    d="M15.41 7.41 14 6l-6 6 6 6 1.41-1.41L10.83 12z"
                  />
                </svg>
              </button>
              <button
                type="button"
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-app bg-surface/80 p-2 text-fg border border-border hover:bg-surface-2"
                onClick={() => go(index + 1)}
                aria-label="Next slide"
              >
                <svg width="18" height="18" viewBox="0 0 24 24">
                  <path
                    fill="currentColor"
                    d="M8.59 16.59 10 18l6-6-6-6-1.41 1.41L13.17 12z"
                  />
                </svg>
              </button>
            </>
          )}

          {slides.length > 1 && (
            <div className="absolute bottom-2 left-0 right-0 flex items-center justify-center gap-2">
              {slides.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  className={`h-2 w-6 rounded-full border border-border ${
                    i === index ? "bg-brand" : "bg-surface-2"
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                  aria-current={i === index ? "true" : undefined}
                  onClick={() => go(i)}
                />
              ))}
            </div>
          )}
        </div>

        <aside className="rounded-app border border-border bg-surface p-4  flex flex-col">
          <h3 className="text-base font-semibold">{promo.title}</h3>
          <p className="mt-1 text-sm text-muted">{promo.body}</p>

          <div className="relative flex-1 mt-4 rounded-app border border-border overflow-hidden">
            <Image
              src={promo.image}
              alt=""
              fill
              sizes="(min-width: 768px) 33vw, 100vw"
              className="object-cover"
            />
          </div>

          <Link
            href={promo.href}
            className="btn-primary mt-4 inline-flex gap-2"
          >
            {promo.cta}
          </Link>
        </aside>
      </div>
    </section>
  );
}

function Slide({ active, href, image, alt, headline, subline }) {
  return (
    <Link
      href={href ?? "#"}
      className={[
        "absolute inset-0 transition-opacity duration-500",
        active ? "opacity-100" : "opacity-0 pointer-events-none",
      ].join(" ")}
      tabIndex={active ? 0 : -1}
    >
      <Image
        src={image}
        alt={alt ?? ""}
        fill
        sizes="(min-width: 1024px) 66vw, 100vw"
        className="object-cover"
        priority={active}
      />
      {(headline || subline) && (
        <div className="absolute left-4 bottom-4 rounded-app bg-black/40 p-3 backdrop-blur">
          {headline && (
            <div className="text-fg text-base md:text-lg font-semibold">
              {headline}
            </div>
          )}
          {subline && <div className="text-muted text-sm">{subline}</div>}
        </div>
      )}
    </Link>
  );
}
