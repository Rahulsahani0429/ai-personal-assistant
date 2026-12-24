import app from "./app.js";
import { env } from "./config/env.js";
import { connectDB } from "./config/database.js";
import { initializeMemory } from "./services/memory.service.js";

const startServer = async () => {
  try {
    await connectDB();
    await initializeMemory();

    app.listen(env.PORT, () => {
      console.log(`Server running on port ${env.PORT}`);
      console.log(`Environment: ${env.NODE_ENV}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();