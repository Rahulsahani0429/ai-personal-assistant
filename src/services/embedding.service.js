import { OllamaEmbeddings } from "@langchain/ollama";
import { env } from "../config/env.js";

export const embeddingModel = new OllamaEmbeddings({
  model:env.OLLAMA_EMBEDDING_MODEL,
  baseUrl: env.OLLAMA_BASE_URL
});

export const generateDocumentEmbeddings = async (texts) => {
  return await embeddingModel.embedDocuments(texts);
};

export const generateQueryEmbedding = async (text) => {
  return await embeddingModel.embedQuery(text);
};