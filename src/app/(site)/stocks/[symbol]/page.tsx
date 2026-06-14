import Link from "next/link";
import { notFound } from "next/navigation";
import { ForecastChart } from "@/components/stocks/ForecastChart";
import { FadeIn } from "@/components/ui/FadeIn";
import { formatChange, formatPrice, trendLabel } from "@/lib/format";
import { getStock, getStocks } from "@/lib/stocks";

type PageProps = {
  params: Promise<{ symbol: string }>;
};

export async function generateStaticParams() {
  const stocks = await getStocks();
  return stocks.map((s) => ({ symbol: s.symbol }));
}

export async function generateMetadata({ params }: PageProps) {
  const { symbol } = await params;
  const stock = await getStock(symbol);
  if (!stock) return { title: "Stock Not Found | StocksWay" };
  return {
    title: `${stock.symbol} Forecast | StocksWay`,
    description: `${stock.companyName} — ${stock.forecast.summary}`,
  };
}

export default async function StockDetailPage({ params }: PageProps) {
  const { symbol } = await params;
  const stock = await getStock(symbol);

  if (!stock) {
    notFound();
  }

  const isPositive = stock.changePercent >= 0;
  const upside =
    ((stock.forecast.targetPrice - stock.currentPrice) / stock.currentPrice) * 100;

  return (
    <div className="px-6 py-12 md:py-16">
      <div className="mx-auto max-w-7xl">
        <FadeIn>
          <Link
            href="/stocks"
            className="inline-flex items-center gap-2 text-sm text-zinc-500 transition-colors hover:text-emerald-400"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Back to stocks
          </Link>
        </FadeIn>

        <div className="mt-8 grid gap-8 lg:grid-cols-3">
          <FadeIn className="lg:col-span-2">
            <div className="rounded-2xl border border-white/10 bg-white/2 p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="rounded-xl bg-emerald-500/10 px-3 py-1.5 text-lg font-bold text-emerald-400">
                      {stock.symbol}
                    </span>
                    <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-zinc-400">
                      {stock.sector}
                    </span>
                  </div>
                  <h1 className="mt-4 text-2xl font-bold text-white md:text-3xl">
                    {stock.companyName}
                  </h1>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    {stock.description}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-bold text-white">
                    {formatPrice(stock.currentPrice)}
                  </p>
                  <p
                    className={`mt-1 text-sm font-semibold ${
                      isPositive ? "text-emerald-400" : "text-red-400"
                    }`}
                  >
                    {formatChange(stock.changePercent)} today
                  </p>
                  <p className="mt-1 text-xs text-zinc-600">
                    Market Cap: {stock.marketCap}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-white/10 bg-white/2 p-8">
              <h2 className="text-lg font-semibold text-white">6-Month Forecast</h2>
              <p className="mt-1 text-sm text-zinc-500">
                Projected price trajectory based on AI analysis
              </p>
              <div className="mt-6">
                <ForecastChart
                  predictions={stock.forecast.predictions}
                  currentPrice={stock.currentPrice}
                />
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={150}>
            <div className="space-y-6">
              <div className="rounded-2xl border border-white/10 bg-white/2 p-6">
                <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-500">
                  Forecast Summary
                </h2>
                <div className="mt-4 flex items-center gap-3">
                  <span
                    className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold capitalize ${
                      stock.forecast.trend === "bullish"
                        ? "bg-emerald-500/15 text-emerald-400"
                        : stock.forecast.trend === "bearish"
                          ? "bg-red-500/15 text-red-400"
                          : "bg-zinc-500/15 text-zinc-400"
                    }`}
                  >
                    {trendLabel(stock.forecast.trend)}
                  </span>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                  {stock.forecast.summary}
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/2 p-6">
                <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-500">
                  Key Metrics
                </h2>
                <dl className="mt-4 space-y-4">
                  <div className="flex justify-between">
                    <dt className="text-sm text-zinc-500">Target Price</dt>
                    <dd className="text-sm font-semibold text-cyan-400">
                      {formatPrice(stock.forecast.targetPrice)}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-sm text-zinc-500">Potential Upside</dt>
                    <dd
                      className={`text-sm font-semibold ${
                        upside >= 0 ? "text-emerald-400" : "text-red-400"
                      }`}
                    >
                      {upside >= 0 ? "+" : ""}
                      {upside.toFixed(2)}%
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-sm text-zinc-500">Confidence</dt>
                    <dd className="text-sm font-semibold text-white">
                      {stock.forecast.confidence}%
                    </dd>
                  </div>
                  <div>
                    <dt className="text-sm text-zinc-500">Confidence Level</dt>
                    <dd className="mt-2">
                      <div className="h-2 overflow-hidden rounded-full bg-white/5">
                        <div
                          className="h-full rounded-full bg-linear-to-r from-emerald-500 to-cyan-500 transition-all duration-1000"
                          style={{ width: `${stock.forecast.confidence}%` }}
                        />
                      </div>
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-6">
                <p className="text-sm text-zinc-400">
                  Want personalized alerts when {stock.symbol} hits your target?
                </p>
                <Link
                  href="/register"
                  className="mt-4 block rounded-xl bg-linear-to-r from-emerald-500 to-cyan-500 py-3 text-center text-sm font-semibold text-white transition-all hover:brightness-110"
                >
                  Create Free Account
                </Link>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </div>
  );
}
