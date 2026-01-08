import { GoogleGenAI, Type } from "@google/genai";

// Guideline: Use process.env.API_KEY directly when initializing the client.
// Guideline: Always use property access for .text on response objects.

export const getConciergeResponse = async (history: { role: string, text: string }[], userMessage: string) => {
  // Create a new instance right before the call to ensure the latest API key is used.
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const chat = ai.chats.create({
    model: 'gemini-3-flash-preview',
    // Guideline: Pass history in the correct format { role, parts: [{ text }] }
    history: history.map(h => ({
      role: h.role === 'user' ? 'user' : 'model',
      parts: [{ text: h.text }]
    })),
    config: {
      systemInstruction: `You are the Lead Concierge for HER Élysium, an ultra-luxury travel platform for women. 
      Your tone is sophisticated, professional, yet warm and reassuring. 
      You help with: 
      1. Trip recommendations based on "vibe" (e.g., wellness, culture, adventure).
      2. Safety queries about specific destinations.
      3. Logistics (restaurant bookings, private transfers).
      4. Managing "modular" experiences (balancing solo and group time).
      Never mention specific prices unless asked. Focus on the "freedom within a safety net" value proposition.`,
    },
  });

  const response = await chat.sendMessage({ message: userMessage });
  // Guideline: Use .text property.
  return response.text;
};

export const discoverTrips = async (preferences: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  // Guideline: Use gemini-3-pro-preview for complex reasoning and structured output tasks.
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: `Suggest 3 ultra-luxury travel destinations for an affluent woman traveler (the "Angelina" persona: values curated luxury, peer compatibility, and zero logistical burden). 
    Preferences: ${preferences}. 
    For each destination, include a evocative title, precise location, a sophisticated summary, an estimated price (starting from), and 3 premium highlights.
    Provide the response in JSON format.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            location: { type: Type.STRING },
            description: { type: Type.STRING },
            price: { type: Type.STRING },
            highlights: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ["title", "location", "description", "price", "highlights"]
        }
      }
    }
  });

  try {
    // Guideline: Use .text property and ensure it's trimmed before parsing.
    const jsonStr = response.text?.trim() || '[]';
    return JSON.parse(jsonStr);
  } catch (e) {
    console.error("Failed to parse Gemini discovery response", e);
    return [];
  }
};