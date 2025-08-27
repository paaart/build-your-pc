import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-border bg-surface text-fg">
      <section className="w-full px-4 md:px-8 py-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              icon: "🚚",
              title: "Fast shipping",
              body: "Across India with real-time tracking.",
            },
            {
              icon: "↩️",
              title: "Easy returns",
              body: "Hassle-free, quick support.",
            },
            {
              icon: "💸",
              title: "Bulk discounts",
              body: "Contact us for corporate orders.",
            },
          ].map((b, i) => (
            <div
              key={i}
              className="flex items-start gap-3 rounded-app border border-border bg-surface-2 p-4"
            >
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-app bg-bg/10 text-lg">
                <span aria-hidden>{b.icon}</span>
              </div>
              <div className="min-w-0">
                <h3 className="text-base font-semibold text-fg">{b.title}</h3>
                <p className="text-sm text-muted">{b.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="flex w-full flex-col gap-10 border-t border-border px-4 py-8 md:flex-row md:justify-between md:px-8">
        <div className="space-y-3 max-w-xs">
          <Link href="/" className="flex items-center gap-2">
            <Image src="/logo.png" alt="Brand logo" width={100} height={32} />
          </Link>
          <p className="text-sm text-muted">
            A brand you can trust. Over 10 years selling PC parts.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8 text-sm sm:grid-cols-3">
          <div>
            <h4 className="mb-3 font-semibold uppercase tracking-wide text-muted">
              Shop
            </h4>
            <ul className="space-y-2">
              <li>
                <Link className="hover:underline" href="/category/keyboards">
                  Keyboards
                </Link>
              </li>
              <li>
                <Link className="hover:underline" href="/category/mice">
                  Mice
                </Link>
              </li>
              <li>
                <Link className="hover:underline" href="/category/laptops">
                  Laptops
                </Link>
              </li>
              <li>
                <Link className="hover:underline" href="/products">
                  All products
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3 font-semibold uppercase tracking-wide text-muted">
              Support
            </h4>
            <ul className="space-y-2">
              <li>
                <Link className="hover:underline" href="/help">
                  Help &amp; Support
                </Link>
              </li>
              <li>
                <Link className="hover:underline" href="/policies">
                  Shipping &amp; Returns
                </Link>
              </li>
              <li>
                <Link className="hover:underline" href="/warranty">
                  Warranty
                </Link>
              </li>
              <li>
                <Link className="hover:underline" href="/contact">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3 font-semibold uppercase tracking-wide text-muted">
              Company
            </h4>
            <ul className="space-y-2">
              <li>
                <Link className="hover:underline" href="/about">
                  About
                </Link>
              </li>
              <li>
                <Link className="hover:underline" href="/careers">
                  Careers
                </Link>
              </li>
              <li>
                <Link className="hover:underline" href="/privacy">
                  Privacy
                </Link>
              </li>
              <li>
                <Link className="hover:underline" href="/terms">
                  Terms
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <div className="border-t border-border">
        <div className="flex flex-col items-center justify-between gap-3 px-4 py-6 text-xs text-muted md:flex-row md:px-8">
          <p>
            © {new Date().getFullYear()} Your PC parts. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
