import { NextResponse } from "next/server";
// MongoDB temporarily disabled — using mock stock data
// import { connectToDatabase } from "@/lib/mongodb";
import { getMockStock } from "@/lib/mock-stocks";
// import { Stock } from "@/models/Stock";

type RouteContext = { params: Promise<{ symbol: string }> };

// function toStock(doc: Record<string, unknown>): StockType {
//   return {
//     _id: String(doc._id),
//     symbol: doc.symbol as string,
//     companyName: doc.companyName as string,
//     sector: doc.sector as string,
//     currentPrice: doc.currentPrice as number,
//     changePercent: doc.changePercent as number,
//     marketCap: doc.marketCap as string,
//     description: doc.description as string,
//     forecast: doc.forecast as StockType["forecast"],
//     createdAt: doc.createdAt as Date,
//     updatedAt: doc.updatedAt as Date,
//   };
// }

export async function GET(_request: Request, context: RouteContext) {
  const { symbol } = await context.params;
  const upperSymbol = symbol.toUpperCase();

  // MongoDB temporarily disabled — use mock data only
  // try {
  //   await connectToDatabase();
  //   const stock = await Stock.findOne({ symbol: upperSymbol }).lean();
  //   if (stock) {
  //     return NextResponse.json({
  //       success: true,
  //       data: toStock(stock as Record<string, unknown>),
  //     });
  //   }
  // } catch {
  //   /* fall through to mock data */
  // }

  const mock = getMockStock(upperSymbol);
  if (!mock) {
    return NextResponse.json(
      { success: false, message: "Stock not found." },
      { status: 404 },
    );
  }

  return NextResponse.json({ success: true, data: mock });
}
