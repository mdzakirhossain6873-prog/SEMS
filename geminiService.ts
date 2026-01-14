
import { GoogleGenAI, Type } from "@google/genai";

// Initialize the GoogleGenAI client with the mandatory API_KEY environment variable.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function askAiTutor(question: string, context?: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: question,
      config: {
        systemInstruction: `You are a helpful and friendly educational tutor for Bangladeshi school students. 
        Always explain concepts clearly and step-by-step. 
        If the student asks in Bengali, reply in Bengali. 
        Focus on curriculum topics like Science, Math, and English.
        Context: ${context || 'General tutoring'}`,
      },
    });
    // Correctly accessing .text property as per SDK documentation.
    return response.text;
  } catch (error) {
    console.error("AI Tutor Error:", error);
    return "দুঃখিত, বর্তমানে এআই টিউটর সেবাটি পাওয়া যাচ্ছে না।";
  }
}

export async function generateMcqs(subject: string, topic: string, count: number = 5) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Generate ${count} multiple choice questions for ${subject} on the topic of "${topic}".`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              question: { type: Type.STRING },
              options: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              correctAnswer: { type: Type.INTEGER, description: "Index of the correct option (0-3)" },
              explanation: { type: Type.STRING }
            },
            required: ["question", "options", "correctAnswer"]
          }
        }
      },
    });
    // Access response text property and handle potential undefined before parsing JSON.
    const jsonStr = response.text || "[]";
    return JSON.parse(jsonStr);
  } catch (error) {
    console.error("MCQ Generation Error:", error);
    return [];
  }
}
