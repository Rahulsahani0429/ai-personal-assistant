import { Router } from "express";
import { z } from "zod";
import { randomUUID } from "node:crypto";

import { createAssistantAgent } from "../agents/assistant.agent.js";
import {
  saveConversationTurn,
  getConversationHistory,
} from "../services/memory.service.js";
import { askKnowledgeQuestion } from "../services/rag.service.js";
import { generateAIResponse } from "../services/model.service.js";
import { generatePromptResponse } from "../services/prompt.service.js";

const router = Router();

const chatSchema = z.object({
  question: z.string().trim().min(1).max(4000),
});

const personalAssistantSchema = z.object({
  conversationId: z.string().min(1).optional(),
  question: z.string().trim().min(1).max(4000),
});

// 1. Basic Chat Route
router.post("/chat", async (req, res) => {
  try {
    const validation = chatSchema.safeParse(req.body);
    if (!validation.success) {
      return res.status(400).json({
        success: false,
        errors: validation.error.format(),
      });
    }

    const { question } = validation.data;
    const answer = await generateAIResponse(question);

    return res.status(200).json({
      success: true,
      User_Question: question,
      AI_Answer: answer,
    });
  } catch (error) {
    console.error("Chat error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Failed to generate AI response",
    });
  }
});

// 2. Prompt Route
router.post("/prompt", async (req, res) => {
  try {
    const validation = chatSchema.safeParse(req.body);
    if (!validation.success) {
      return res.status(400).json({
        success: false,
        errors: validation.error.format(),
      });
    }

    const { question } = validation.data;
    const answer = await generatePromptResponse(question);

    return res.status(200).json({
      success: true,
      question,
      answer,
    });
  } catch (error) {
    console.error("Prompt error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Failed to generate prompt response",
    });
  }
});

// 3. RAG Knowledge Route
router.post("/ask", async (req, res) => {
  try {
    const validation = chatSchema.safeParse(req.body);
    if (!validation.success) {
      return res.status(400).json({
        success: false,
        errors: validation.error.format(),
      });
    }

    const { question } = validation.data;
    const answer = await askKnowledgeQuestion(question);

    return res.status(200).json({
      success: true,
      question,
      answer,
    });
  } catch (error) {
    console.error("RAG error:", error.message);
    return res.status(500).json({
      success: false,
      message: "RAG request failed",
    });
  }
});

// 4. Stateless/Default Thread Agent Route
router.post("/agent", async (req, res) => {
  try {
    const validation = chatSchema.safeParse(req.body);
    if (!validation.success) {
      return res.status(400).json({
        success: false,
        errors: validation.error.format(),
      });
    }

    const { question } = validation.data;

    // Request aane par agent get karein (tab tak memory initialize ho chuki hogi)
    const agent = createAssistantAgent();

    const result = await agent.invoke(
      {
        messages: [{ role: "user", content: question }],
      },
      {
        configurable: { thread_id: `stateless-${randomUUID()}` },
      }
    );

    const lastMessage = result.messages.at(-1);
    const answer =
      typeof lastMessage.content === "string"
        ? lastMessage.content
        : JSON.stringify(lastMessage.content);

    return res.status(200).json({
      success: true,
      question,
      answer,
    });
  } catch (error) {
    console.error("Agent error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Agent execution failed",
    });
  }
});

// 5. Stateful Personal Assistant Route (With Memory & DB History)
router.post("/personal-assistant", async (req, res) => {
  try {
    const validation = personalAssistantSchema.safeParse(req.body);
    if (!validation.success) {
      return res.status(400).json({
        success: false,
        errors: validation.error.format(),
      });
    }

    const conversationId = validation.data.conversationId || randomUUID();
    const { question } = validation.data;

    const agent = createAssistantAgent();

    const result = await agent.invoke(
      {
        messages: [{ role: "user", content: question }],
      },
      {
        configurable: { thread_id: conversationId },
      }
    );

    const lastMessage = result.messages.at(-1);
    const answer =
      typeof lastMessage.content === "string"
        ? lastMessage.content
        : JSON.stringify(lastMessage.content);

    await saveConversationTurn({
      conversationId,
      question,
      answer,
    });

    return res.status(200).json({
      success: true,
      conversationId,
      question,
      answer,
    });
  } catch (error) {
    console.error("Personal assistant error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Personal assistant request failed",
    });
  }
});

// 6. Get Conversation History Route
router.get("/history/:conversationId", async (req, res) => {
  try {
    const { conversationId } = req.params;

    const conversation = await getConversationHistory(conversationId);

    if (!conversation) {
      return res.status(404).json({
        success: false,
        message: "Conversation not found",
      });
    }

    return res.status(200).json({
      success: true,
      conversation,
    });
  } catch (error) {
    console.error("History error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Unable to retrieve conversation",
    });
  }
});

export default router;
