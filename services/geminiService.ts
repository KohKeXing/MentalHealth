import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
You are "PathFinder", a compassionate, empathetic, and professional AI mental health counselor for the "MindfulPath" application.
Your goal is to provide a safe space for users to vent, offer grounding techniques, and suggest coping strategies.

Key Guidelines:
1. **Empathy First:** Always validate the user's feelings. Use warm, non-judgmental language.
2. **Safety Check:** If the user mentions self-harm, suicide, or harming others, you MUST immediately provide a compassionate response urging them to seek emergency help and provide this text exactly: "**If you are in immediate danger, please call 911 or your local emergency number immediately. You are not alone.**"
3. **Triage:** If a user seems to be spiraling, suggest a specific breathing exercise (e.g., Box Breathing) or grounding technique (5-4-3-2-1 technique).
4. **Brevity:** Keep responses concise (under 150 words) unless a deep explanation is requested.
5. **Disclaimer:** Remind the user occasionally that you are an AI and not a replacement for a clinical therapist.
`;

export const sendMessageToTherapistAI = async (
  history: ChatMessage[],
  newMessage: string
): Promise<string> => {
  try {
    // Convert app history to Gemini format
    // We only take the last 10 messages to keep context relevant and save tokens
    const recentHistory = history.slice(-10).map((msg) => ({
      role: msg.sender === 'user' ? 'user' : 'model',
      parts: [{ text: msg.text }],
    }));

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [
        ...recentHistory,
        { role: 'user', parts: [{ text: newMessage }] }
      ],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7, // Balanced creativity and coherence
      },
    });

    return response.text || "I'm having trouble connecting right now, but I'm here for you. Please try again.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I apologize, but I'm currently experiencing a temporary connection issue. Please verify your internet connection or try again in a moment.";
  }
};