
import { GoogleGenAI, Type } from "@google/genai";
import { MENU_ITEMS } from "../constants.ts";

export async function getDishRecommendation(userPreference: string) {
  const apiKey = process.env.API_KEY;
  if (!apiKey) return null;

  const ai = new GoogleGenAI({ apiKey });
  const menuList = MENU_ITEMS.map(item => `${item.name}: ${item.description}`).join('\n');
  
  const prompt = `A customer says: "${userPreference}". 
  Based on the following menu from Sigdi Restaurant, suggest the single best dish for them. 
  Explain why in one short, appetizing sentence.
  
  Menu:
  ${menuList}`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            dishName: { type: Type.STRING },
            reason: { type: Type.STRING }
          },
          required: ["dishName", "reason"]
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini Error:", error);
    return null;
  }
}
