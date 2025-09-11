// components/ProductGallery.js
"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";

export default function ProductGallery({ media = [] }) {
  const [active, setActive] = useState(0);
  const main = media[active];

  const videoRef = useRef(null);

  // Reset video when switching
  useEffect(() => {
    if (videoRef.current) {
      try {
        videoRef.current.pause();
        videoRef.current.currentTime = 0;
      } catch {}
    }
  }, [active]);

  function select(i) {
    setActive(i);
  }

  function onKeySelect(e, i) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setActive(i);
    }
  }

  return (
    <div className="grid grid-cols-1 gap-3 md:grid-cols-[92px_1fr]">
      {/* Thumbnails */}
      <ul
        role="listbox"
        aria-label="Product media"
        className="flex gap-2 overflow-x-auto md:max-h-[600px] md:flex-col md:overflow-y-auto md:pr-1"
      >
        {media.map((m, i) => {
          const isActive = i === active;
          return (
            <li key={m.id ?? i}>
              <button
                role="option"
                aria-selected={isActive}
                onClick={() => select(i)}
                onMouseEnter={() => select(i)} // hover preview
                onFocus={() => select(i)}
                onKeyDown={(e) => onKeySelect(e, i)}
                className={[
                  "group relative block aspect-square w-[84px] overflow-hidden rounded-app border transition-colors md:w-[92px]",
                  isActive
                    ? "border-[--color-brand]"
                    : "border-border hover:border-white/40",
                ].join(" ")}
                aria-label={m.alt || `Media ${i + 1}`}
              >
                {m.type === "video" ? (
                  <ThumbVideo poster={m.poster} />
                ) : (
                  <Image
                    src={m.src}
                    alt={m.alt ?? ""}
                    fill
                    sizes="92px"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                )}
              </button>
            </li>
          );
        })}
      </ul>

      {/* Main viewer */}
      <div className="relative aspect-square w-full overflow-hidden rounded-app border border-border bg-surface">
        {main?.type === "video" ? (
          <video
            ref={videoRef}
            className="absolute inset-0 h-full w-full object-cover"
            src={main.src}
            poster={main.poster}
            controls
            playsInline
          />
        ) : (
          <Image
            src={main?.src || ""}
            alt={main?.alt || ""}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-contain md:object-cover"
          />
        )}
      </div>
    </div>
  );
}

function ThumbVideo({ poster }) {
  return (
    <div className="relative h-full w-full">
      {poster ? (
        <Image src={poster} alt="" fill sizes="92px" className="object-cover" />
      ) : (
        <div className="h-full w-full bg-black/20" />
      )}
      <span className="absolute right-1 top-1 grid h-6 w-6 place-items-center rounded-full bg-black/70 text-white text-xs">
        ▶
      </span>
    </div>
  );
}
