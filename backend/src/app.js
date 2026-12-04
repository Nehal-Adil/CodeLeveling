import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

// import routes
import authRouter from "./routes/auth.route.js";
import problemRouter from "./routes/problem.route.js";
import executionRouter from "./routes/execution.route.js";
import submissionRouter from "./routes/submission.route.js";
import playlistRouter from "./routes/playlist.route.js";

const app = express();

// Required when behind reverse proxies (Render, Railway, Vercel, Nginx) so secure cookies work
app.set("trust proxy", 1);

// 1. Dynamic Production CORS
const allowedOrigins = (process.env.CORS_ORIGIN || "http://localhost:5173")
  .split(",")
  .map((origin) => origin.trim());

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (e.g., mobile apps, curl, health checks)
      if (!origin) return callback(null, true);
      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error(`CORS blocked for origin: ${origin}`));
    },
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// 2. Health-Check Endpoint (keeps Neon asleep during routine uptime pings)
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
});

app.get("/", (req, res) => {
  res.json({ message: "Code Leveling api is running!" });
});

// routes
app.use("/api/v1/auth", authRouter);
app.use("/api/v1/problems", problemRouter);
app.use("/api/v1/execute-code", executionRouter);
app.use("/api/v1/submission", submissionRouter);
app.use("/api/v1/playlist", playlistRouter);

export default app;
