import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult, AnalysisSchema, HeartStatus } from "../types";

const API_KEY = process.env.API_KEY || '';

const ai = new GoogleGenAI({ apiKey: API_KEY });

// Helper to convert Blob to Base64
const blobToBase64 = (blob: Blob): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      // Remove data url prefix (e.g., "data:audio/webm;base64,")
      const base64Content = base64String.split(',')[1];
      resolve(base64Content);
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
};

export const analyzeHeartSound = async (audioBlob: Blob): Promise<AnalysisResult> => {
  try {
    const base64Audio = await blobToBase64(audioBlob);

    const prompt = `
      You are an expert cardiologist AI assistant. 
      Analyze the provided audio recording, which is taken from a smartphone microphone placed against a human chest.
      
      Tasks:
      1. Listen for heart sounds (S1 'lub', S2 'dub').
      2. Identify regularity and rhythm.
      3. Detect any abnormal sounds like murmurs, clicks, or rubs.
      4. Assess background noise levels. If the audio is too noisy to reliably hear heart sounds, classify as "Inconclusive".
      
      Note: Smartphone microphones capture ambient noise. Focus on the low-frequency rhythmic thumping.
      
      Provide a structured analysis.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: {
        parts: [
          { text: prompt },
          {
            inlineData: {
              mimeType: audioBlob.type || 'audio/webm',
              data: base64Audio
            }
          }
        ]
      },
      config: {
        responseMimeType: 'application/json',
        responseSchema: AnalysisSchema,
        temperature: 0.2 // Lower temperature for more consistent medical-style analysis
      }
    });

    if (response.text) {
      const result = JSON.parse(response.text) as AnalysisResult;
      return result;
    } else {
      throw new Error("No response text from Gemini");
    }
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    // Fallback error result
    return {
      status: HeartStatus.INCONCLUSIVE,
      confidence: 0,
      heartRate: null,
      explanation: "We encountered an error analyzing your recording. Please try again.",
      recommendation: "Ensure you are in a quiet room and the microphone is pressed firmly against your chest."
    };
  }
};
