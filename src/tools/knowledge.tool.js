import { tool } from "langchain";
import { z } from "zod";

import {
  searchKnowledge
} from "../services/vectorStore.service.js";

export const knowledgeTool = tool(
  async ({ query }) => {
    const documents = await searchKnowledge(query, 4);

    if (documents.length === 0) {
      return "No relevant knowledge documents found.";
    }

    return documents.map((doc) => {
      return `
Title: ${doc.metadata.title}

Content: ${doc.pageContent}
`;
    }).join("\n\n");
  },
  {
    name: "search_knowledge",
    description: "Search the user's stored knowledge base.",
    schema: z.object({
      query: z.string().min(1).max(1000)
    })
  }
);