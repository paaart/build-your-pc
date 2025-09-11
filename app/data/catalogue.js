// app/data/catalog.js
import plpData from "@/app/data/plpData"; // your existing PLP mock

// Find a product by id from the PLP mock
export function getProductById(id) {
  const p = plpData.products.find((x) => x.id === id);
  if (!p) return null;

  // Build a minimal PDP-ready object from PLP fields
  return {
    id: p.id,
    slug: p.id, // we use id as slug
    name: p.name,
    brand: p.brand,
    category: p.category,
    priceNum: p.priceNum,
    price: p.price,
    rating: p.rating || 4,
    reviewsCount: 0,

    // Mock a gallery: start with the product image + 2 fallbacks
    images: [
      { id: "main", type: "image", src: p.img, alt: p.name },
      {
        id: "alt1",
        type: "image",
        src: "https://picsum.photos/seed/alt1/1200/1200",
        alt: `${p.name} alt 1`,
      },
      {
        id: "alt2",
        type: "image",
        src: "https://picsum.photos/seed/alt2/1200/1200",
        alt: `${p.name} alt 2`,
      },
    ],

    inStock: true,
    sku: `SKU-${p.id}`,
    highlights: ["Great value", "Top seller", "1-year warranty"],
    description: "Mock description for testing. Replace with API data later.",
    specs: [
      ["Brand", p.brand],
      ["Category", p.category],
      ["Model", p.name],
    ],
  };
}
