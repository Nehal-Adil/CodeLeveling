import { PrismaClient } from "./generated/prisma/client.js";

const globalForPrisma = globalThis;

export const db = globalForPrisma.prisma || new PrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = db;

export async function connectDB() {
  try {
    await prisma.$connect();
    console.log("✅ Database connected successfully");
    console.log("📊 Database:", prisma._engineConfig.activeProvider);
  } catch (error) {
    console.error("❌ Database connection failed:", error.message);
    process.exit(1);
  }
}

// Graceful disconnect
export async function disconnectDB() {
  try {
    await prisma.$disconnect();
    console.log("🔌 Database disconnected successfully");
  } catch (error) {
    console.error("❌ Error disconnecting database:", error.message);
  }
}
