import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;
const MONGODB_USER = process.env.MONGODB_USER;
const MONGODB_PASSWORD = process.env.MONGODB_PASSWORD;
const MONGODB_DB = process.env.MONGODB_DB || "stocks-way";

type MongooseCache = {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
};

declare global {
  var mongooseCache: MongooseCache | undefined;
}

const cached = global.mongooseCache || { conn: null, promise: null };

if (!global.mongooseCache) {
  global.mongooseCache = cached;
}

function resolveUri(): string {
  if (!MONGODB_URI) {
    throw new Error("Please define the MONGODB_URI environment variable.");
  }

  if (MONGODB_USER && MONGODB_PASSWORD) {
    return MONGODB_URI.replace(/^mongodb(\+srv)?:\/\/[^@/]+@/, "mongodb$1://");
  }

  return MONGODB_URI;
}

function getConnectOptions(): mongoose.ConnectOptions {
  const options: mongoose.ConnectOptions = {
    dbName: MONGODB_DB,
    bufferCommands: false,
  };

  if (MONGODB_USER && MONGODB_PASSWORD) {
    options.user = MONGODB_USER;
    options.pass = MONGODB_PASSWORD;
    options.authSource = "admin";
  }

  return options;
}

export async function connectToDatabase() {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    cached.promise = mongoose.connect(resolveUri(), getConnectOptions());
  }

  cached.conn = await cached.promise;
  return cached.conn;
}
