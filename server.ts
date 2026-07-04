import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

// Initialize the Google Gen AI client with the server-side API key
// Using the specified "User-Agent" header for telemetry
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route: Refine or Draft Custom Prompt using Gemini API
  app.post("/api/refine-prompt", async (req, res) => {
    try {
      const { idea, currentPrompt } = req.body;

      if (!idea && !currentPrompt) {
        return res.status(400).json({ error: "Please provide an idea or a prompt to refine." });
      }

      if (!process.env.GEMINI_API_KEY) {
        return res.status(500).json({ 
          error: "GEMINI_API_KEY is not configured in the server environment. Please set it in Settings > Secrets." 
        });
      }

      const promptContent = `
        Draft or refine a powerful, highly effective, professional ChatGPT/Gemini prompt based on the following input.
        
        ${idea ? `User's prompt idea or request: "${idea}"` : ""}
        ${currentPrompt ? `User's existing English prompt draft: "${currentPrompt}"` : ""}

        Guidelines:
        1. Create a captivating and clear title in Bengali.
        2. Create a concise, engaging description in Bengali explaining what the prompt does.
        3. Formulate a highly detailed, professional English prompt body. It must follow expert prompt-engineering standards (e.g., assigning a role, specifying context, constraints, steps, and desired output format).
        4. Integrate dynamic custom placeholders inside the English prompt using square brackets, such as "[Your Goal]", "[Target Audience]", "[Topic]", or "[Constraints]". Explain to the model how it should use these.
        5. List all used placeholder brackets as a comma-separated string (e.g., "[Your Goal], [Target Audience]").
      `;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: promptContent,
        config: {
          systemInstruction: "You are an elite Prompt Engineer who helps users write powerful AI prompts with Bengali titles/descriptions and highly structured English prompt bodies with custom bracket placeholders.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { 
                type: Type.STRING, 
                description: "A short, engaging Bengali title representing the prompt (without the word '(কাস্টম)')" 
              },
              description: { 
                type: Type.STRING, 
                description: "A concise, elegant 1-2 sentence description in Bengali explaining how this prompt helps the user" 
              },
              englishPrompt: { 
                type: Type.STRING, 
                description: "The complete, detailed, professional English prompt body. Must include at least 1-2 square bracket placeholders like [Your Topic], [Target Audience] where custom inputs should go" 
              },
              placeholders: { 
                type: Type.STRING, 
                description: "Comma-separated list of the square bracket placeholders used in the englishPrompt, e.g., '[Your Topic], [Target Audience]'" 
              }
            },
            required: ["title", "description", "englishPrompt", "placeholders"],
          },
        },
      });

      const responseText = response.text;
      if (!responseText) {
        throw new Error("No response text received from Gemini API.");
      }

      const parsedData = JSON.parse(responseText.trim());
      res.json(parsedData);
    } catch (error: any) {
      console.error("Gemini Prompt Refiner Error:", error);
      res.status(500).json({ error: error.message || "Failed to process the prompt refinement." });
    }
  });

  // Health check endpoint
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Vite middleware for development vs static serve for production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
