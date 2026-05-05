
import { GoogleGenAI, Type } from "@google/genai";
import { PredictionInput, PredictionResult } from "../types";

export const fetchPrediction = async (input: PredictionInput): Promise<PredictionResult> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Predict the future water shortage risk for Bengaluru, ${input.zone} zone in ${input.month} ${input.year}. Focus on long-term climate trends, projected urban density for the late 2020s/early 2030s, and groundwater depletion trajectories.`,
    config: {
      systemInstruction: "You are an advanced Future Climate Predictive Model for Bengaluru's Urban Planning. Provide data-driven projections for the 2026-2035 decade. Return JSON format only.",
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          risk: {
            type: Type.STRING,
            description: "Choose from 'High Risk', 'Low Risk', 'Moderate Risk'"
          },
          explanation: {
            type: Type.STRING,
            description: "A professional analysis of future projections."
          },
          indicators: {
            type: Type.OBJECT,
            properties: {
              rainfall: { type: Type.NUMBER, description: "Projected monthly rainfall in mm" },
              groundwater: { type: Type.NUMBER, description: "Projected groundwater depth in meters" },
              temperature: { type: Type.NUMBER, description: "Predicted average temperature in Celsius" },
              populationDensity: { type: Type.NUMBER, description: "Projected density in persons per sq km" }
            },
            required: ["rainfall", "groundwater", "temperature", "populationDensity"]
          },
          advisories: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "3-4 strategic planning advisories."
          }
        },
        required: ["risk", "explanation", "indicators", "advisories"]
      }
    }
  });

  const jsonStr = response.text.trim();
  return JSON.parse(jsonStr) as PredictionResult;
};
