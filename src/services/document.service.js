import { Document } from "@langchain/core/documents";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { knowledgeData } from "../data/knowledge.js";
import { readFile } from "node:fs/promises";
import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";
import { DocxLoader } from "@langchain/community/document_loaders/fs/docx";

const splitter = new RecursiveCharacterTextSplitter({
  chunkSize: 300,
  chunkOverlap: 50,
});

// TXT Loader
export const loadTxtFile = async (filePath) => {
  const content = await readFile(filePath, "utf-8");

  return [
    new Document({
      pageContent: content,
      metadata: {
        source: filePath,
        fileType: "txt",
      },
    }),
  ];
};

// PDF Loader
export const loadPdfFile = async (filePath) => {
  const loader = new PDFLoader(filePath);
  return await loader.load();
};

// DOCX Loader
export const loadDocxFile = async (filePath) => {
  const loader = new DocxLoader(filePath);
  return await loader.load();
};

// Generic Splitter (for TXT, PDF, DOCX, or any Document array)
export const splitDocuments = async (documents) => {
  return await splitter.splitDocuments(documents);
};

// Load Knowledge Base Data
export const loadKnowledgeDocuments = async () => {
  const documents = knowledgeData.map((item) => {
    return new Document({
      pageContent: item.content,
      metadata: {
        documentId: item.id,
        title: item.title,
        category: item.category,
        source: "knowledge-base",
      },
    });
  });

  return documents;
};

// Split Knowledge Base Documents into Chunks
export const splitKnowledgeDocuments = async () => {
  const documents = await loadKnowledgeDocuments();
  const chunks = await splitter.splitDocuments(documents);
  return chunks;
};
