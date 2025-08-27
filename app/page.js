import HeroBanner from "@/components/HeroBanner";
import FeaturedGrid from "@/components/FeaturedGrid";
import mockData from "./data/MockData"; // keep your current casing for now
import MainCategories from "@/components/MainCategory";
import ShopPeripherals from "@/components/ShopPeripherals";
import ShopBy from "@/components/ShopBy";
import Testimonials from "@/components/Testimonials";

export default function Page() {
  const {
    slides,
    promo,
    categories,
    featured,
    mainCategories,
    shopPeripherals,
    shopBy,
    testimonials,
  } = mockData;

  return (
    <main id="main" className="space-y-10">
      {/* Hero banner (kept as-is; if yours takes props, pass them) */}
      <HeroBanner slides={slides} promo={promo} />

      <MainCategories items={mainCategories} />

      <ShopPeripherals title="Shop Peripherals" data={shopPeripherals} />

      <ShopBy data={shopBy} />

      <Testimonials data={testimonials} />

      {/* Featured products */}
      <FeaturedGrid
        title="Bestsellers"
        items={featured}
        viewAllHref="/bestsellers"
      />
    </main>
  );
}
