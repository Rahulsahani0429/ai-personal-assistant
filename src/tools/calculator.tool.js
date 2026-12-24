import { tool } from "langchain";
import { z } from "zod";
import { evaluate } from "mathjs";

export const calculatorTool = tool(
  async ({ expression }) => {
    if (!/^[0-9+\-*/().\s]+$/.test(expression)) {
      return "Invalid mathematical expression.";
    }

    try {
      const result = evaluate(expression);

      if (typeof result !== "number" || !Number.isFinite(result)) {
        return "Invalid calculation result.";
      }

      return `Calculation result: ${result}`;
    } catch {
      return "Unable to calculate this expression.";
    }
  },
  {
    name: "calculator",
    description: "Calculate basic arithmetic expressions.",
    schema: z.object({
      expression: z.string().min(1).max(100)
    })
  }
);