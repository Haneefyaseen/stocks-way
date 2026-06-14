export type ForecastPoint = {
  month: string;
  price: number;
};

export type StockForecast = {
  trend: "bullish" | "bearish" | "neutral";
  targetPrice: number;
  confidence: number;
  summary: string;
  predictions: ForecastPoint[];
};

export type Stock = {
  _id?: string;
  symbol: string;
  companyName: string;
  sector: string;
  currentPrice: number;
  changePercent: number;
  marketCap: string;
  description: string;
  forecast: StockForecast;
  createdAt?: Date;
  updatedAt?: Date;
};
