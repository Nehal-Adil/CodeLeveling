import dotenv from "dotenv";
import app from "./app.js";
import { db, pool } from "./db/index.js";
import { sql } from "drizzle-orm";

dotenv.config({
  path: "./.env",
});

const PORT = process.env.PORT || 8080;

// Start server and connect to database
async function startServer() {
  try {
    // 1. Verify Neon connection before accepting traffic
    await db.execute(sql`SELECT 1`);
    console.log("✅ Database connected");

    // 2. Bind to 0.0.0.0 so cloud containers can route traffic to it
    const server = app.listen(PORT, "0.0.0.0", () => {
      console.log(`🚀 Server running on port ${PORT} (${process.env.NODE_ENV || "development"})`);
    });

    // 3. Graceful shutdown on deploy/restart
    const gracefulShutdown = (signal) => {
      console.log(`\n${signal} received. Shutting down gracefully...`);
      server.close(async () => {
        console.log("🛑 HTTP server closed");
        if (pool) await pool.end(); // Close pg/postgres pool cleanly
        console.log("👋 Process terminated");
        process.exit(0);
      });

      setTimeout(() => {
        console.error("⚠️ Forcefully shutting down");
        process.exit(1);
      }, 10000);
    };

    process.on("SIGINT", gracefulShutdown);
    process.on("SIGTERM", gracefulShutdown);
  } catch (error) {
    console.error("❌ Failed to start server:", error);
    process.exit(1);
  }
}

startServer();

// app.listen(PORT, () => {
//   console.log(`\n🚀 Server running on port ${PORT}`);
//   console.log(`📡 Environment: ${process.env.NODE_ENV || "development"}`);
//   console.log(`🔗 URL: http://localhost:${PORT}\n`);
// });
