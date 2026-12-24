import { MongoDBAtlasVectorSearch } from "@langchain/mongodb";

import { getCollection } from "../config/database.js";
import { env } from "../config/env.js";

import { embeddingModel } from "./embedding.service.js";
import { splitKnowledgeDocuments } from "./document.service.js";

const collection = getCollection(env.VECTOR_COLLECTION);

export const vectorStore = new MongoDBAtlasVectorSearch(
  embeddingModel,
  {
    collection,
    indexName: env.VECTOR_INDEX_NAME,
    textKey: "text",
    embeddingKey: "embedding"
  }
);

export const indexKnowledgeDocuments = async () => {
  const documents = await splitKnowledgeDocuments();

  if (documents.length === 0) {
    throw new Error("No knowledge documents found");
  }

  // This demo re-indexes the entire static knowledge base.
  await collection.deleteMany({});

  await vectorStore.addDocuments(documents);

  return {
    totalIndexed: documents.length
  };
};

export const searchKnowledge = async (query, limit = 4) => {
  return await vectorStore.similaritySearch(query, limit);
};

export const getKnowledgeRetriever = () => {
  return vectorStore.asRetriever({
    k: 4
  });
};