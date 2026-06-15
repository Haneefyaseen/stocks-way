/**
 * Test MongoDB Atlas connection. Run: npm run db:test
 */
import mongoose from "mongoose";

const uri = process.env.MONGODB_URI;
const user = process.env.MONGODB_USER;
const pass = process.env.MONGODB_PASSWORD;
const dbName = process.env.MONGODB_DB || "stocks-way";

if (!uri) {
  console.error("MONGODB_URI is not set in .env.local");
  process.exit(1);
}

const cleanUri = user && pass ? uri.replace(/^mongodb(\+srv)?:\/\/[^@/]+@/, "mongodb$1://") : uri;
const host = cleanUri.match(/mongodb(\+srv)?:\/\/([^/?]+)/)?.[2] ?? "unknown";

console.log("Testing MongoDB connection...");
console.log("  Host:", host);
console.log("  User:", user ?? "(embedded in URI)");
console.log("  DB:  ", dbName);

const options = { dbName, serverSelectionTimeoutMS: 15000 };
if (user && pass) {
  options.user = user;
  options.pass = pass;
  options.authSource = "admin";
}

mongoose
  .connect(cleanUri, options)
  .then(() => {
    console.log("\n✓ Connected successfully!");
    process.exit(0);
  })
  .catch((err) => {
    console.error("\n✗ Connection failed:");
    console.error(" ", err.message);
    process.exit(1);
  });
