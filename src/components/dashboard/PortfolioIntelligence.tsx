import Link from "next/link";
import { formatChange, formatPrice } from "@/lib/format";
import {
  buildPortfolio,
  getPortfolioRating,
  getPortfolioValue,
  getRiskScore,
  getSectorAllocation,
} from "@/lib/portfolio";
import type { Stock } from "@/lib/types";

type PortfolioIntelligenceProps = {
  stocks: Stock[];
};

const sectorColors: Record<string, string> = {
  Technology: "#2dd4bf",
  "Financial Services": "#3b82f6",
  "Consumer Cyclical": "#8b5cf6",
  Healthcare: "#22c55e",
  Energy: "#f97316",
  Automotive: "#eab308",
};

export function PortfolioIntelligence({ stocks }: PortfolioIntelligenceProps) {
  const holdings = buildPortfolio(stocks);
  const totalValue = getPortfolioValue(holdings);
  const risk = getRiskScore(holdings);
  const rating = getPortfolioRating(holdings);
  const sectors = getSectorAllocation(holdings);
  const topStocks = holdings.slice(0, 4);

  const forecastMonths = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const baseLine = forecastMonths.map((_, i) => totalValue * (1 + i * 0.012));
  const bullLine = forecastMonths.map((_, i) => totalValue * (1 + i * 0.022));
  const bearLine = forecastMonths.map((_, i) => totalValue * (1 + i * 0.004));

  return (
    <div className="space-y-5">
      {/* Portfolio Overview row */}
      <section className="rounded-2xl border border-white/6 bg-[#1a1d26] p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-sm font-semibold text-white">Portfolio Overview</h2>
          <Link
            href="/dashboard/stocks"
            className="rounded-lg bg-cyan-500 px-4 py-2 text-xs font-semibold text-[#0c0e14] transition hover:bg-cyan-400"
          >
            + Add New Stock
          </Link>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {/* Total Value + gauge */}
          <div className="flex items-center gap-4 rounded-xl border border-white/5 bg-[#23262f] p-4">
            <div className="relative flex h-20 w-20 shrink-0 items-center justify-center">
              <svg viewBox="0 0 80 80" className="h-full w-full -rotate-90">
                <circle cx="40" cy="40" r="34" fill="none" stroke="#2a2d38" strokeWidth="6" />
                <circle
                  cx="40" cy="40" r="34" fill="none" stroke="#2dd4bf" strokeWidth="6"
                  strokeDasharray={`${(rating / 5) * 213} 213`} strokeLinecap="round"
                />
              </svg>
              <span className="absolute text-xl font-bold text-white">{rating}</span>
            </div>
            <div>
              <p className="text-xs text-zinc-500">Total Value</p>
              <p className="text-2xl font-bold text-white">{formatPrice(totalValue)}</p>
              <p className="mt-1 text-xs text-emerald-400">+3.8% this month</p>
            </div>
          </div>

          {/* Risk Score */}
          <div className="rounded-xl border border-white/5 bg-[#23262f] p-4">
            <p className="text-xs text-zinc-500">Risk Score</p>
            <p className="mt-1 text-lg font-semibold text-white">{risk.label}</p>
            <div className="mt-3 flex items-end gap-1 h-12">
              {[40, 55, 45, 70, 60, 80, 65].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-sm bg-cyan-500/30"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
            <p className="mt-2 text-xs text-emerald-400">+{risk.score}% stability index</p>
          </div>

          {/* Mini forecast */}
          <div className="rounded-xl border border-white/5 bg-[#23262f] p-4">
            <p className="text-xs text-zinc-500">12-Month Portfolio Forecast</p>
            <div className="mt-2 flex items-center gap-4 text-xs">
              <span className="text-red-400">Bearish</span>
              <span className="text-zinc-500">{formatPrice(totalValue * 0.92)}</span>
            </div>
            <svg viewBox="0 0 200 50" className="mt-2 h-12 w-full">
              <path d="M0 40 Q50 35 100 25 T200 10" fill="none" stroke="#2dd4bf" strokeWidth="2" />
              <path d="M0 40 Q50 38 100 32 T200 25" fill="none" stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="4 3" />
            </svg>
            <div className="flex items-center justify-between text-xs">
              <span className="text-emerald-400">Bullish</span>
              <span className="font-medium text-white">{formatPrice(totalValue * 1.18)}</span>
            </div>
          </div>
        </div>
      </section>

      <div className="grid gap-5 xl:grid-cols-[1fr_280px]">
        <div className="space-y-5">
          {/* Current Portfolio table */}
          <section className="rounded-2xl border border-white/6 bg-[#1a1d26] p-5">
            <h2 className="mb-4 text-sm font-semibold text-white">Current Portfolio</h2>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-xs">
                <thead>
                  <tr className="border-b border-white/5 text-left text-zinc-500">
                    <th className="pb-3 pr-4 font-medium">Stock</th>
                    <th className="pb-3 pr-4 font-medium">Symbol</th>
                    <th className="pb-3 pr-4 font-medium">Price</th>
                    <th className="pb-3 pr-4 font-medium">12-Month Target</th>
                    <th className="pb-3 pr-4 font-medium">Forecast</th>
                    <th className="pb-3 pr-4 font-medium">Allocation</th>
                    <th className="pb-3 font-medium">Risk Level</th>
                  </tr>
                </thead>
                <tbody>
                  {holdings.map((h) => (
                    <tr key={h.stock.symbol} className="border-b border-white/4 last:border-0">
                      <td className="py-3 pr-4">
                        <div className="flex items-center gap-2">
                          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-cyan-500/15 text-[10px] font-bold text-cyan-400">
                            {h.stock.symbol.slice(0, 2)}
                          </span>
                          <span className="font-medium text-zinc-300">{h.stock.companyName.split(" ")[0]}</span>
                        </div>
                      </td>
                      <td className="py-3 pr-4 font-medium text-cyan-400">{h.stock.symbol}</td>
                      <td className="py-3 pr-4 text-white">{formatPrice(h.stock.currentPrice)}</td>
                      <td className="py-3 pr-4 text-zinc-300">{formatPrice(h.stock.forecast.targetPrice)}</td>
                      <td className="py-3 pr-4">
                        <span className="font-semibold text-emerald-400">+{h.forecastGain}%</span>
                      </td>
                      <td className="py-3 pr-4 text-zinc-400">{h.allocation}%</td>
                      <td className="py-3">
                        <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-medium ${
                          h.riskLevel === "Low"
                            ? "bg-emerald-500/15 text-emerald-400"
                            : h.riskLevel === "Moderate"
                              ? "bg-orange-500/15 text-orange-400"
                              : "bg-red-500/15 text-red-400"
                        }`}>
                          {h.riskLevel}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <div className="grid gap-5 lg:grid-cols-2">
            {/* 12-Month Forecast chart */}
            <section className="rounded-2xl border border-white/6 bg-[#1a1d26] p-5">
              <h2 className="mb-1 text-sm font-semibold text-white">12-Month Portfolio Forecast</h2>
              <p className="mb-4 text-[11px] text-zinc-500">Base · Bull · Bear scenarios</p>
              <svg viewBox="0 0 400 120" className="w-full">
                {[0, 1, 2, 3].map((i) => (
                  <line key={i} x1="30" y1={20 + i * 28} x2="390" y2={20 + i * 28} stroke="#2a2d38" strokeWidth="0.5" />
                ))}
                <polyline
                  points={bearLine.map((v, i) => `${30 + i * 30},${100 - ((v - bearLine[0]) / (bullLine[11] - bearLine[0])) * 70}`).join(" ")}
                  fill="none" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="4 3"
                />
                <polyline
                  points={baseLine.map((v, i) => `${30 + i * 30},${100 - ((v - bearLine[0]) / (bullLine[11] - bearLine[0])) * 70}`).join(" ")}
                  fill="none" stroke="#3b82f6" strokeWidth="2"
                />
                <polyline
                  points={bullLine.map((v, i) => `${30 + i * 30},${100 - ((v - bearLine[0]) / (bullLine[11] - bearLine[0])) * 70}`).join(" ")}
                  fill="none" stroke="#2dd4bf" strokeWidth="2"
                />
                {forecastMonths.filter((_, i) => i % 2 === 0).map((m, i) => (
                  <text key={m} x={30 + i * 60} y="115" fill="#71717a" fontSize="8" textAnchor="middle">{m}</text>
                ))}
              </svg>
              <div className="mt-2 flex gap-4 text-[10px]">
                <span className="flex items-center gap-1.5 text-zinc-400"><span className="h-0.5 w-4 bg-cyan-400" /> Bull</span>
                <span className="flex items-center gap-1.5 text-zinc-400"><span className="h-0.5 w-4 bg-blue-500" /> Base</span>
                <span className="flex items-center gap-1.5 text-zinc-400"><span className="h-0.5 w-4 bg-red-400" /> Bear</span>
              </div>
            </section>

            {/* Sector Allocation */}
            <section className="rounded-2xl border border-white/6 bg-[#1a1d26] p-5">
              <h2 className="mb-4 text-sm font-semibold text-white">Sector Allocation</h2>
              <div className="flex items-center gap-6">
                <div className="relative h-28 w-28 shrink-0">
                  <svg viewBox="0 0 36 36" className="h-full w-full -rotate-90">
                    {(() => {
                      let offset = 0;
                      return sectors.map((s) => {
                        const dash = (s.value / 100) * 100;
                        const el = (
                          <circle
                            key={s.name}
                            cx="18" cy="18" r="15.9"
                            fill="none"
                            stroke={sectorColors[s.name] ?? "#71717a"}
                            strokeWidth="3.5"
                            strokeDasharray={`${dash} ${100 - dash}`}
                            strokeDashoffset={-offset}
                          />
                        );
                        offset += dash;
                        return el;
                      });
                    })()}
                  </svg>
                </div>
                <ul className="space-y-2 text-xs">
                  {sectors.map((s) => (
                    <li key={s.name} className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full" style={{ background: sectorColors[s.name] ?? "#71717a" }} />
                      <span className="text-zinc-400">{s.name}</span>
                      <span className="ml-auto font-medium text-white">{s.value}%</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </div>

          {/* Risk Analysis + Action Plan */}
          <div className="grid gap-5 lg:grid-cols-2">
            <section className="rounded-2xl border border-white/6 bg-[#1a1d26] p-5">
              <h2 className="mb-4 text-sm font-semibold text-white">Risk Analysis</h2>
              <svg viewBox="0 0 280 160" className="w-full">
                {[
                  { cx: 140, cy: 80, r: 55, label: "Portfolio" },
                  { cx: 70, cy: 50, r: 8 }, { cx: 210, cy: 45, r: 8 },
                  { cx: 60, cy: 120, r: 8 }, { cx: 220, cy: 115, r: 8 },
                  { cx: 140, cy: 30, r: 8 }, { cx: 140, cy: 140, r: 8 },
                ].map((node, i) =>
                  i === 0 ? (
                    <g key={i}>
                      <circle cx={node.cx} cy={node.cy} r={node.r} fill="#2dd4bf15" stroke="#2dd4bf" strokeWidth="1" />
                      <text x={node.cx} y={node.cy! + 4} textAnchor="middle" fill="#2dd4bf" fontSize="9">{node.label}</text>
                    </g>
                  ) : (
                    <g key={i}>
                      <line x1="140" y1="80" x2={node.cx} y2={node.cy} stroke="#2dd4bf30" strokeWidth="1" />
                      <circle cx={node.cx} cy={node.cy} r={node.r} fill="#3b82f640" stroke="#3b82f6" strokeWidth="1" />
                    </g>
                  ),
                )}
                <text x="20" y="20" fill="#71717a" fontSize="8">Volatility</text>
                <text x="220" y="155" fill="#71717a" fontSize="8">Correlation</text>
              </svg>
              <div className="mt-2 flex justify-between text-[10px] text-zinc-500">
                <span>Concentration Risk: <span className="text-orange-400">Medium</span></span>
                <span>Diversification Score: <span className="text-emerald-400">72%</span></span>
              </div>
            </section>

            <section className="rounded-2xl border border-white/6 bg-[#1a1d26] p-5">
              <h2 className="mb-4 text-sm font-semibold text-white">Action Plan</h2>
              <ul className="space-y-3 text-xs text-zinc-400">
                <li className="flex gap-2">
                  <span className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                  Increase large-cap tech allocation to 40% based on bullish NVDA & MSFT forecasts.
                </li>
                <li className="flex gap-2">
                  <span className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                  Reduce energy exposure — XOM forecast is bearish with 62% confidence.
                </li>
                <li className="flex gap-2">
                  <span className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                  Rebalance sector mix: IT +5%, Energy −3%, Healthcare +2%.
                </li>
                <li className="flex gap-2">
                  <span className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                  Set price alerts when holdings reach 6-month target prices.
                </li>
              </ul>
            </section>
          </div>
        </div>

        {/* Right sidebar — Individual Stock Intelligence */}
        <aside className="space-y-4">
          <section className="rounded-2xl border border-white/6 bg-[#1a1d26] p-4">
            <h2 className="mb-4 text-sm font-semibold text-white">Individual Stock Intelligence</h2>
            <div className="space-y-3">
              {topStocks.map((h) => (
                <Link
                  key={h.stock.symbol}
                  href={`/stocks/${h.stock.symbol}`}
                  className="block rounded-xl border border-white/5 bg-[#23262f] p-3 transition hover:border-cyan-500/20"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500/15 text-[10px] font-bold text-cyan-400">
                        {h.stock.symbol.slice(0, 2)}
                      </span>
                      <div>
                        <p className="text-xs font-semibold text-white">{h.stock.symbol}</p>
                        <p className="text-[10px] text-zinc-500">{formatPrice(h.stock.currentPrice)}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-semibold text-emerald-400">+{h.forecastGain}%</p>
                      <p className="text-[10px] text-zinc-500">Target {formatPrice(h.stock.forecast.targetPrice)}</p>
                    </div>
                  </div>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="rounded-full bg-orange-500/15 px-2 py-0.5 text-[10px] text-orange-400">
                      {h.riskLevel}
                    </span>
                    <span className="text-[10px] capitalize text-zinc-500">{h.stock.forecast.trend}</span>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-white/6 bg-[#1a1d26] p-4">
            <h2 className="mb-3 text-sm font-semibold text-white">Recommendations</h2>
            <div className="space-y-2 text-[11px] text-zinc-500">
              <p><span className="text-red-400">IT</span> — Reduce by 5% (overweight)</p>
              <p><span className="text-emerald-400">Energy</span> — Increase by 3%</p>
              <p><span className="text-emerald-400">Healthcare</span> — Hold position</p>
              <p><span className="text-cyan-400">Financial</span> — Add JPM to watchlist</p>
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
