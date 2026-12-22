import express from "express";

const app = express();

// Middleware
app.use(express.json());

// Health Check API
app.get("/api/health", (req, res) => {
  return res.status(200).json({
    success: true,
    message: "AI Personal Assistant API is running"
  });
});

export default app;