import { StockList } from "@/components/stocks/StockList";
import { getStocks } from "@/lib/stocks";

export const metadata = {
  title: "Research",
};

export default async function DashboardStocksPage() {
  const stocks = await getStocks();

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-lg font-semibold text-white">Stock Research</h1>
        <p className="mt-1 text-sm text-zinc-500">
          Browse and analyse available stocks with live forecasts.
        </p>
      </div>
      <StockList stocks={stocks} />
    </div>
  );
}
