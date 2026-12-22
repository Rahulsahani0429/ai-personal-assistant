import { z } from "zod";
import { getCollection } from "../config/database.js";

export const conversationSchema = z.object({
  conversationId: z.string().min(1),

  messages: z.array(
    z.object({
      role: z.enum(["human", "assistant"]),
      content: z.string()
    })
  ).default([])
});

export const Conversation = {
  collection() {
    return getCollection("conversations");
  }
};