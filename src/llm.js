
import "dotenv/config";
import { ChatGroq } from "@langchain/groq";

const llm = new ChatGroq({
    apiKey: process.env.GROQ_API_KEY,
    model: "openai/gpt-oss-120b",
    temperature: 0.3,
});

export const getLlmResponse = async (prompt) => {
    const response = await llm.invoke(prompt);
    return response.content;
};
