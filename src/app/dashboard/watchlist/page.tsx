import Link from "next/link";
import { StockCard } from "@/components/stocks/StockCard";
import { getStocks } from "@/lib/stocks";

export const metadata = {
  title: "Portfolio",
};

export default async function WatchlistPage() {
  const stocks = await getStocks();
  const watchlist = stocks.slice(0, 6);

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-lg font-semibold text-white">Portfolio</h1>
          <p className="mt-1 text-sm text-zinc-500">
            {watchlist.length} holdings in your portfolio.
          </p>
        </div>
        <Link
          href="/dashboard/stocks"
          className="inline-flex items-center justify-center rounded-lg bg-cyan-500 px-5 py-2.5 text-xs font-semibold text-[#0c0e14] transition hover:bg-cyan-400"
        >
          + Add New Stock
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {watchlist.map((stock, i) => (
          <StockCard key={stock.symbol} stock={stock} index={i} />
        ))}
      </div>
    </div>
  );
}
