"use client";
import { useState } from "react";

export default function ProductTabs({ product }) {
  const tabs = ["Description", "Specifications", "Reviews"];
  const [tab, setTab] = useState(tabs[0]);

  return (
    <section className="mt-8">
      <div role="tablist" aria-label="Product details" className="flex gap-2">
        {tabs.map((t) => {
          const active = tab === t;
          return (
            <button
              key={t}
              role="tab"
              aria-selected={active}
              className={[
                "rounded-app border px-3 py-1.5 text-sm",
                active
                  ? "btn-primary"
                  : "border-border bg-surface-2 text-white",
              ].join(" ")}
              onClick={() => setTab(t)}
            >
              {t}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        className="mt-4 rounded-app border border-border bg-surface p-4"
      >
        {tab === "Description" && (
          <div className="prose-invert prose-sm max-w-none">
            <p>{product.description}</p>
          </div>
        )}

        {tab === "Specifications" && (
          <table className="w-full text-sm">
            <tbody>
              {product.specs?.map(([k, v], i) => (
                <tr key={i} className="border-b border-border/60 last:border-0">
                  <th className="w-40 py-2 pr-3 text-left text-white/70">
                    {k}
                  </th>
                  <td className="py-2">{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {tab === "Reviews" && (
          <div className="space-y-2 text-sm text-white/80">
            <p>No reviews yet. Be the first to review.</p>
            <button className="btn-secondary">Write a review</button>
          </div>
        )}
      </div>
    </section>
  );
}
