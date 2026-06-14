import Link from "next/link";
import { StockCard } from "@/components/stocks/StockCard";
import { FadeIn } from "@/components/ui/FadeIn";
import type { Stock } from "@/lib/types";

type FeaturedStocksProps = {
  stocks: Stock[];
};

export function FeaturedStocks({ stocks }: FeaturedStocksProps) {
  const featured = stocks.slice(0, 6);

  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <FadeIn className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-emerald-400">
              Market Highlights
            </p>
            <h2 className="mt-3 text-3xl font-bold text-white md:text-4xl">
              Trending stocks & forecasts
            </h2>
            <p className="mt-3 max-w-xl text-zinc-400">
              Explore top-performing stocks with the latest AI-generated forecasts
              and confidence ratings.
            </p>
          </div>
          <Link
            href="/stocks"
            className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-400 transition-colors hover:text-emerald-300"
          >
            View all stocks
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </FadeIn>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((stock, i) => (
            <StockCard key={stock.symbol} stock={stock} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
