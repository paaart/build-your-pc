// app/data/plpData.js
const plpData = {
  heroMedia: [
    {
      id: "m1",
      type: "image",
      src: "https://picsum.photos/1200/800?random=501",
      alt: "Refurbished laptops",
      href: "/refurbished",
      label: "Refurbished",
    },
    {
      id: "m2",
      type: "image",
      src: "https://picsum.photos/1200/800?random=502",
      alt: "Gaming gear",
      href: "/gaming",
      label: "Gaming",
    },
    {
      id: "m3",
      type: "video",
      src: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
      poster: "https://picsum.photos/1200/800?random=503",
      alt: "Build your PC",
      href: "/pc-builder",
      label: "Build a PC",
    },
    {
      id: "m4",
      type: "image",
      src: "https://picsum.photos/1200/800?random=504",
      alt: "Professional",
      href: "/professional",
      label: "Professional",
    },
  ],
  facets: {
    categories: ["Laptops", "Keyboards", "Mice", "Headsets", "Monitors"],
    brands: ["ASUS", "MSI", "Logitech", "Lenovo", "Dell"],
    priceRanges: [
      { id: "u1000", label: "Under ₹1,000", min: 0, max: 1000 },
      { id: "u3000", label: "Under ₹3,000", min: 0, max: 3000 },
      { id: "u5000", label: "Under ₹5,000", min: 0, max: 5000 },
      { id: "a5000", label: "₹5,000+", min: 5000, max: Infinity },
    ],
  },

  // Simple product mock (add more as needed)
  products: Array.from({ length: 36 }).map((_, i) => {
    const cat = ["Laptops", "Keyboards", "Mice", "Headsets", "Monitors"][i % 5];
    const brand = ["ASUS", "MSI", "Logitech", "Lenovo", "Dell"][i % 5];
    const priceNum = [899, 1299, 2499, 4999, 7999][i % 5];
    const rating = [3, 4, 5][i % 3];
    return {
      id: `prd-${i + 1}`,
      name: `${brand} ${cat} ${i + 1}`,
      category: cat,
      brand,
      price: `₹${priceNum.toLocaleString("en-IN")}`,
      priceNum,
      rating,
      img: `https://picsum.photos/seed/plp${i}/800/800`,
    };
  }),
};

export default plpData;
