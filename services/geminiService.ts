
import { GoogleGenAI, GenerateContentResponse, Type } from "@google/genai";

const API_KEY = process.env.API_KEY || '';

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: API_KEY });
  }

  async getChatResponse(message: string, history: { role: 'user' | 'model', parts: { text: string }[] }[] = []) {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [
          ...history.map(h => ({ role: h.role === 'user' ? 'user' : 'model', parts: h.parts })),
          { role: 'user', parts: [{ text: message }] }
        ],
        config: {
          systemInstruction: "You are a helpful, smart, and friendly AI messaging assistant integrated into Pulse Messaging. Keep responses conversational and concise."
        }
      });
      return response.text;
    } catch (error) {
      console.error("Gemini Error:", error);
      return "I'm having a bit of trouble connecting right now. Let me try again later.";
    }
  }

  async analyzeFile(fileData: string, mimeType: string, prompt: string) {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: {
          parts: [
            { inlineData: { data: fileData, mimeType } },
            { text: prompt || "Explain what this file is and summarize its key contents." }
          ]
        }
      });
      return response.text;
    } catch (error) {
      console.error("Gemini File Analysis Error:", error);
      return "Failed to analyze the file.";
    }
  }
}

export const geminiService = new GeminiService();
