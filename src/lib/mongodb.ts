// MongoDB / Mongoose temporarily disabled — authentication uses MySQL instead.
//
// import mongoose from "mongoose";
//
// const MONGODB_URI = process.env.MONGODB_URI;
// const MONGODB_DB = process.env.MONGODB_DB || "stocks-way";
//
// type MongooseCache = {
//   conn: typeof mongoose | null;
//   promise: Promise<typeof mongoose> | null;
// };
//
// declare global {
//   var mongooseCache: MongooseCache | undefined;
// }
//
// const cached = global.mongooseCache || { conn: null, promise: null };
//
// if (!global.mongooseCache) {
//   global.mongooseCache = cached;
// }
//
// export async function connectToDatabase() {
//   if (!MONGODB_URI) {
//     throw new Error("Please define the MONGODB_URI environment variable.");
//   }
//
//   if (cached.conn) {
//     return cached.conn;
//   }
//
//   if (!cached.promise) {
//     cached.promise = mongoose.connect(MONGODB_URI, {
//       dbName: MONGODB_DB,
//       bufferCommands: false,
//     });
//   }
//
//   cached.conn = await cached.promise;
//   return cached.conn;
// }
