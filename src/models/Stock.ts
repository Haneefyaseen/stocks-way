// MongoDB / Mongoose temporarily disabled — stocks use mock data for now.
//
// import mongoose, { Model, Schema } from "mongoose";
//
// const forecastPointSchema = new Schema(
//   {
//     month: { type: String, required: true },
//     price: { type: Number, required: true },
//   },
//   { _id: false },
// );
//
// const forecastSchema = new Schema(
//   {
//     trend: {
//       type: String,
//       enum: ["bullish", "bearish", "neutral"],
//       required: true,
//     },
//     targetPrice: { type: Number, required: true },
//     confidence: { type: Number, required: true },
//     summary: { type: String, required: true },
//     predictions: { type: [forecastPointSchema], required: true },
//   },
//   { _id: false },
// );

export type StockDocument = {
  symbol: string;
  companyName: string;
  sector: string;
  currentPrice: number;
  changePercent: number;
  marketCap: string;
  description: string;
  forecast: {
    trend: "bullish" | "bearish" | "neutral";
    targetPrice: number;
    confidence: number;
    summary: string;
    predictions: { month: string; price: number }[];
  };
  createdAt: Date;
  updatedAt: Date;
};

// const stockSchema = new Schema<StockDocument>(
//   {
//     symbol: { type: String, required: true, unique: true, uppercase: true, trim: true },
//     companyName: { type: String, required: true, trim: true },
//     sector: { type: String, required: true, trim: true },
//     currentPrice: { type: Number, required: true },
//     changePercent: { type: Number, required: true },
//     marketCap: { type: String, required: true, trim: true },
//     description: { type: String, required: true, trim: true },
//     forecast: { type: forecastSchema, required: true },
//   },
//   { timestamps: true },
// );
//
// export const Stock: Model<StockDocument> =
//   mongoose.models.Stock || mongoose.model<StockDocument>("Stock", stockSchema);
