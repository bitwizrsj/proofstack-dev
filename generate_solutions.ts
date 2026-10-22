import { GoogleGenerativeAI } from "@google/generative-ai";
import { ALL_JAVA_QUESTIONS } from "./src/data/zeroToHeroJava";
import fs from "fs";

// Make sure to load the env var
import dotenv from "dotenv";
dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

async function run() {
  console.log("Starting generation for 85 questions...");
  const mdFile = "java_full_solutions.md";
  
  fs.writeFileSync(mdFile, "# Java Zero to Hero: Solutions (1-85)\n\nThis document contains AI-generated solutions for Basic Programming, Arrays, Strings, and LinkedLists.\n\n");

  const targetQuestions = ALL_JAVA_QUESTIONS.filter(q => q.id >= 1 && q.id <= 85);

  for (let i = 0; i < targetQuestions.length; i++) {
    const q = targetQuestions[i];
    console.log(`Generating solution for Q${q.id}: ${q.title} (${i + 1}/85)...`);
    
    try {
      const prompt = `Write a clean, standard Java solution for the following problem. 
Title: ${q.title}
Description: ${q.description}
Expected behavior: ${q.expectedBehavior}

Return ONLY the raw Java code for the public class Main with the main method. Do not include any markdown formatting (like \`\`\`java), do not include any explanations, do not include any HTML. Just the raw Java code.`;

      const result = await model.generateContent(prompt);
      let text = result.response.text().trim();
      
      // Cleanup any markdown if the AI stubbornly added it
      text = text.replace(/^```java/g, "").replace(/^```/g, "").replace(/```$/g, "").trim();

      const mdChunk = `### ${q.id}. ${q.title}\n**Category:** ${q.categoryName}\n\n\`\`\`java\n${text}\n\`\`\`\n\n---\n\n`;
      fs.appendFileSync(mdFile, mdChunk);
      
      // Sleep for 4.5 seconds to strictly respect the 15 Requests Per Minute free tier limit
      await new Promise(resolve => setTimeout(resolve, 4500));
    } catch (err) {
      console.error(`Error on Q${q.id}:`, err);
      fs.appendFileSync(mdFile, `### ${q.id}. ${q.title}\n\n*Error generating solution. Rate limit or API error.*\n\n---\n\n`);
      // Sleep a bit longer if we hit a rate limit
      await new Promise(resolve => setTimeout(resolve, 10000));
    }
  }

  console.log("Finished generating all 85 solutions!");
  console.log("Converting to PDF...");
  const { execSync } = require("child_process");
  try {
    execSync("npx md-to-pdf java_full_solutions.md");
    console.log("Successfully created java_full_solutions.pdf!");
  } catch (e: any) {
    console.error("Failed to convert to PDF. Ensure you have network connectivity for puppeteer.", e?.message);
  }
}

run();
