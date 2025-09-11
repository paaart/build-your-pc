// app/data/productMock.js
const PDP_PRODUCTS = [
  {
    slug: "immersion-xtreme-pro",
    name: "Immersion Xtreme Pro",
    price: 4999, // INR
    currency: "INR",
    inStock: true,
    rating: 4.6,
    reviewsCount: 128,
    sku: "HX-IXP-01",
    brand: "HyperX",
    category: "Headphones",
    images: [
      {
        id: "i1",
        type: "image",
        src: "https://upload.wikimedia.org/wikipedia/commons/9/9f/HyperX_Cloud_II_gaming_headset.jpg",
        alt: "Immersion Xtreme Pro front",
      },
      {
        id: "i2",
        type: "image",
        src: "https://upload.wikimedia.org/wikipedia/commons/e/ef/HyperX_Cloud_Core_Gaming_Headset.jpg",
        alt: "Side profile",
      },
      {
        id: "i3",
        type: "image",
        src: "https://upload.wikimedia.org/wikipedia/commons/0/05/Logitech_G502_Gaming_Mouse.jpg",
        alt: "Detail shot (placeholder)",
      },
      {
        id: "i4",
        type: "video",
        src: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
        poster:
          "https://upload.wikimedia.org/wikipedia/commons/7/7c/User_with_smile.png",
        alt: "Promo video",
      },
    ],
    highlights: [
      "7.1 virtual surround sound",
      "Detachable noise-cancelling mic",
      "Memory-foam ear cushions",
      "2-year warranty",
    ],
    description: `
        Designed for marathon gaming sessions with plush memory-foam comfort and
        precision-tuned 53mm drivers. Detachable mic with noise-cancellation for
        crystal clear comms.
      `,
    specs: [
      ["Driver size", "53mm"],
      ["Frequency response", "15Hz – 25kHz"],
      ["Connectivity", "3.5mm / USB (DAC)"],
      ["Weight", "320g"],
      ["Warranty", "2 years"],
    ],
  },
];

export function getProductBySlug(slugOrId) {
  return (
    PDP_PRODUCTS.find((p) => p.slug === slugOrId || p.id === slugOrId) || null
  );
}
