import express from "express";
import assistantRoutes from "./routes/assistant.routes.js";
const app = express();

// Middleware
app.use(express.json());
app.use("/api/assistant", assistantRoutes);

// Health Check API
app.get("/api/health", (req, res) => {
  return res.status(200).json({
    success: true,
    message: "AI Personal Assistant API is running"
  });
});

export default app;