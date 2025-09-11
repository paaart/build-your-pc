// app/products/[slug]/page.js
import { getProductBySlug } from "@/app/data/catalogAdapter";
import ProductGallery from "@/components/ProductGallery";
import ProductInfo from "@/components/ProductInfo";
import ProductTabs from "@/components/ProductTabs";
import Link from "next/link";

export const dynamic = "force-static";

export default async function ProductPage({ params }) {
  const product = await getProductBySlug(params.slug);

  if (!product) {
    return (
      <main className="px-4 py-10">
        <h1 className="text-xl font-semibold">Product not found</h1>
        <p className="text-sm text-muted mt-2">Slug: {params.slug}</p>
      </main>
    );
  }

  // Build gallery array for ProductGallery
  const media = (product.images || []).map((src, i) => ({
    id: `img-${i}`,
    type: "image",
    src,
    alt: product.title,
  }));

  // Map to ProductInfo data
  const info = {
    name: product.title,
    brand: product.brand,
    sku: product.sku,
    inStock: product.inStock,
    price: product.priceMin,
    rating: 4.6,
    reviewsCount: 86,
    highlights: product.highlights?.length
      ? product.highlights
      : ["Great value", "Fast shipping", "1-year warranty"],
    description: product.descriptionLong || product.descriptionShort || "",
  };

  const specs = [
    ["Brand", product.brand || "—"],
    ["SKU", product.sku || "—"],
    ["Returns", product.returnable ? "Yes" : "No"],
  ];

  return (
    <main id="main" className="px-4 py-6 space-y-6">
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <ol className="flex flex-wrap items-center gap-1">
          <li>
            <Link href="/" className="hover:underline">
              Home
            </Link>
          </li>
          <li>›</li>
          <li>
            <Link
              href={`/category/${(
                product.categories?.[0] || "products"
              ).toLowerCase()}`}
              className="hover:underline"
            >
              {product.categories?.[0] || "Products"}
            </Link>
          </li>
          <li>›</li>
          <li aria-current="page" className="text-white/90">
            {product.title}
          </li>
        </ol>
      </nav>

      <div className="grid gap-6 md:grid-cols-2">
        <ProductGallery media={media} />
        <ProductInfo product={info} />
      </div>

      <ProductTabs product={{ description: info.description, specs }} />
    </main>
  );
}
