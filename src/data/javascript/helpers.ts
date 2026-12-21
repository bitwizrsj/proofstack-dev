import { ZeroToHeroJavaScriptQuestion } from "../zeroToHeroJavaScript";

export interface QuestionData {
  title: string;
  diff: "easy" | "medium" | "hard" | "expert";
  desc: string;
  expected: string;
  inputStyle?: "stdin" | "numbers" | "lines" | "json" | "none";
  tests: { input: string; expectedOutput: string; isHidden?: boolean }[];
  hints?: string[];
}

export function createBlankStarter(title: string, inputStyle: "stdin" | "numbers" | "lines" | "json" | "none" = "stdin"): string {
  if (inputStyle === "none") {
    return `// Problem: ${title}\n// TODO: Implement your solution below\n\n`;
  }

  if (inputStyle === "numbers") {
    return `const fs = require('fs');\n\n// Problem: ${title}\nfunction main() {\n  const numbers = fs.readFileSync(0, 'utf-8').trim().split(/\\s+/).map(Number);\n  \n  // TODO: Write your solution here using numbers\n  \n}\n\nmain();\n`;
  }

  if (inputStyle === "lines") {
    return `const fs = require('fs');\n\n// Problem: ${title}\nfunction main() {\n  const lines = fs.readFileSync(0, 'utf-8').trim().split('\\n');\n  \n  // TODO: Write your solution here using lines\n  \n}\n\nmain();\n`;
  }

  if (inputStyle === "json") {
    return `const fs = require('fs');\n\n// Problem: ${title}\nfunction main() {\n  const input = fs.readFileSync(0, 'utf-8').trim();\n  const data = JSON.parse(input);\n  \n  // TODO: Write your solution here using data\n  \n}\n\nmain();\n`;
  }

  return `const fs = require('fs');\n\n// Problem: ${title}\nfunction main() {\n  const input = fs.readFileSync(0, 'utf-8').trim();\n  \n  // TODO: Write your solution here\n  \n}\n\nmain();\n`;
}

export function buildQuestionsForCategory(
  categoryIndex: number,
  categoryName: string,
  categoryKey: string,
  startId: number,
  questions: QuestionData[]
): ZeroToHeroJavaScriptQuestion[] {
  return questions.map((q, idx) => {
    const id = startId + idx;
    const slug = `js-q${id}-${q.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`;
    return {
      id,
      title: q.title,
      category: categoryKey,
      categoryIndex,
      categoryName: `${categoryIndex}. ${categoryName}`,
      slug,
      difficulty: q.diff,
      description: q.desc,
      expectedBehavior: q.expected,
      starterCode: createBlankStarter(q.title, q.inputStyle || "stdin"),
      testCases: q.tests,
      hints: q.hints || ["Think about boundary values, edge cases, and off-by-one errors."],
      active: true,
    };
  });
}
