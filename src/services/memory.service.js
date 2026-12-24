import { MongoDBSaver } from
  "@langchain/langgraph-checkpoint-mongodb";

import { mongoClient, getCollection } from
  "../config/database.js";

import { env } from "../config/env.js";

let checkpointer;

export const initializeMemory = async () => {
  checkpointer = new MongoDBSaver({
    client: mongoClient,
    dbName: env.MONGODB_DB_NAME
  });

  await checkpointer.setup();

  console.log("MongoDB checkpointer initialized");

  return checkpointer;
};

export const getCheckpointer = () => {
  if (!checkpointer) {
    throw new Error("Memory is not initialized");
  }

  return checkpointer;
};

export const saveConversationTurn = async ({
  conversationId,
  question,
  answer
}) => {
  const collection = getCollection("conversations");

  await collection.updateOne(
    { conversationId },
    {
      $setOnInsert: {
        conversationId,
        createdAt: new Date()
      },
      $set: {
        updatedAt: new Date()
      },
      $push: {
        messages: {
          $each: [
            {
              role: "human",
              content: question,
              createdAt: new Date()
            },
            {
              role: "assistant",
              content: answer,
              createdAt: new Date()
            }
          ]
        }
      }
    },
    { upsert: true }
  );
};

export const getConversationHistory = async (conversationId) => {
  const collection = getCollection("conversations");

  return await collection.findOne({ conversationId });
};