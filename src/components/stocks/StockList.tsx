"use client";

import { useMemo, useState } from "react";
import { StockCard } from "@/components/stocks/StockCard";
import type { Stock } from "@/lib/types";

type StockListProps = {
  stocks: Stock[];
};

export function StockList({ stocks }: StockListProps) {
  const [query, setQuery] = useState("");
  const [sector, setSector] = useState("all");
  const [trend, setTrend] = useState("all");

  const sectors = useMemo(
    () => ["all", ...new Set(stocks.map((s) => s.sector))],
    [stocks],
  );

  const filtered = useMemo(() => {
    return stocks.filter((stock) => {
      const matchesQuery =
        query === "" ||
        stock.symbol.toLowerCase().includes(query.toLowerCase()) ||
        stock.companyName.toLowerCase().includes(query.toLowerCase());
      const matchesSector = sector === "all" || stock.sector === sector;
      const matchesTrend = trend === "all" || stock.forecast.trend === trend;
      return matchesQuery && matchesSector && matchesTrend;
    });
  }, [stocks, query, sector, trend]);

  return (
    <div>
      <div className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/2 p-5 md:flex-row md:items-center">
        <div className="relative flex-1">
          <svg
            viewBox="0 0 24 24"
            className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-500"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="M21 21l-4.35-4.35" strokeLinecap="round" />
          </svg>
          <input
            type="search"
            placeholder="Search by symbol or company..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-white/3 py-3 pl-10 pr-4 text-sm text-white placeholder:text-zinc-600 focus:border-emerald-500/50 focus:outline-none focus:ring-1 focus:ring-emerald-500/30"
          />
        </div>

        <select
          value={sector}
          onChange={(e) => setSector(e.target.value)}
          className="rounded-xl border border-white/10 bg-white/3 px-4 py-3 text-sm text-white focus:border-emerald-500/50 focus:outline-none"
        >
          {sectors.map((s) => (
            <option key={s} value={s} className="bg-[#0a1018]">
              {s === "all" ? "All Sectors" : s}
            </option>
          ))}
        </select>

        <select
          value={trend}
          onChange={(e) => setTrend(e.target.value)}
          className="rounded-xl border border-white/10 bg-white/3 px-4 py-3 text-sm text-white focus:border-emerald-500/50 focus:outline-none"
        >
          <option value="all" className="bg-[#0a1018]">All Trends</option>
          <option value="bullish" className="bg-[#0a1018]">Bullish</option>
          <option value="neutral" className="bg-[#0a1018]">Neutral</option>
          <option value="bearish" className="bg-[#0a1018]">Bearish</option>
        </select>
      </div>

      <p className="mt-4 text-sm text-zinc-500">
        Showing {filtered.length} of {stocks.length} stocks
      </p>

      {filtered.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-white/10 bg-white/2 py-16 text-center">
          <p className="text-zinc-400">No stocks match your filters.</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSector("all");
              setTrend("all");
            }}
            className="mt-4 text-sm font-medium text-emerald-400 hover:text-emerald-300"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((stock, i) => (
            <StockCard key={stock.symbol} stock={stock} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
