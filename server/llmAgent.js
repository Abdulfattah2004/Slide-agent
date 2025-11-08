import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();

const client = process.env.OPENAI_API_KEY ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY }) : null;

export async function generateSlideContent(prompt) {
  if (!client) {
    console.log("⚙️ Mock mode active");
    return {
      title: "Mock Slide Title",
      content: `Generated slide content for prompt: "${prompt}".`
    };
  }

  const completion = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "system", content: "You are an assistant that creates concise PowerPoint slide content." },
      { role: "user", content: prompt }
    ]
  });

  const text = completion.choices[0].message.content.trim();
  const [title, ...rest] = text.split("\n");
  return { title, content: rest.join("\n") || "No details provided." };
}
