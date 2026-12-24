import { tool } from "langchain";
import { z } from "zod";

import { Task } from "../models/Task.js";

export const createTaskTool = tool(
  async ({ title, description }) => {
    const validation = z.object({
      title: z.string().min(1).max(150),
      description: z.string().max(1000).optional()
    }).safeParse({ title, description });

    if (!validation.success) {
      return "Invalid task details.";
    }

    const task = {
      ...validation.data,
      status: "pending",
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const result = await Task.collection().insertOne(task);

    return `Task created successfully. Task ID: ${result.insertedId}`;
  },
  {
    name: "create_task",
    description: "Create a new task for the user.",
    schema: z.object({
      title: z.string().min(1).max(150),
      description: z.string().max(1000).optional()
    })
  }
);

export const getTasksTool = tool(
  async () => {
    const tasks = await Task.collection()
      .find({})
      .sort({ createdAt: -1 })
      .limit(20)
      .toArray();

    if (tasks.length === 0) {
      return "No tasks found.";
    }

    return JSON.stringify(
      tasks.map((task) => ({
        id: task._id,
        title: task.title,
        status: task.status
      }))
    );
  },
  {
    name: "get_tasks",
    description: "Get the latest tasks from the database.",
    schema: z.object({})
  }
);