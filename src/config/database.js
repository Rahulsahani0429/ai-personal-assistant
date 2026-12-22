import { MongoClient } from "mongodb";
import { env } from "./env.js";
import dns from "node:dns";
dns.setServers(["8.8.8.8", "1.1.1.1"]);

const client = new MongoClient(env.MONGODB_URI);

let database;

export const connectDB = async () => {
  try {
    await client.connect();
    database = client.db(env.MONGODB_DB_NAME);
    await database.command({ ping: 1 });

    // create indexs
    await database.collection("tasks").createIndex({
      createAt: -1,
    });
    await database.collection("conversations").createIndex(
      {
        createAt: 1,
      },
      {
        unique: true,
      },
    );
    console.log("MongoDB connected successfully")
    return database;
  } catch (error) {
     console.error("MongoDB connection failed:", error.message);
    throw error;

  }
};

export const getDB =() =>{
    if(!database){
         throw new Error("Database is not connected");

    }
    return database;
}
export const getCollection = (collectionName) => {
  return getDB().collection(collectionName);
};

