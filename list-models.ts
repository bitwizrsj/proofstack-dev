import { GoogleGenerativeAI } from "@google/generative-ai";

async function run() {
  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);
  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${process.env.GEMINI_API_KEY}`);
    const data = await response.json();
    console.log("Available models:");
    data.models.forEach((m: any) => {
      console.log(`- ${m.name} (Methods: ${m.supportedGenerationMethods?.join(", ")})`);
    });
  } catch (error) {
    console.error("Failed to list models", error);
  }
}

run();
