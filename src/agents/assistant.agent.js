import { createAgent } from "langchain";
import { chatModel } from "../services/model.service.js";
import { getCheckpointer } from "../services/memory.service.js";
import { calculatorTool } from "../tools/calculator.tool.js";
import { knowledgeTool } from "../tools/knowledge.tool.js";
import { createTaskTool, getTasksTool } from "../tools/task.tool.js";

const tools = [
  calculatorTool,
  knowledgeTool,
  createTaskTool,
  getTasksTool,
];

const SYSTEM_PROMPT = `
You are an AI Personal Knowledge and Productivity Assistant.
Use tools when required.
Remember the conversation context available in the current thread.
Never invent task or knowledge database results.
Be helpful and concise.
`.trim();

// Singleton instance (sirf tab banega jab pehli API request aayegi)
let agentInstance = null;

export const createAssistantAgent = () => {
  if (!agentInstance) {
    agentInstance = createAgent({
      model: chatModel,
      tools,
      checkpointer: getCheckpointer(),
      systemPrompt: SYSTEM_PROMPT,
    });
  }
  return agentInstance;
};
