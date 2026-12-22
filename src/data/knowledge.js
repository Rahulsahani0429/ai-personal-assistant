export const knowledgeData = [
  {
    id: "doc-001",
    title: "LangChain Fundamentals",
    category: "AI",

    content: `
      LangChain is a framework used to build applications
      powered by Large Language Models.

      It provides integrations for chat models, prompts,
      document loaders, embeddings, vector stores,
      retrievers, chains and agents.

      Developers use LangChain to connect different
      AI components and build applications.
    `
  },

  {
    id: "doc-002",
    title: "Vector Database",
    category: "Database",

    content: `
      A vector database stores numerical vectors called
      embeddings.

      Embeddings represent the semantic meaning of text.

      Vector databases perform similarity search to find
      documents with similar meanings.

      MongoDB Atlas Vector Search provides vector search
      capabilities inside MongoDB Atlas.
    `
  },

  {
    id: "doc-003",
    title: "Retrieval Augmented Generation",
    category: "RAG",

    content: `
      RAG stands for Retrieval Augmented Generation.

      RAG retrieves relevant information from external
      knowledge sources and provides that information
      to a Large Language Model as context.

      This helps the model generate answers based on
      the provided knowledge.
    `
  }
];