import express from "express";

import helmet from "helmet";
import cors from "cors";

import { rateLimit } from "express-rate-limit";

import assistantRoutes from "./routes/assistant.routes.js";
import knowledgeRoutes from "./routes/knowledge.routes.js";

import { env } from "./config/env.js";

const app = express();

app.disable("x-powered-by");

app.use(helmet());

app.use(cors({
  origin: env.CORS_ORIGIN
}));

app.use(express.json({
  limit: "1mb"
}));

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many requests. Please try again later."
  }
});

app.use("/api", apiLimiter);

app.use("/api/assistant", assistantRoutes);
app.use("/api/knowledge", knowledgeRoutes);

app.get("/api/health", (req, res) => {
  return res.status(200).json({
    success: true,
    message: "AI Personal Assistant API is running",
    environment: env.NODE_ENV
  });
});

// 404 handler
app.use((req, res) => {
  return res.status(404).json({
    success: false,
    message: "Route not found"
  });
});

// Global error handler
app.use((error, req, res, next) => {
  console.error("Unhandled error:", error.message);

  return res.status(500).json({
    success: false,
    message: "Internal server error"
  });
});

export default app;