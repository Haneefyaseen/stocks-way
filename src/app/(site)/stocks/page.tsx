import { StockList } from "@/components/stocks/StockList";
import { FadeIn } from "@/components/ui/FadeIn";
import { getStocks } from "@/lib/stocks";

export const metadata = {
  title: "Browse Stocks | StocksWay",
  description: "Explore available stocks with live prices and AI-powered forecasts.",
};

export default async function StocksPage() {
  const stocks = await getStocks();

  return (
    <div className="px-6 py-12 md:py-16">
      <div className="mx-auto max-w-7xl">
        <FadeIn>
          <p className="text-sm font-semibold uppercase tracking-wider text-emerald-400">
            Stock Explorer
          </p>
          <h1 className="mt-3 text-3xl font-bold text-white md:text-4xl">
            Available Stocks
          </h1>
          <p className="mt-3 max-w-2xl text-zinc-400">
            Browse our curated list of stocks. Click any card to view detailed
            forecasts, price targets, and analysis.
          </p>
        </FadeIn>

        <div className="mt-10">
          <StockList stocks={stocks} />
        </div>
      </div>
    </div>
  );
}
