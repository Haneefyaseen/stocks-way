import Link from "next/link";
import type { Stock } from "@/lib/types";
import { formatChange, formatPrice } from "@/lib/format";

type StockCardProps = {
  stock: Stock;
  index?: number;
};

export function StockCard({ stock, index = 0 }: StockCardProps) {
  const isPositive = stock.changePercent >= 0;

  return (
    <Link
      href={`/stocks/${stock.symbol}`}
      className="group animate-fade-up block rounded-2xl border border-white/10 bg-white/3 p-6 backdrop-blur-sm transition-all hover:border-emerald-500/30 hover:bg-white/[0.06] hover:shadow-xl hover:shadow-emerald-500/5"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-lg bg-emerald-500/10 px-2.5 py-1 text-xs font-bold tracking-wider text-emerald-400">
              {stock.symbol}
            </span>
            <span className="text-xs text-zinc-600">{stock.sector}</span>
          </div>
          <h3 className="mt-3 text-base font-semibold text-white group-hover:text-emerald-300 transition-colors">
            {stock.companyName}
          </h3>
        </div>
        <span
          className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
            isPositive
              ? "bg-emerald-500/15 text-emerald-400"
              : "bg-red-500/15 text-red-400"
          }`}
        >
          {formatChange(stock.changePercent)}
        </span>
      </div>

      <div className="mt-5 flex items-end justify-between">
        <div>
          <p className="text-2xl font-bold text-white">{formatPrice(stock.currentPrice)}</p>
          <p className="mt-1 text-xs text-zinc-600">Market Cap: {stock.marketCap}</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-zinc-500">6M Target</p>
          <p className="text-sm font-semibold text-cyan-400">
            {formatPrice(stock.forecast.targetPrice)}
          </p>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2">
        <span
          className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium capitalize ${
            stock.forecast.trend === "bullish"
              ? "bg-emerald-500/10 text-emerald-400"
              : stock.forecast.trend === "bearish"
                ? "bg-red-500/10 text-red-400"
                : "bg-zinc-500/10 text-zinc-400"
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-current" />
          {stock.forecast.trend}
        </span>
        <span className="text-xs text-zinc-600">
          {stock.forecast.confidence}% confidence
        </span>
      </div>
    </Link>
  );
}
