import { ChatPromptTemplate } from "@langchain/core/prompts";

import { StringOutputParser } from
  "@langchain/core/output_parsers";

import { RunnableSequence } from
  "@langchain/core/runnables";

import { chatModel } from "./model.service.js";

import {
  getKnowledgeRetriever
} from "./vectorStore.service.js";

const formatDocuments = (documents) => {
  return documents
    .map((document) => {
      return `
Title: ${document.metadata.title}

Content:
${document.pageContent}
`;
    })
    .join("\n\n");
};

const ragPrompt = ChatPromptTemplate.fromMessages([
  [
    "system",
    `You are an AI knowledge assistant.

Answer the user's question using only the provided context.

If the answer is not available in the context,
clearly say that you do not have enough information.

Do not invent facts.

Context:
{context}`
  ],
  [
    "human",
    "{question}"
  ]
]);

let ragChain = null;

const getRagChain = () => {
  if (!ragChain) {
    const retriever = getKnowledgeRetriever();

    ragChain = RunnableSequence.from([
      {
        context: async (input) => {
          const documents = await retriever.invoke(input.question);

          return formatDocuments(documents);
        },

        question: (input) => input.question
      },

      ragPrompt,

      chatModel,

      new StringOutputParser()
    ]);
  }

  return ragChain;
};

export const askKnowledgeQuestion = async (question) => {
  return await getRagChain().invoke({
    question
  });
};