
import { env } from "../config/env.js";
import {ChatGroq} from '@langchain/groq';

if(!env.GROQ_API_KEY){
     throw new Error("GROQ_API_KEY is missing in .env");

}

export const chatModel = new ChatGroq({
    apiKey:env.GROQ_API_KEY,
    model:env.GROQ_MODEL,
    temperature:0.2
})

export const generateAIResponse = async(question) =>{
    const response = await chatModel.invoke(question);
    return response.content;
}