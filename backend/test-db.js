import { PrismaClient } from "./generated/prisma/client.ts";

const prisma = new PrismaClient();

async function testConnection() {
  try {
    await prisma.$connect();
    console.log("✅ Database connection successful!");

    // Test query
    const result = await prisma.$queryRaw`SELECT NOW()`;
    console.log("📅 Database time:", result);

    await prisma.$disconnect();
    console.log("🔌 Disconnected");
  } catch (error) {
    console.error("❌ Connection failed:", error.message);
    process.exit(1);
  }
}

testConnection();
