
import { GoogleGenAI, Type } from "@google/genai";
import { EmotionInput, FlowerSuggestion } from "../types";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }

  async analyzeEmotions(input: EmotionInput): Promise<FlowerSuggestion> {
    const prompt = `
      Analyze this gift-giving scenario and suggest a perfect, sophisticated, and deeply personalized bouquet.
      Occasion: ${input.occasion}
      Relationship: ${input.relationship}
      Mood: ${input.mood}
      Personal Story: ${input.message}

      Aesthetic Guidelines:
      - Style: High-end florist style, exclusive, artistic, and modern.
      - Wrapping: Sophisticated textures (silk, matte film, premium paper), layered for volume, elegant ribbons.
      - Arrangement: Focus on deep emotional connection through color harmony and floral variety.
      
      Provide your response in JSON format including:
      - name: A poetic, unique name for the bouquet (in Vietnamese or English)
      - meaning: The emotional vibration or vibe of the suggestion
      - reason: A personalized explanation of why this fits the user's emotional story
      - suggestedMessage: A beautifully written emotional message
      - flowers: An array of 3-5 specific flowers that match the sentiment (e.g., Peony, Ranunculus, English Rose, Sweet Pea, Anemone)
    `;

    const response = await this.ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            meaning: { type: Type.STRING },
            reason: { type: Type.STRING },
            suggestedMessage: { type: Type.STRING },
            flowers: { type: Type.ARRAY, items: { type: Type.STRING } },
          },
          required: ["name", "meaning", "reason", "suggestedMessage", "flowers"]
        }
      }
    });

    return JSON.parse(response.text);
  }

  async generateBouquetImage(suggestion: FlowerSuggestion): Promise<string | undefined> {
    const prompt = `A professional 4K 3D digital render of an exclusive, artistic bouquet named "${suggestion.name}". 
    Features: ${suggestion.flowers.join(", ")}. 
    Wrapping: Premium layered aesthetic with matte finishes and silk ribbon. 
    Mood: ${suggestion.meaning}. 
    Aesthetic: High-end florist photography style, neutral soft background, natural sunlight, extremely detailed petals and textures. Hyper-realistic.`;
    
    const response = await this.ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: { parts: [{ text: prompt }] },
      config: {
        imageConfig: {
          aspectRatio: "3:4"
        }
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return undefined;
  }
}

export const geminiService = new GeminiService();
