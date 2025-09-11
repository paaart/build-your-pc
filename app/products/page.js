// app/products/page.js
import { getAllProducts } from "../data/catalogAdapter";
import ProductClient from "./ProductClient";
import plpDataHero from "@/app/data/plpData"; // for heroMedia only

export const dynamic = "force-static";

function buildFacets(products) {
  const categories = Array.from(
    new Set(products.map((p) => p.categories?.[0] || "Products"))
  ).sort();

  const brands = Array.from(
    new Set(products.map((p) => p.brand).filter(Boolean))
  ).sort();

  // Price ranges similar to what you used
  const min = Math.min(...products.map((p) => p.priceMin || 0));
  const max = Math.max(...products.map((p) => p.priceMin || 0));

  // keep your familiar buckets; if all items are expensive it's still fine
  const priceRanges = [
    { id: "u1000", label: "Under ₹1,000", min: 0, max: 1000 },
    { id: "u3000", label: "Under ₹3,000", min: 0, max: 3000 },
    { id: "u5000", label: "Under ₹5,000", min: 0, max: 5000 },
    { id: "a5000", label: "₹5,000+", min: 5000, max: Infinity },
  ];

  return { categories, brands, priceRanges };
}

export default async function ProductsPage() {
  const normalized = await getAllProducts(); // from adapter

  // map to the shape your ProductsGrid expects
  const initialProducts = normalized.map((p) => ({
    id: p.slug,
    slug: p.slug,
    name: p.title,
    brand: p.brand,
    category: p.categories?.[0] || "Products",
    priceNum: p.priceMin || 0,
    price:
      p.priceMin != null
        ? `₹${Number(p.priceMin).toLocaleString("en-IN")}`
        : "—",
    rating: 4, // mock for now
    img: p.mainImage,
  }));

  const initialFacets = buildFacets(normalized);
  const heroMedia = plpDataHero.heroMedia || [];

  return (
    <ProductClient
      initialProducts={initialProducts}
      initialFacets={initialFacets}
      heroMedia={heroMedia}
    />
  );
}
