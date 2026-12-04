import "dotenv/config";
import { drizzle } from "drizzle-orm/node-postgres";
import pkg from "pg";

const { Pool } = pkg;

const globalForDrizzle = globalThis;

export const pool =
  globalForDrizzle.pool ||
  new Pool({
    connectionString: process.env.DATABASE_URL,
    max: 10,
    idleTimeoutMillis: 30000, // Close idle clients after 30s (before Neon suspends)
    connectionTimeoutMillis: 10000, // Allow up to 10s for Neon cold-start wakeups
  });

// CRITICAL: Prevents Node.js from crashing when Neon closes an idle connection
pool.on("error", (err) => {
  console.error("⚠️ Unexpected idle PostgreSQL client error:", err.message);
});

export const db = globalForDrizzle.db || drizzle(pool);

if (process.env.NODE_ENV !== "production") {
  globalForDrizzle.pool = pool;
  globalForDrizzle.db = db;
}
