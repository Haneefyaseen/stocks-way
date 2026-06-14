import Link from "next/link";
import { FadeIn } from "@/components/ui/FadeIn";

export function Hero() {
  return (
    <section className="relative overflow-hidden px-6 pb-24 pt-16 md:pb-32 md:pt-24">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-emerald-500/10 blur-[120px] animate-pulse-glow" />
        <div className="absolute -right-40 top-20 h-[400px] w-[400px] rounded-full bg-cyan-500/10 blur-[100px] animate-pulse-glow animation-delay-2000" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <FadeIn>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-1.5 text-sm text-emerald-400">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Live market forecasts updated daily
            </div>

            <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-white md:text-5xl lg:text-6xl">
              Find your way through the{" "}
              <span className="bg-linear-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                stock market
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-lg leading-relaxed text-zinc-400">
              StocksWay helps you discover top stocks, analyze AI-powered forecasts, and
              invest with clarity. Your intelligent path to smarter decisions starts here.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/stocks"
                className="group inline-flex items-center gap-2 rounded-xl bg-linear-to-r from-emerald-500 to-cyan-500 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/25 transition-all hover:shadow-emerald-500/40 hover:brightness-110"
              >
                Explore Stocks
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
              <Link
                href="/register"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white/30 hover:bg-white/5"
              >
                Create Free Account
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap gap-8">
              {[
                { value: "500+", label: "Stocks tracked" },
                { value: "94%", label: "Forecast accuracy" },
                { value: "50K+", label: "Active investors" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl font-bold text-white">{stat.value}</p>
                  <p className="text-sm text-zinc-500">{stat.label}</p>
                </div>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={200} className="relative hidden lg:block">
            <div className="relative animate-float">
              <div className="rounded-2xl border border-white/10 bg-white/3 p-6 backdrop-blur-xl">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                      Portfolio Overview
                    </p>
                    <p className="mt-1 text-3xl font-bold text-white">$124,892.50</p>
                    <p className="mt-1 text-sm text-emerald-400">+12.4% this month</p>
                  </div>
                  <div className="rounded-xl bg-emerald-500/10 p-3">
                    <svg viewBox="0 0 24 24" className="h-8 w-8 text-emerald-400" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M3 17l6-6 4 4 8-10" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </div>

                <div className="mt-6 space-y-3">
                  {[
                    { symbol: "NVDA", name: "NVIDIA", change: "+2.41%", price: "$124.67" },
                    { symbol: "AAPL", name: "Apple", change: "+1.24%", price: "$198.42" },
                    { symbol: "MSFT", name: "Microsoft", change: "+0.87%", price: "$428.15" },
                  ].map((stock) => (
                    <div
                      key={stock.symbol}
                      className="flex items-center justify-between rounded-xl bg-white/3 px-4 py-3"
                    >
                      <div className="flex items-center gap-3">
                        <span className="rounded-lg bg-emerald-500/10 px-2 py-1 text-xs font-bold text-emerald-400">
                          {stock.symbol}
                        </span>
                        <span className="text-sm text-zinc-400">{stock.name}</span>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-semibold text-white">{stock.price}</p>
                        <p className="text-xs text-emerald-400">{stock.change}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 h-24">
                  <svg viewBox="0 0 300 80" className="h-full w-full">
                    <defs>
                      <linearGradient id="heroChart" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#10b981" stopOpacity="0.4" />
                        <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M0 60 Q30 55 60 45 T120 35 T180 25 T240 20 T300 10"
                      fill="none"
                      stroke="#10b981"
                      strokeWidth="2"
                      className="chart-line"
                    />
                    <path
                      d="M0 60 Q30 55 60 45 T120 35 T180 25 T240 20 T300 10 L300 80 L0 80 Z"
                      fill="url(#heroChart)"
                    />
                  </svg>
                </div>
              </div>

              <div className="absolute -bottom-6 -left-6 animate-float-delayed rounded-xl border border-emerald-500/20 bg-[#0a1018] p-4 shadow-xl">
                <p className="text-xs text-zinc-500">NVDA Forecast</p>
                <p className="text-lg font-bold text-emerald-400">Bullish ↑ 88%</p>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
