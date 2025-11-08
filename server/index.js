import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { generateSlideContent } from "./llmAgent.js";
import { createDeck } from "./pptGenerator.js";
import fs from "fs";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send(" Backend is working!");
});

app.post("/api/generate", async (req, res) => {
  const { prompt } = req.body;
  console.log("Prompt received:", prompt);

  const slideData = await generateSlideContent(prompt);
  const outputPath = "./deck.pptx";

  await createDeck(slideData, outputPath);

  const file = fs.readFileSync(outputPath);
  res.setHeader("Content-Disposition", "attachment; filename=deck.pptx");
  res.setHeader("Content-Type", "application/vnd.openxmlformats-officedocument.presentationml.presentation");
  res.send(file);
});

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
