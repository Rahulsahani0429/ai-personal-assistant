import { Router } from "express";
import { z} from 'zod';
import { generateAIResponse } from "../services/model.service.js";
import { generatePromptResponse } from "../services/prompt.service.js";
const router = Router();

const chatSchema = z.object({
    question:z.string().trim().min(1).max(4000)
})

router.post('/chat',async(req,res) =>{
    try {
        const validation = chatSchema.safeParse(req.body);
        if(!validation.success){
            return res.status(400).json({
                success:false,
                errors:validation.error.format()
            })
        }
        
        const {question} =validation.data;
        const answer = await generateAIResponse(question)
        return res.status(200).json({
            success:true,
            User_Question:question,
            AI_Answer:answer
        })
    } catch (error) {
          console.error("Chat error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to generate AI response"
    });
        
    }
});
router.post("/prompt", async (req, res) => {
  try {
    const validation = chatSchema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        errors: validation.error.format()
      });
    }

    const { question } = validation.data;

    const answer = await generatePromptResponse(question);

    return res.status(200).json({
      success: true,
      question,
      answer
    });

  } catch (error) {
    console.error("Prompt error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to generate prompt response"
    });
  }
});

export default router;