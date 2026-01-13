import "dotenv/config";
import { drizzle } from "drizzle-orm/node-postgres";
import pkg from "pg";

const { Pool } = pkg;

const globalForDrizzle = globalThis;

export const db =
  globalForDrizzle.db ||
  drizzle(
    new Pool({
      connectionString: process.env.DATABASE_URL,
    })
  );

if (process.env.NODE_ENV !== "production") {
  globalForDrizzle.db = db;
}
