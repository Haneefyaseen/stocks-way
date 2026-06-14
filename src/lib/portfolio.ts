import type { Stock } from "@/lib/types";

export type PortfolioHolding = {
  stock: Stock;
  shares: number;
  allocation: number;
  forecastGain: number;
  riskLevel: "Low" | "Moderate" | "High";
};

export function buildPortfolio(stocks: Stock[]): PortfolioHolding[] {
  const allocations = [18, 15, 14, 12, 11, 10, 8, 7, 5];
  return stocks.slice(0, 9).map((stock, i) => {
    const shares = Math.round((10000 / stock.currentPrice) * (allocations[i] / 10));
    const forecastGain = Math.round(
      ((stock.forecast.targetPrice - stock.currentPrice) / stock.currentPrice) * 100,
    );
    const riskLevel: PortfolioHolding["riskLevel"] =
      stock.forecast.confidence >= 80
        ? "Low"
        : stock.forecast.confidence >= 65
          ? "Moderate"
          : "High";
    return {
      stock,
      shares,
      allocation: allocations[i] ?? 5,
      forecastGain,
      riskLevel,
    };
  });
}

export function getPortfolioValue(holdings: PortfolioHolding[]): number {
  return holdings.reduce((sum, h) => sum + h.stock.currentPrice * h.shares, 0);
}

export function getSectorAllocation(holdings: PortfolioHolding[]) {
  const sectors: Record<string, number> = {};
  for (const h of holdings) {
    sectors[h.stock.sector] = (sectors[h.stock.sector] ?? 0) + h.allocation;
  }
  return Object.entries(sectors).map(([name, value]) => ({ name, value }));
}

export function getRiskScore(holdings: PortfolioHolding[]): { label: string; score: number } {
  const avgConfidence =
    holdings.reduce((sum, h) => sum + h.stock.forecast.confidence, 0) / holdings.length;
  if (avgConfidence >= 78) return { label: "Low – Moderate", score: 3.2 };
  if (avgConfidence >= 65) return { label: "Moderate", score: 5.1 };
  return { label: "Moderate – High", score: 6.8 };
}

export function getPortfolioRating(holdings: PortfolioHolding[]): number {
  const bullish = holdings.filter((h) => h.stock.forecast.trend === "bullish").length;
  return Math.min(5, Math.max(1, Math.round((bullish / holdings.length) * 5)));
}
