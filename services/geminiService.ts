
import { GoogleGenAI, Type } from "@google/genai";

const getAIClient = () => {
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

export const getFoodRecommendation = async (userMood: string) => {
  const ai = getAIClient();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `The user says: "${userMood}". 
    Our Full Menu includes:
    - Comida (Main Dishes): Margherita Royale, Pepperoni Inferno, BBQ Smokehouse, Aloha Paradise, Garden Supreme (Pizzas). Signature Gold, Bacon Blast, Spicy Volcano (Burgers).
    - Bebida (Drinks): Craft Cola, Mint Lemonade, Gastro IPA, Berry Soda.
    - Postres (Desserts): Chocolate Lava Cake, Berry Cheesecake, Artisanal Tiramisu, Apple Crumble.
    
    Suggest a COMPLETE MEAL: ONE main dish (Comida), ONE drink (Bebida), AND ONE dessert (Postres) that fits their mood. Explain why the pairing works briefly. Keep it fun, short and appetizing.`,
  });
  return response.text;
};

export const generateDreamBurger = async (prompt: string): Promise<string | null> => {
  const ai = getAIClient();
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        { text: `A hyper-realistic, professional food photography of a gourmet custom burger: ${prompt}. Cinematic lighting, white background, high detail.` }
      ],
    },
    config: {
      imageConfig: {
        aspectRatio: "1:1"
      }
    }
  });

  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  return null;
};

export const findClosestStore = async (lat: number, lng: number) => {
  const ai = getAIClient();
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: "Where is the nearest GastroFlash restaurant to my current location?",
    config: {
      tools: [{ googleMaps: {} }],
      toolConfig: {
        retrievalConfig: {
          latLng: {
            latitude: lat,
            longitude: lng
          }
        }
      }
    },
  });

  const text = response.text;
  const links = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
  return { text, links };
};
