import { Type } from "@google/genai";

export enum AppState {
  WELCOME = 'WELCOME',
  INSTRUCTIONS = 'INSTRUCTIONS',
  RECORDING = 'RECORDING',
  ANALYZING = 'ANALYZING',
  RESULT = 'RESULT',
  ERROR = 'ERROR'
}

export enum HeartStatus {
  NORMAL = 'Normal',
  ABNORMAL = 'Abnormal',
  MURMUR = 'Possible Murmur',
  INCONCLUSIVE = 'Inconclusive'
}

export interface AnalysisResult {
  status: HeartStatus;
  confidence: number;
  heartRate: number | null;
  explanation: string;
  recommendation: string;
}

export const AnalysisSchema = {
  type: Type.OBJECT,
  properties: {
    status: {
      type: Type.STRING,
      enum: [HeartStatus.NORMAL, HeartStatus.ABNORMAL, HeartStatus.MURMUR, HeartStatus.INCONCLUSIVE],
      description: "The classification of the heart sound."
    },
    confidence: {
      type: Type.NUMBER,
      description: "Confidence score between 0 and 100."
    },
    heartRate: {
      type: Type.NUMBER,
      description: "Estimated heart rate in BPM, or null if undetectible."
    },
    explanation: {
      type: Type.STRING,
      description: "A plain language explanation of the findings."
    },
    recommendation: {
      type: Type.STRING,
      description: "Actionable advice for the user."
    }
  },
  required: ["status", "confidence", "explanation", "recommendation"]
};
