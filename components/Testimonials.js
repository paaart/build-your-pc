import Image from "next/image";

function Stars({ value = 5, outOf = 5 }) {
  return (
    <div
      className="flex gap-1 text-white/80"
      aria-label={`${value} out of ${outOf} stars`}
    >
      {Array.from({ length: outOf }).map((_, i) => (
        <svg
          key={i}
          width="16"
          height="16"
          viewBox="0 0 24 24"
          className={
            i < value
              ? "fill-current"
              : "fill-transparent stroke-current opacity-60"
          }
        >
          <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials({ data }) {
  const { title, subtitle, items = [] } = data ?? {};
  return (
    <section className="w-full px-4">
      {/* heading */}
      <div className="text-center">
        {title && <h2 className="text-lg font-semibold">{title}</h2>}
        {subtitle && <p className="mt-1 text-sm text-muted">{subtitle}</p>}
      </div>

      {/* cards */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((t) => (
          <article
            key={t.id}
            className="rounded-app border border-border bg-surface p-5"
            itemScope
            itemType="https://schema.org/Review"
            aria-label={`Review by ${t.reviewer?.name ?? "customer"}`}
          >
            <meta itemProp="itemReviewed" content="Nerdz PC Store" />
            <Stars value={t.rating} />
            <h3 className="mt-3 text-base font-semibold" itemProp="name">
              {t.title}
            </h3>
            <p className="mt-1 text-sm text-white/80" itemProp="reviewBody">
              {t.body}
            </p>

            <div className="mt-4 flex items-center gap-3">
              {/* avatar */}
              <div className="relative h-8 w-8 overflow-hidden rounded-full bg-surface-2">
                {t.reviewer?.avatar && (
                  <Image
                    src={t.reviewer.avatar}
                    alt=""
                    fill
                    sizes="32px"
                    className="object-cover"
                  />
                )}
              </div>
              <div className="text-xs">
                <div
                  className="font-medium"
                  itemProp="author"
                  itemScope
                  itemType="https://schema.org/Person"
                >
                  <span itemProp="name">{t.reviewer?.name}</span>
                </div>
                {t.date && (
                  <time
                    className="text-muted"
                    itemProp="datePublished"
                    dateTime={t.date}
                  >
                    {new Date(t.date).toLocaleDateString()}
                  </time>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
