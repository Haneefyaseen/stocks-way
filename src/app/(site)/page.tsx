import { CTASection } from "@/components/home/CTASection";
import { FeaturedStocks } from "@/components/home/FeaturedStocks";
import { Features } from "@/components/home/Features";
import { Hero } from "@/components/home/Hero";
import { getStocks } from "@/lib/stocks";

export default async function Home() {
  const stocks = await getStocks();

  return (
    <>
      <Hero />
      <Features />
      <FeaturedStocks stocks={stocks} />
      <CTASection />
    </>
  );
}
