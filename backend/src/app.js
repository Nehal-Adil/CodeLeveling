import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

// import routes
import authRouter from "./routes/auth.route.js";

const app = express();

// middleware
app.use(cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.get("/", (req, res) => {
  res.json({ message: "Code Leveling api is running!" });
});

// routes
app.use("/api/v1/auth", authRouter);

export default app;
