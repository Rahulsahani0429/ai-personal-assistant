
import dns from "node:dns";
dns.setServers(["8.8.8.8", "1.1.1.1"]);

import { MongoClient } from "mongodb";
import { env } from "./env.js";

export const mongoClient = new MongoClient(env.MONGODB_URI);

let database;

export const connectDB = async () => {
  try {
    await mongoClient.connect();

    database = mongoClient.db(env.MONGODB_DB_NAME);

    await database.command({ ping: 1 });

    await database.collection("tasks").createIndex({
      createdAt: -1
    });

    await database.collection("conversations").createIndex(
      { conversationId: 1 },
      { unique: true }
    );

    console.log("MongoDB connected successfully");

    return database;
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    throw error;
  }
};

export const getDB = () => {
  if (!database) {
    throw new Error("Database is not connected");
  }

  return database;
};

export const getCollection = (collectionName) => {
  return getDB().collection(collectionName);
};

