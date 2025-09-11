// components/CartDrawer.js
"use client";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/app/lib/cart";

export default function CartDrawer() {
  const {
    open,
    closeCart,
    items,
    inc,
    dec,
    remove,
    amountFormatted,
    itemsCount,
  } = useCart();

  return (
    <div
      aria-hidden={!open}
      className={`fixed inset-0 z-[100] text-white ${
        open ? "" : "pointer-events-none"
      }`}
    >
      {/* Backdrop */}
      <div
        onClick={closeCart}
        className={`absolute inset-0 transition-opacity ${
          open ? "opacity-100" : "opacity-0"
        } bg-black/70`}
      />

      {/* Panel */}
      <aside
        role="dialog"
        aria-label="Shopping cart"
        className={`absolute right-0 top-0 h-full w-full max-w-md transform
          bg-black shadow-xl transition-transform
          ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        <header className="flex items-center justify-between border-b border-white/20 p-4">
          <h2 className="text-base font-semibold">Your cart ({itemsCount})</h2>
          <button
            onClick={closeCart}
            aria-label="Close cart"
            className="text-sm"
          >
            ✕
          </button>
        </header>

        <div className="flex h-[calc(100%-9rem)] flex-col">
          <div className="flex-1 overflow-auto p-4 space-y-3">
            {items.length === 0 ? (
              <div className="text-center text-sm">Your cart is empty.</div>
            ) : (
              items.map((it) => (
                <div
                  key={it.id}
                  className="flex gap-3 rounded-app border border-white/20 p-3 bg-black/60"
                >
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-md bg-black/40">
                    {it.img && (
                      <Image
                        src={it.img}
                        alt={it.name}
                        fill
                        className="object-cover"
                        sizes="64px"
                      />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-medium">
                      {it.name}
                    </div>
                    <div className="text-xs">
                      ₹{(it.priceNum ?? 0).toLocaleString("en-IN")}
                    </div>

                    <div className="mt-2 inline-flex items-center gap-2 rounded-app border border-white/20 px-2 py-1">
                      <button
                        onClick={() => dec(it.id)}
                        aria-label="Decrease quantity"
                      >
                        −
                      </button>
                      <span className="w-6 text-center text-sm">
                        {it.qty ?? 1}
                      </span>
                      <button
                        onClick={() => inc(it.id)}
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <button
                    onClick={() => remove(it.id)}
                    className="text-xs"
                    aria-label={`Remove ${it.name}`}
                  >
                    Remove
                  </button>
                </div>
              ))
            )}
          </div>

          <footer className="border-t border-white/20 p-4 space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span>Subtotal</span>
              <span className="font-semibold">{amountFormatted}</span>
            </div>
            <Link
              href="/checkout"
              className="btn-primary block w-full text-center"
              onClick={closeCart}
            >
              Checkout
            </Link>
          </footer>
        </div>
      </aside>
    </div>
  );
}
