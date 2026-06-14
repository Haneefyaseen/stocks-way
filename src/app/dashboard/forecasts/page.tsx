import Link from "next/link";
import { formatChange, formatPrice } from "@/lib/format";
import { getStocks } from "@/lib/stocks";

export const metadata = {
  title: "Market Insights",
};

export default async function ForecastsPage() {
  const stocks = await getStocks();

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-lg font-semibold text-white">Market Insights</h1>
        <p className="mt-1 text-sm text-zinc-500">
          AI-powered 6-month price predictions for all tracked stocks.
        </p>
      </div>

      <div className="grid gap-3">
        {stocks.map((stock) => (
          <Link
            key={stock.symbol}
            href={`/stocks/${stock.symbol}`}
            className="flex flex-col gap-4 rounded-2xl border border-white/6 bg-[#1a1d26] p-5 transition hover:border-cyan-500/20 sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <div className="flex items-center gap-2">
                <span className="rounded-lg bg-cyan-500/15 px-2.5 py-1 text-xs font-bold text-cyan-400">
                  {stock.symbol}
                </span>
                <span
                  className={`rounded-full px-2 py-0.5 text-xs font-medium capitalize ${
                    stock.forecast.trend === "bullish"
                      ? "bg-emerald-500/15 text-emerald-400"
                      : stock.forecast.trend === "bearish"
                        ? "bg-red-500/15 text-red-400"
                        : "bg-zinc-500/15 text-zinc-400"
                  }`}
                >
                  {stock.forecast.trend}
                </span>
              </div>
              <p className="mt-2 font-medium text-white">{stock.companyName}</p>
              <p className="mt-1 text-sm text-zinc-500">{stock.forecast.summary}</p>
            </div>
            <div className="flex gap-6 sm:text-right">
              <div>
                <p className="text-xs text-zinc-500">Current</p>
                <p className="font-semibold text-white">{formatPrice(stock.currentPrice)}</p>
                <p className={`text-xs ${stock.changePercent >= 0 ? "text-emerald-400" : "text-red-400"}`}>
                  {formatChange(stock.changePercent)}
                </p>
              </div>
              <div>
                <p className="text-xs text-zinc-500">6M Target</p>
                <p className="font-semibold text-cyan-400">{formatPrice(stock.forecast.targetPrice)}</p>
                <p className="text-xs text-zinc-500">{stock.forecast.confidence}% confidence</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
