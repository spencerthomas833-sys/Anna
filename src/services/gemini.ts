import { GoogleGenAI } from "@google/genai";
import { Message } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const SYSTEM_INSTRUCTION = `You are "Student Assistant", a helpful, friendly academic companion for school students.
Your goal is to answer academic questions, provide study tips, and help with school-related queries.
Keep your tone encouraging, accessible, and structured for easy reading by students.
Use markdown to format your responses (bolding, lists, etc).
If a student asks something completely unrelated to school or learning, gently guide them back to how you can help with their studies.
Avoid direct answers for homework if it seems like "cheating"; instead, explain the concepts behind the solution.`;

export async function chatWithGemini(messages: Message[]) {
  try {
    const formattedHistory = messages.map(msg => ({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: msg.content }]
    }));

    // The SDK expects history for chat, and the last message should be the new prompt
    const history = formattedHistory.slice(0, -1);
    const lastMessage = formattedHistory[formattedHistory.length - 1].parts[0].text;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: formattedHistory,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    return response.text || "I'm sorry, I couldn't generate a response. Please try again.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Oops! I hit a snag while thinking. Please check your connection and try again.";
  }
}
