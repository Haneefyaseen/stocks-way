import { NextResponse } from "next/server";
// MongoDB temporarily disabled — using mock stock data
// import { connectToDatabase } from "@/lib/mongodb";
import { mockStocks } from "@/lib/mock-stocks";
// import { Stock } from "@/models/Stock";
import type { Stock as StockType } from "@/lib/types";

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

async function fetchStocks(): Promise<StockType[]> {
  // MongoDB temporarily disabled — return mock data
  // try {
  //   await connectToDatabase();
  //   const stocks = await Stock.find().sort({ symbol: 1 }).lean();
  //   if (stocks.length === 0) {
  //     return mockStocks;
  //   }
  //   return stocks.map((s) => toStock(s as Record<string, unknown>));
  // } catch {
  //   return mockStocks;
  // }
  return mockStocks;
}

export async function GET() {
  const stocks = await fetchStocks();
  return NextResponse.json({ success: true, data: stocks });
}

export async function POST(request: Request) {
  // MongoDB temporarily disabled
  void request;
  return NextResponse.json(
    { success: false, message: "Stock creation is disabled while MongoDB is commented out." },
    { status: 503 },
  );

  // try {
  //   await connectToDatabase();
  //   const body = (await request.json()) as Partial<StockType>;
  //
  //   if (!body.symbol || !body.companyName) {
  //     return NextResponse.json(
  //       { success: false, message: "symbol and companyName are required." },
  //       { status: 400 },
  //     );
  //   }
  //
  //   const stock = await Stock.create(body);
  //   return NextResponse.json({ success: true, data: stock }, { status: 201 });
  // } catch (error) {
  //   console.error("POST /api/stocks failed", error);
  //   return NextResponse.json(
  //     { success: false, message: "Could not create stock." },
  //     { status: 500 },
  //   );
  // }
}
