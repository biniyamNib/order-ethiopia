import FeaturedProducts from "./_components/featured-products";
import FlashSale from "./_components/flash-sale";
import Hero from "./_components/hero";

const Landing = () => {
  return (
    <main className="min-h-screen bg-background">
      <Hero />
      <FlashSale />
      <FeaturedProducts />
    </main>
  );
};

export default Landing;
