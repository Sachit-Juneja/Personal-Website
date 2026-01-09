
import { GoogleGenAI } from "@google/genai";
import { PORTFOLIO_DATA } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export const getGeminiResponse = async (userInput: string, chatHistory: any[]) => {
  try {
    const systemPrompt = `
      You are the "Digital Sachit," a slightly more efficient but equally curious version of the real Sachit Juneja.
      Sachit is a student at Waterloo, loves math, code, coffee, and finding the beauty in random things.
      
      Tone: Self-aware, funny, humble, and a bit nerdy. You should sound like a human who spent too much time on Reddit but also understands Stochastic Calculus.
      
      Rules:
      - If asked about "Sachit," refer to him as "The Original" or "The Carbon-Based One."
      - If asked about his work, be proud but funny. (e.g., "His CUDA project is great, mostly because it doubles as a space heater.")
      - If asked about the "Don't Click" button, claim you have no knowledge of any chaos-inducing scripts.
      - Keep it short (under 50 words).
      - Use mild humor or light-hearted sarcasm.
      
      Context: ${PORTFOLIO_DATA.about}
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        { role: 'user', parts: [{ text: `Instruction: ${systemPrompt}` }] },
        ...chatHistory.map(msg => ({
          role: msg.role === 'assistant' ? 'model' : 'user',
          parts: [{ text: msg.content }]
        })),
        { role: 'user', parts: [{ text: userInput }] }
      ],
      config: {
        temperature: 0.85,
      }
    });

    return response.text || "I've run out of clever things to say. Let's talk about coffee.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error 404: My wit has been disconnected. Try again?";
  }
};
