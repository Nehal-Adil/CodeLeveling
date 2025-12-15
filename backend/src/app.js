import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

// import routes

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

export default app;
