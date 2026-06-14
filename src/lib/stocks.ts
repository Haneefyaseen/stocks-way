import type { Stock } from "@/lib/types";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

export async function getStocks(): Promise<Stock[]> {
  try {
    const res = await fetch(`${baseUrl}/api/stocks`, {
      next: { revalidate: 60 },
    });
    const json = (await res.json()) as { data: Stock[] };
    return json.data ?? [];
  } catch {
    const { mockStocks } = await import("@/lib/mock-stocks");
    return mockStocks;
  }
}

export async function getStock(symbol: string): Promise<Stock | null> {
  try {
    const res = await fetch(`${baseUrl}/api/stocks/${symbol}`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return null;
    const json = (await res.json()) as { data: Stock };
    return json.data ?? null;
  } catch {
    const { getMockStock } = await import("@/lib/mock-stocks");
    return getMockStock(symbol) ?? null;
  }
}
