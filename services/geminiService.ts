import { GoogleGenerativeAI } from "@google/generative-ai";
import { BiasAnalysisResult } from "../types";

// -----------------------------------------------------
//  Load API Key from Vite (.env)
// -----------------------------------------------------
const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

if (!apiKey) {
  throw new Error("❌ Missing VITE_GEMINI_API_KEY in .env file");
}

// -----------------------------------------------------
//  Initialize Model
// -----------------------------------------------------
const genAI = new GoogleGenerativeAI(apiKey);
const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

// -----------------------------------------------------
//  CLEAN JSON RESPONSE
//  Removes ```json, ``` , and extracts pure JSON
// -----------------------------------------------------
function cleanGeminiJSON(text: string): string {
  let cleaned = text
    .replace(/```json/gi, "")
    .replace(/```/g, "")
    .trim();

  // Extract the first { ... } block if extra text surrounds JSON
  const jsonMatch = cleaned.match(/\{[\s\S]*\}/);
  if (jsonMatch) cleaned = jsonMatch[0];

  return cleaned;
}

// -----------------------------------------------------
//  MAIN FUNCTION
// -----------------------------------------------------
export const analyzeTextForBias = async (
  text: string
): Promise<BiasAnalysisResult> => {
  if (!text.trim()) {
    throw new Error("Please enter text to analyze.");
  }

  const prompt = `
Return ONLY valid JSON. No markdown. No backticks. No text outside JSON.

Analyze this text for potential bias (gender, racial, age, socioeconomic, cognitive).

Text: "${text}"

JSON format:
{
  "score": number,
  "explanation": string,
  "suggestions": string[]
}
`;

  try {
    const response = await model.generateContent(prompt);

    const raw =
      response?.response?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!raw) {
      throw new Error("AI returned an empty response.");
    }

    console.log("🔹 RAW GEMINI OUTPUT:");
    console.log(raw);

    const cleaned = cleanGeminiJSON(raw);

    console.log("🔹 CLEANED JSON:");
    console.log(cleaned);

    const parsed = JSON.parse(cleaned) as BiasAnalysisResult;

    return parsed;
  } catch (error: any) {
    console.error("❌ Gemini Parsing Error:", error);
    throw new Error(
      error?.message || "Failed to analyze text. Please check your API key."
    );
  }
};
