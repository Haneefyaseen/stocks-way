import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { getMockStock } from "@/lib/mock-stocks";
import { toStock } from "@/lib/stock-mapper";
import { Stock } from "@/models/Stock";

type RouteContext = { params: Promise<{ symbol: string }> };

export async function GET(_request: Request, context: RouteContext) {
  const { symbol } = await context.params;
  const upperSymbol = symbol.toUpperCase();

  try {
    await connectToDatabase();
    const stock = await Stock.findOne({ symbol: upperSymbol }).lean();
    if (stock) {
      return NextResponse.json({
        success: true,
        data: toStock(stock as Record<string, unknown>),
      });
    }
  } catch {
    /* fall through to mock data */
  }

  const mock = getMockStock(upperSymbol);
  if (!mock) {
    return NextResponse.json(
      { success: false, message: "Stock not found." },
      { status: 404 },
    );
  }

  return NextResponse.json({ success: true, data: mock });
}
