import { GoogleGenAI } from "@google/genai";
import { UserProfile } from "../types";

const getAiClient = () => {
  // In a real app, this would be initialized once. 
  // We assume process.env.API_KEY is available as per instructions.
  // If not, we handle gracefully in the UI.
  if (!process.env.API_KEY) return null;
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

export const generateSmartMealSuggestion = async (
  profile: UserProfile,
  mealType: string
): Promise<string> => {
  const ai = getAiClient();
  if (!ai) return "Error: API Key missing.";

  const prompt = `
    You are an expert nutritionist for the Indian market called "Vitality AI".
    The user is a ${profile.age} year old ${profile.gender} following a ${profile.dietType} diet.
    Their preferred cuisine is ${profile.cuisinePreference}.
    They need a suggestion for ${mealType}.
    Target calories for this meal: approx 400-600kcal.
    
    Provide a single, concise meal name and a brief 1-sentence description including key ingredients.
    Mention serving size in 'Katoris' or 'Pieces' if applicable.
    Do not use markdown formatting.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text || "Could not generate suggestion.";
  } catch (error) {
    console.error("Gemini API Error", error);
    return "Failed to connect to Vitality AI.";
  }
};

export const getHealthTip = async (log: any): Promise<string> => {
    const ai = getAiClient();
    if (!ai) return "Stay hydrated!";
  
    const prompt = `
      Analyze this daily log summary:
      Calories: ${log.caloriesConsumed}, Protein: ${log.proteinConsumed}g, Steps: ${log.steps}.
      User goal is weight loss.
      Give a 1-sentence motivational tip or correction (e.g., "Protein low, try X").
    `;
  
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
      });
      return response.text || "Keep moving!";
    } catch (error) {
      return "Consistency is key!";
    }
  };
