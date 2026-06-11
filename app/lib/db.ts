import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/rently_pk";

if (!MONGODB_URI) {
  throw new Error("Please define the MONGODB_URI environment variable inside .env.local");
}

interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

declare global {
  var mongoose: MongooseCache | undefined;
}

let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

async function dbConnect() {
  if (cached!.conn) {
    return cached!.conn;
  }

  if (!cached!.promise) {
    const opts = {
      bufferCommands: false,
    };

    cached!.promise = mongoose.connect(MONGODB_URI, opts).then((mongooseInstance) => {
      return mongooseInstance;
    });
  }

    try {
      cached!.conn = await cached!.promise;
    } catch (e: any) {
      cached!.promise = null;
      console.warn("Database connection failed. Falling back to local/mock database state.", e.message);
      // We throw a specific recognizable error so that route handlers can fallback gracefully
      throw new Error("DB_CONNECTION_FAILED");
    }

  return cached!.conn;
}

export default dbConnect;
