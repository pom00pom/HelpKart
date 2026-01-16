
import { GoogleGenAI, Type } from "@google/genai";
import { ServiceProvider } from "../types";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async recommendProviders(query: string, providers: ServiceProvider[], language: string = 'en') {
    const providerContext = providers.map(p => 
      `${p.name} (${p.category}): ${p.description}. Rating: ${p.rating}, Distance: ${p.distance}km`
    ).join('\n');

    const response = await this.ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are a helpful local service assistant for HelpKart. A user is looking for help with: "${query}".
      
      Here are the available providers in their area:
      ${providerContext}
      
      Suggest the top 2-3 most relevant providers. Explain why they are a good match. Keep the tone friendly and professional.
      
      IMPORTANT: Please provide your response in the language with ISO code "${language}".`,
      config: {
        temperature: 0.7,
        topP: 0.9,
      }
    });

    return response.text;
  }

  async getAiSearchInsights(query: string, language: string = 'en') {
    const response = await this.ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `The user typed: "${query}". Identify the service category they might need from this list: Plumbing, Electrical, Cleaning, Cooking, Gardening, Tutoring. 
      Also, generate a 1-sentence helpful tip for someone needing this service in the language with ISO code "${language}".`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            detectedCategory: { type: Type.STRING },
            tip: { type: Type.STRING }
          },
          required: ["detectedCategory", "tip"]
        }
      }
    });

    try {
      return JSON.parse(response.text);
    } catch (e) {
      return null;
    }
  }
}

export const geminiService = new GeminiService();
