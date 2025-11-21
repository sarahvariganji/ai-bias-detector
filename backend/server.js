import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

app.post("/api/analyze", async (req, res) => {
  try {
    const { text } = req.body;

    if (!text || text.trim() === "") {
      return res.status(400).json({ error: "No text provided" });
    }

    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

    const prompt = `
      Analyze this text for bias. Return JSON only:
      {
        "score": number,
        "explanation": string,
        "suggestions": string[]
      }

      Text: "${text}"
    `;

    const output = await model.generateContent(prompt);
    const raw = output.response.candidates[0].content.parts[0].text;

    // Clean markdown ```json if Gemini outputs it
    const clean = raw.replace(/```json|```/g, "").trim();

    const json = JSON.parse(clean);

    res.json(json);
  } catch (error) {
    console.error("Backend Gemini Error:", error);
    res.status(500).json({ error: "Failed to analyze text" });
  }
});

app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});
