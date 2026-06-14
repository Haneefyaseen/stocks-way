import type { Stock } from "./types";

function buildPredictions(current: number, trend: "bullish" | "bearish" | "neutral") {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
  const drift = trend === "bullish" ? 1.025 : trend === "bearish" ? 0.975 : 1.005;
  return months.map((month, i) => ({
    month,
    price: Math.round(current * Math.pow(drift, i + 1) * 100) / 100,
  }));
}

export const mockStocks: Stock[] = [
  {
    symbol: "AAPL",
    companyName: "Apple Inc.",
    sector: "Technology",
    currentPrice: 198.42,
    changePercent: 1.24,
    marketCap: "$3.1T",
    description:
      "Apple designs and manufactures consumer electronics, software, and online services including iPhone, Mac, and Apple Services.",
    forecast: {
      trend: "bullish",
      targetPrice: 225.0,
      confidence: 82,
      summary:
        "Strong services growth and AI integration across devices support a positive 6-month outlook.",
      predictions: buildPredictions(198.42, "bullish"),
    },
  },
  {
    symbol: "MSFT",
    companyName: "Microsoft Corporation",
    sector: "Technology",
    currentPrice: 428.15,
    changePercent: 0.87,
    marketCap: "$3.2T",
    description:
      "Microsoft develops software, cloud computing, and AI platforms including Azure, Office 365, and Copilot.",
    forecast: {
      trend: "bullish",
      targetPrice: 465.0,
      confidence: 85,
      summary:
        "Azure cloud momentum and enterprise AI adoption remain key growth drivers.",
      predictions: buildPredictions(428.15, "bullish"),
    },
  },
  {
    symbol: "GOOGL",
    companyName: "Alphabet Inc.",
    sector: "Technology",
    currentPrice: 175.88,
    changePercent: -0.32,
    marketCap: "$2.2T",
    description:
      "Alphabet operates Google Search, YouTube, Android, and Google Cloud with significant AI investments.",
    forecast: {
      trend: "bullish",
      targetPrice: 195.0,
      confidence: 78,
      summary:
        "Search monetization resilience and cloud expansion offset near-term ad market volatility.",
      predictions: buildPredictions(175.88, "bullish"),
    },
  },
  {
    symbol: "AMZN",
    companyName: "Amazon.com Inc.",
    sector: "Consumer Cyclical",
    currentPrice: 186.33,
    changePercent: 1.56,
    marketCap: "$1.9T",
    description:
      "Amazon is a global e-commerce and cloud computing leader through AWS and its retail marketplace.",
    forecast: {
      trend: "bullish",
      targetPrice: 210.0,
      confidence: 80,
      summary:
        "AWS margin improvement and retail efficiency gains support steady upside.",
      predictions: buildPredictions(186.33, "bullish"),
    },
  },
  {
    symbol: "NVDA",
    companyName: "NVIDIA Corporation",
    sector: "Technology",
    currentPrice: 124.67,
    changePercent: 2.41,
    marketCap: "$3.0T",
    description:
      "NVIDIA designs GPUs and AI accelerators powering data centers, gaming, and autonomous systems.",
    forecast: {
      trend: "bullish",
      targetPrice: 145.0,
      confidence: 88,
      summary:
        "Data center AI demand continues to outpace supply, sustaining premium valuations.",
      predictions: buildPredictions(124.67, "bullish"),
    },
  },
  {
    symbol: "TSLA",
    companyName: "Tesla Inc.",
    sector: "Automotive",
    currentPrice: 248.91,
    changePercent: -1.18,
    marketCap: "$790B",
    description:
      "Tesla designs and manufactures electric vehicles, energy storage, and autonomous driving technology.",
    forecast: {
      trend: "neutral",
      targetPrice: 255.0,
      confidence: 65,
      summary:
        "Delivery growth and margin pressure create a balanced outlook with high volatility.",
      predictions: buildPredictions(248.91, "neutral"),
    },
  },
  {
    symbol: "JPM",
    companyName: "JPMorgan Chase & Co.",
    sector: "Financial Services",
    currentPrice: 198.76,
    changePercent: 0.45,
    marketCap: "$570B",
    description:
      "JPMorgan is a leading global financial institution offering banking, investment, and asset management.",
    forecast: {
      trend: "bullish",
      targetPrice: 215.0,
      confidence: 74,
      summary:
        "Net interest income stability and investment banking recovery favor gradual gains.",
      predictions: buildPredictions(198.76, "bullish"),
    },
  },
  {
    symbol: "JNJ",
    companyName: "Johnson & Johnson",
    sector: "Healthcare",
    currentPrice: 156.22,
    changePercent: 0.22,
    marketCap: "$376B",
    description:
      "Johnson & Johnson develops pharmaceuticals, medical devices, and consumer health products worldwide.",
    forecast: {
      trend: "neutral",
      targetPrice: 162.0,
      confidence: 71,
      summary:
        "Defensive healthcare positioning offers stability with modest upside potential.",
      predictions: buildPredictions(156.22, "neutral"),
    },
  },
  {
    symbol: "XOM",
    companyName: "Exxon Mobil Corporation",
    sector: "Energy",
    currentPrice: 112.45,
    changePercent: -0.68,
    marketCap: "$490B",
    description:
      "Exxon Mobil explores, produces, and refines oil and natural gas with a growing low-carbon portfolio.",
    forecast: {
      trend: "bearish",
      targetPrice: 105.0,
      confidence: 62,
      summary:
        "Energy transition headwinds and commodity price uncertainty weigh on medium-term outlook.",
      predictions: buildPredictions(112.45, "bearish"),
    },
  },
  {
    symbol: "V",
    companyName: "Visa Inc.",
    sector: "Financial Services",
    currentPrice: 278.54,
    changePercent: 0.93,
    marketCap: "$560B",
    description:
      "Visa operates a global payments network enabling digital transactions for consumers and businesses.",
    forecast: {
      trend: "bullish",
      targetPrice: 300.0,
      confidence: 79,
      summary:
        "Cross-border travel recovery and digital payment adoption drive consistent revenue growth.",
      predictions: buildPredictions(278.54, "bullish"),
    },
  },
];

export function getMockStock(symbol: string): Stock | undefined {
  return mockStocks.find((s) => s.symbol.toUpperCase() === symbol.toUpperCase());
}
