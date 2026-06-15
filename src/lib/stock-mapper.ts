import type { Stock as StockType } from "@/lib/types";

export function toStock(doc: Record<string, unknown>): StockType {
  return {
    _id: String(doc._id),
    symbol: doc.symbol as string,
    companyName: doc.companyName as string,
    sector: doc.sector as string,
    currentPrice: doc.currentPrice as number,
    changePercent: doc.changePercent as number,
    marketCap: doc.marketCap as string,
    description: doc.description as string,
    forecast: doc.forecast as StockType["forecast"],
    createdAt: doc.createdAt as Date,
    updatedAt: doc.updatedAt as Date,
  };
}
