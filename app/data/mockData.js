// app/data/mockData.js

const mockData = {
  slides: [
    {
      id: "s1",
      image: "https://picsum.photos/1200/500?random=1",
      alt: "Promo 1",
      href: "/products/featured-1",
      headline: "Join the Republic",
      subline: "Pro gear for serious gamers",
    },
    {
      id: "s2",
      image: "https://picsum.photos/1200/500?random=2",
      alt: "Promo 2",
      href: "/products/featured-2",
      headline: "Feel every click",
      subline: "Hot-swap mechanical keyboards",
    },
    {
      id: "s3",
      image: "https://picsum.photos/1200/500?random=3",
      alt: "Promo 3",
      href: "/products/featured-3",
      headline: "Hear the win",
      subline: "7.1 surround headsets",
    },
    {
      id: "s4",
      image: "https://picsum.photos/1200/500?random=4",
      alt: "Promo 4",
      href: "/products/featured-4",
      headline: "Frames for days",
      subline: "Latest-gen GPUs",
    },
  ],

  promo: {
    title: "Build a PC",
    body: "Build your own battle machine",
    href: "/pc-builder",
    cta: "Start your journey",
    image: "https://picsum.photos/600/600?random=5",
  },

  categories: [
    {
      id: "c1",
      href: "/category/keyboards",
      label: "Keyboards",
      img: "https://picsum.photos/400/300?random=6",
    },
    {
      id: "c2",
      href: "/category/mice",
      label: "Mice",
      img: "https://picsum.photos/400/300?random=7",
    },
    {
      id: "c3",
      href: "/category/headsets",
      label: "Headsets",
      img: "https://picsum.photos/400/300?random=8",
    },
    {
      id: "c4",
      href: "/category/monitors",
      label: "Monitors",
      img: "https://picsum.photos/400/300?random=9",
    },
  ],

  featured: [
    {
      id: "f1",
      name: "Product 1",
      price: "₹9,999",
      img: "https://picsum.photos/400/400?random=10",
    },
    {
      id: "f2",
      name: "Product 2",
      price: "₹7,499",
      img: "https://picsum.photos/400/400?random=11",
    },
    {
      id: "f3",
      name: "Product 3",
      price: "₹12,999",
      img: "https://picsum.photos/400/400?random=12",
    },
    {
      id: "f4",
      name: "Product 4",
      price: "₹5,999",
      img: "https://picsum.photos/400/400?random=13",
    },
  ],
  mainCategories: [
    {
      id: "mc1",
      label: "Refurbished Laptops",
      href: "/refurbished",
      type: "image",
      src: "https://picsum.photos/1200/700?random=21",
    },
    {
      id: "mc2",
      label: "Gaming",
      href: "/gaming",
      type: "image",
      src: "https://picsum.photos/1200/700?random=22",
    },
    {
      id: "mc3",
      label: "Professional",
      href: "/professional",
      // you can switch to "video" later; image for now:
      type: "image",
      src: "https://picsum.photos/1200/700?random=23",
      // example for video later:
      // type: "video",
      // src: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
      // poster: "https://picsum.photos/1200/700?random=23"
    },
  ],
  shopPeripherals: {
    filters: ["Best sellers", "Under 999", "Under 1,999", "Under 4,999"],
    banner: {
      id: "banner1",
      label: "Hyper X",
      href: "/hyperx",
      img: "https://picsum.photos/800/600?random=31",
    },
    products: [
      {
        id: "p1",
        name: "Mouse X",
        price: "₹999",
        img: "https://picsum.photos/400/400?random=41",
      },
      {
        id: "p2",
        name: "Keyboard Z",
        price: "₹1,499",
        img: "https://picsum.photos/400/400?random=42",
      },
      {
        id: "p3",
        name: "Headset A",
        price: "₹2,499",
        img: "https://picsum.photos/400/400?random=43",
      },
      {
        id: "p4",
        name: "Mousepad B",
        price: "₹499",
        img: "https://picsum.photos/400/400?random=44",
      },
      {
        id: "p5",
        name: "Mousepad B",
        price: "₹499",
        img: "https://picsum.photos/400/400?random=44",
      },
      {
        id: "p6",
        name: "Mousepad B",
        price: "₹499",
        img: "https://picsum.photos/400/400?random=44",
      },
      {
        id: "p7",
        name: "Mousepad B",
        price: "₹499",
        img: "https://picsum.photos/400/400?random=44",
      },
      // …more products
    ],
  },
  shopBy: {
    categories: [
      {
        id: "cat-gpu",
        label: "Graphics Cards",
        href: "/category/gpu",
        img: "https://picsum.photos/400/400?random=201",
      },
      {
        id: "cat-cpu",
        label: "Processors",
        href: "/category/cpu",
        img: "https://picsum.photos/400/400?random=202",
      },
      {
        id: "cat-mobo",
        label: "Motherboards",
        href: "/category/motherboards",
        img: "https://picsum.photos/400/400?random=203",
      },
      {
        id: "cat-ram",
        label: "Memory",
        href: "/category/ram",
        img: "https://picsum.photos/400/400?random=204",
      },
      {
        id: "cat-psu",
        label: "Power Supplies",
        href: "/category/psu",
        img: "https://picsum.photos/400/400?random=205",
      },
      // add more as needed
    ],
    brands: [
      {
        id: "br-asus",
        label: "ASUS",
        href: "/brand/asus",
        img: "https://picsum.photos/400/400?random=211",
      },
      {
        id: "br-msi",
        label: "MSI",
        href: "/brand/msi",
        img: "https://picsum.photos/400/400?random=212",
      },
      {
        id: "br-gig",
        label: "Gigabyte",
        href: "/brand/gigabyte",
        img: "https://picsum.photos/400/400?random=213",
      },
      {
        id: "br-len",
        label: "Lenovo",
        href: "/brand/lenovo",
        img: "https://picsum.photos/400/400?random=214",
      },
      {
        id: "br-logi",
        label: "Logitech",
        href: "/brand/logitech",
        img: "https://picsum.photos/400/400?random=215",
      },
    ],
  },
  testimonials: {
    title: "A brand you can trust",
    subtitle: "Over 10 years selling PC parts",
    items: [
      {
        id: "t1",
        title: "Great service & fast delivery",
        body: "Item arrived earlier than expected and the team helped me choose the right GPU.",
        rating: 5,
        reviewer: {
          name: "Ananya Gupta",
          avatar: "https://picsum.photos/64?random=301",
        },
        date: "2025-07-12",
      },
      {
        id: "t2",
        title: "Solid packing",
        body: "Everything was well packed and works flawlessly. Highly recommend.",
        rating: 4,
        reviewer: {
          name: "Rahul Verma",
          avatar: "https://picsum.photos/64?random=302",
        },
        date: "2025-07-05",
      },
      {
        id: "t3",
        title: "Support was super helpful",
        body: "Warranty claim processed in 2 days. Great experience overall.",
        rating: 5,
        reviewer: {
          name: "Ishita Rao",
          avatar: "https://picsum.photos/64?random=303",
        },
        date: "2025-06-29",
      },
    ],
  },
};

export default mockData;
