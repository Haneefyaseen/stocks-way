import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { mockStocks } from "@/lib/mock-stocks";
import { toStock } from "@/lib/stock-mapper";
import { Stock } from "@/models/Stock";
import type { Stock as StockType } from "@/lib/types";

async function fetchStocks(): Promise<StockType[]> {
  try {
    await connectToDatabase();
    const stocks = await Stock.find().sort({ symbol: 1 }).lean();
    if (stocks.length === 0) {
      return mockStocks;
    }
    return stocks.map((s) => toStock(s as Record<string, unknown>));
  } catch {
    return mockStocks;
  }
}

export async function GET() {
  const stocks = await fetchStocks();
  return NextResponse.json({ success: true, data: stocks });
}

export async function POST(request: Request) {
  try {
    await connectToDatabase();
    const body = (await request.json()) as Partial<StockType>;

    if (!body.symbol || !body.companyName) {
      return NextResponse.json(
        { success: false, message: "symbol and companyName are required." },
        { status: 400 },
      );
    }

    const stock = await Stock.create(body);
    return NextResponse.json({ success: true, data: stock }, { status: 201 });
  } catch (error) {
    console.error("POST /api/stocks failed", error);
    return NextResponse.json(
      { success: false, message: "Could not create stock." },
      { status: 500 },
    );
  }
}
