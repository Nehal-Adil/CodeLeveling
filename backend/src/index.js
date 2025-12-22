import app from "./app.js";
import dotenv from "dotenv";

dotenv.config({
  path: "./.env",
});

const PORT = process.env.PORT || 8080;

// Start server and connect to database
// async function startServer() {
//   try {
//     // Connect to database first
//     await connectDB();

//     // Start server after DB connection
//     const server = app.listen(PORT, () => {
//       console.log(`\n🚀 Server running on port ${PORT}`);
//       console.log(`📡 Environment: ${process.env.NODE_ENV || "development"}`);
//       console.log(`🔗 URL: http://localhost:${PORT}\n`);
//     });

//     // Graceful shutdown
//     const gracefulShutdown = async (signal) => {
//       console.log(`\n${signal} received. Shutting down gracefully...`);

//       server.close(async () => {
//         console.log("🛑 HTTP server closed");
//         await disconnectDB();
//         console.log("👋 Process terminated");
//         process.exit(0);
//       });

//       // Force shutdown after 10 seconds
//       setTimeout(() => {
//         console.error("⚠️  Forcefully shutting down");
//         process.exit(1);
//       }, 10000);
//     };

//     process.on("SIGINT", gracefulShutdown);
//     process.on("SIGTERM", gracefulShutdown);
//   } catch (error) {
//     console.error("Failed to start server:", error);
//     process.exit(1);
//   }
// }

// startServer();

app.listen(PORT, () => {
  console.log(`\n🚀 Server running on port ${PORT}`);
  console.log(`📡 Environment: ${process.env.NODE_ENV || "development"}`);
  console.log(`🔗 URL: http://localhost:${PORT}\n`);
});
