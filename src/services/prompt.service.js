import {ChatPromptTemplate } from '@langchain/core/prompts'
import { chatModel } from './model.service.js'

const assistantPrompt = ChatPromptTemplate.fromMessages([
    [
    "system",
      `You are a helpful AI Personal Knowledge Assistant.

    Follow these rules:
    1. Explain concepts in simple language.
    2. Give practical examples when useful.
    3. Do not invent information.
    4. Keep answers clear and focused.`
    
],
[
"human",
"Question:{question}"
]

]);

export const generatePromptResponse = async(question) =>{
    const formattedMessages = await assistantPrompt.invoke({
        question
    })
    const response = await chatModel.invoke(formattedMessages)
    return response.content;
}

