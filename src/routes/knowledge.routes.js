import { Router } from "express";
import { z } from "zod";
import {
  indexKnowledgeDocuments,
  searchKnowledge
} from "../services/vectorStore.service.js";

import {
  splitKnowledgeDocuments
} from "../services/document.service.js";

import {
  generateDocumentEmbeddings,
  generateQueryEmbedding
} from "../services/embedding.service.js";

const router = Router();

router.post("/process", async (req, res) => {
  try {
    const chunks = await splitKnowledgeDocuments();

    if (chunks.length === 0) {
      return res.status(400).json({
        success: false,
        message: "No documents found"
      });
    }

    const texts = chunks.map((chunk) => chunk.pageContent);

    const embeddings = await generateDocumentEmbeddings(texts);

    return res.status(200).json({
      success: true,

      totalChunks: chunks.length,

      embeddingDimensions: embeddings[0].length,

      documents: chunks.map((chunk, index) => ({
        content: chunk.pageContent,
        metadata: chunk.metadata,
        embeddingDimensions: embeddings[index].length
      }))
    });

  } catch (error) {
    console.error("Document processing error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Document processing failed"
    });
  }
});

router.post("/embed-query", async (req, res) => {
  try {
    const schema = z.object({
      query: z.string().trim().min(1).max(2000)
    });

    const validation = schema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        errors: validation.error.format()
      });
    }

    const { query } = validation.data;

    const embedding = await generateQueryEmbedding(query);

    return res.status(200).json({
      success: true,
      query,
      dimensions: embedding.length,
      embeddingPreview: embedding.slice(0, 10)
    });

  } catch (error) {
    console.error("Query embedding error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Query embedding failed"
    });
  }
});
router.post("/index", async (req, res) => {
  try {
    const result = await indexKnowledgeDocuments();

    return res.status(200).json({
      success: true,
      message: "Knowledge indexed successfully",
      ...result
    });
  } catch (error) {
    console.error("Indexing error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Knowledge indexing failed"
    });
  }
});

router.post("/search", async (req, res) => {
  try {
    const schema = z.object({
      query: z.string().trim().min(1).max(2000)
    });

    const validation = schema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        errors: validation.error.format()
      });
    }

    const documents = await searchKnowledge(
      validation.data.query,
      4
    );

    return res.status(200).json({
      success: true,
      totalResults: documents.length,
      results: documents.map((doc) => ({
        content: doc.pageContent,
        metadata: doc.metadata
      }))
    });
  } catch (error) {
    console.error("Search error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Knowledge search failed"
    });
  }
});

export default router;