
import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
  PORT: z.coerce.number().default(8000),

  NODE_ENV: z
    .enum(["development", "production", "test"])
    .default("development"),

  MONGODB_URI: z.string().min(1),

  MONGODB_DB_NAME: z.string().min(1),

  GROQ_API_KEY: z.string().min(1),

  GROQ_MODEL: z.string().min(1),

  OLLAMA_BASE_URL: z.string().url(),

  OLLAMA_EMBEDDING_MODEL: z.string().min(1),

  VECTOR_COLLECTION: z.string().default("my_knowledge_chunks"),

  VECTOR_INDEX_NAME: z.string().default("my_vector_index"),

  CORS_ORIGIN: z.string().url().default("http://localhost:5173")
});

const validation = envSchema.safeParse(process.env);

if (!validation.success) {
  console.error("Environment validation failed:");
  console.error(validation.error.format());

  process.exit(1);
}

export const env = validation.data;
// import "dotenv/config";
// import { z } from "zod";

// const envSchema = z.object({
//   PORT: z.coerce.number().default(8000),

//   NODE_ENV: z
//     .enum(["development", "production", "test"])
//     .default("development"),

//   MONGODB_URI: z.string().optional(),
//   MONGODB_DB_NAME: z.string().default("ai_personal_assistant"),
//   VECTOR_COLLECTION: z.string().trim().min(1).default("my_knowledge_chunks"),
//   VECTOR_INDEX_NAME: z.string().trim().min(1).default("my_vector_index"),


//   GROQ_API_KEY: z.string().optional(),
//   GROQ_MODEL: z
//     .string()
//     .default("openai/gpt-oss-20b"),

//   OLLAMA_BASE_URL: z.string().default("http://localhost:11434"),

//   OLLAMA_EMBEDDING_MODEL: z.string().default("nomic-embed-text:v1.5"),
// });

// const validation = envSchema.safeParse(process.env);

// if (!validation.success) {
//   console.error("Environment validation failed:");

//   console.error(validation.error.format());

//   process.exit(1);
// }

// export const env = validation.data;
