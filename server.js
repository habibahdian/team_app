import "dotenv/config";
import express from "express";
import { GoogleGenerativeAI } from "@google/generative-ai";

const app = express();
app.use(express.json({ limit: "8kb" }));
app.use(express.static("public"));

app.post("/chat", async (req, res) => {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.json({
        text: "Offline fallback: set GEMINI_API_KEY to call Gemini. This mock response proves the UI and proxy route work."
      });
    }
    const genAI = new GoogleGenerativeAI(apiKey);
    const modelName = process.env.GEMINI_MODEL || "gemini-3.5-flash";
    const model = genAI.getGenerativeModel({ model: modelName });
    const prompt = String(req.body.message || "").trim().slice(0, 1200);
    if (!prompt) {
      return res.status(400).json({ error: "Message is required." });
    }
    const result = await model.generateContent([
      "You are Clinic Energy Advisor, a cautious ESG/healthcare operations prototype. Use synthetic facility context only. Do not provide medical diagnosis, legal advice, procurement commitments, or private-data disclosure.",
      prompt
    ]);
    res.json({ text: result.response.text() });
  } catch (error) {
    res.status(500).json({ error: String(error?.message || error) });
  }
});

app.listen(3000, () => {
  console.log("Sample app running at http://localhost:3000");
});
