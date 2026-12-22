import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
  PORT: z.coerce.number().default(8000),

  NODE_ENV: z
    .enum(["development", "production", "test"])
    .default("development"),

  MONGODB_URI: z.string().optional(),
  MONGODB_DB_NAME: z.string().default("ai_personal_assistant"),

  GROQ_API_KEY: z.string().optional(),
    GROQ_MODEL: z
    .string()
    .default("openai/gpt-oss-20b"),

  OLLAMA_BASE_URL: z.string().default("http://localhost:11434"),

  OLLAMA_EMBEDDING_MODEL: z.string().default("nomic-embed-text:v1.5"),
});

const validation = envSchema.safeParse(process.env);

if (!validation.success) {
  console.error("Environment validation failed:");

  console.error(validation.error.format());

  process.exit(1);
}

export const env = validation.data;
