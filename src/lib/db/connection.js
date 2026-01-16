// src/lib/db/connection.js
import mongoose from "mongoose";

// Global cache for hot-reload (Next.js dev server)
let cached = global._mongoose;
if (!cached) cached = global._mongoose = { conn: null, promise: null };

export async function connectToDB() {
  if (cached.conn) return cached.conn;

  const uri = process.env.MONGODB_URI;
  const dbName = process.env.MONGODB_DB;
  if (!uri) throw new Error("❌ MONGODB_URI missing in .env.local");

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(uri, {
        dbName, // e.g. butcher_shop
        bufferCommands: false,
      })
      .then((m) => m.connection);
  }

  cached.conn = await cached.promise;
  return cached.conn;
}

// ✅ Wrapper (use this everywhere in API routes)
export async function connectDB() {
  return connectToDB();
}
