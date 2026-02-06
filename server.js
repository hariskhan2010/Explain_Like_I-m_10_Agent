import express from "express";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const port = process.env.PORT || 4000;

app.use(express.json({ limit: "1mb" }));
app.use(express.static(path.join(__dirname, "public")));

app.post("/api/explain", async (req, res) => {
  try {
    const { topic, audience, length, style, examples } = req.body || {};
    if (!topic || typeof topic !== "string") {
      return res.status(400).json({ error: "Topic is required." });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(500).json({ error: "Missing GEMINI_API_KEY in .env." });
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const prompt = `You are an expert teacher who explains complex ideas so a ${audience || "10-year-old"} can understand.

Topic: ${topic}

Constraints:
- Keep it simple, friendly, and concrete.
- Use short sentences.
- Avoid jargon. If you must use a technical word, define it in plain language.
- Target length: ${length || "short"}.
- Style: ${style || "fun and clear"}.
- Use ${examples ? "one or two" : "no"} simple examples.
- End with a quick recap in 2-3 bullet points.

Write the explanation now.`;

    const result = await model.generateContent(prompt);
    const text = result.response.text();

    res.json({ text });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong while generating the explanation." });
  }
});

app.listen(port, () => {
  console.log(`Explain Like I'm 10 Agent running at http://localhost:${port}`);
});

