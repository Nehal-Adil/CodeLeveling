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

// middleware
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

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
