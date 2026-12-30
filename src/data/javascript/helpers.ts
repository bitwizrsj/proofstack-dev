import { ZeroToHeroJavaScriptQuestion } from "../zeroToHeroJavaScript";

export interface QuestionData {
  title: string;
  diff: "easy" | "medium" | "hard" | "expert";
  desc: string;
  expected: string;
  inputStyle?: "stdin" | "numbers" | "lines" | "json" | "none";
  customStarter?: string;
  tests: { input: string; expectedOutput: string; isHidden?: boolean }[];
  hints?: string[];
}

export function createBlankStarter(
  title: string,
  inputStyle: "stdin" | "numbers" | "lines" | "json" | "none" = "stdin",
  tests: { input: string; expectedOutput: string }[] = [],
  useFunctionStyle: boolean = true,
  customStarter?: string
): string {
  if (customStarter) {
    return customStarter;
  }

  if (inputStyle === "none") {
    return `// Problem: ${title}\n// TODO: Write your solution below using console.log()\n\n`;
  }

  const firstInput = (tests[0]?.input ?? "").trim();

  if (!useFunctionStyle) {
    if (inputStyle === "numbers") {
      const firstNums = firstInput ? firstInput.split(/\s+/).map(Number) : [];
      const counts = tests
        .map((t) => t.input.trim())
        .filter(Boolean)
        .map((s) => s.split(/\s+/).length);
      const fixedCount = counts.length > 0 && counts.every((c) => c === counts[0]) ? counts[0] : 0;

      if (fixedCount === 2) {
        return `// Problem: ${title}\nlet a = ${firstNums[0] ?? 0};\nlet b = ${firstNums[1] ?? 0};\n\n// TODO: Write your solution here using console.log()\n\n`;
      }
      if (fixedCount === 3) {
        return `// Problem: ${title}\nlet a = ${firstNums[0] ?? 0};\nlet b = ${firstNums[1] ?? 0};\nlet c = ${firstNums[2] ?? 0};\n\n// TODO: Write your solution here using console.log()\n\n`;
      }
      return `// Problem: ${title}\nlet numbers = ${JSON.stringify(firstNums)};\n\n// TODO: Write your solution here using console.log()\n\n`;
    }

    if (inputStyle === "lines") {
      const sampleLines = firstInput ? firstInput.split(/\r?\n/) : [];
      return `// Problem: ${title}\nlet lines = ${JSON.stringify(sampleLines)};\n\n// TODO: Write your solution here using console.log()\n\n`;
    }

    if (inputStyle === "json") {
      let sampleJson = firstInput || "null";
      try {
        sampleJson = JSON.stringify(JSON.parse(firstInput));
      } catch { }
      return `// Problem: ${title}\nlet data = ${sampleJson};\n\n// TODO: Write your solution here using console.log()\n\n`;
    }

    const isSingleNumber =
      tests.length > 0 &&
      tests.every((t) => /^-?\d+(\.\d+)?$/.test(t.input.trim())) &&
      !/binary|hex|json|string|text|palindrome|anagram|safe integer|bigint/i.test(title);

    if (isSingleNumber) {
      return `// Problem: ${title}\nlet n = ${Number(firstInput || 0)};\n\n// TODO: Write your solution here using console.log()\n\n`;
    }

    return `// Problem: ${title}\nlet input = ${JSON.stringify(firstInput)};\n\n// TODO: Write your solution here using console.log()\n\n`;
  }

  if (inputStyle === "numbers") {
    const counts = tests
      .map((t) => t.input.trim())
      .filter(Boolean)
      .map((s) => s.split(/\s+/).length);
    const fixedCount = counts.length > 0 && counts.every((c) => c === counts[0]) ? counts[0] : 0;

    if (fixedCount === 2) {
      return `// Problem: ${title}\nfunction solve(a, b) {\n  // TODO: Write your solution here using console.log()\n  \n}\n`;
    }
    if (fixedCount === 3) {
      return `// Problem: ${title}\nfunction solve(a, b, c) {\n  // TODO: Write your solution here using console.log()\n  \n}\n`;
    }
    return `// Problem: ${title}\nfunction solve(numbers) {\n  // numbers is an array of numbers, e.g. [1, 2, 3]\n  // TODO: Write your solution here using console.log()\n  \n}\n`;
  }

  if (inputStyle === "lines") {
    return `// Problem: ${title}\nfunction solve(lines) {\n  // lines is an array of input lines\n  // TODO: Write your solution here using console.log()\n  \n}\n`;
  }

  if (inputStyle === "json") {
    return `// Problem: ${title}\nfunction solve(data) {\n  // data is parsed from the JSON input\n  // TODO: Write your solution here using console.log()\n  \n}\n`;
  }

  const isSingleNumber =
    tests.length > 0 &&
    tests.every((t) => /^-?\d+(\.\d+)?$/.test(t.input.trim())) &&
    !/binary|hex|json|string|text|palindrome|anagram|safe integer|bigint/i.test(title);

  if (isSingleNumber) {
    return `// Problem: ${title}\nfunction solve(n) {\n  // TODO: Write your solution here using console.log()\n  \n}\n`;
  }

  return `// Problem: ${title}\nfunction solve(input) {\n  // TODO: Write your solution here using console.log()\n  \n}\n`;
}

export function buildQuestionsForCategory(
  categoryIndex: number,
  categoryName: string,
  categoryKey: string,
  startId: number,
  questions: QuestionData[]
): ZeroToHeroJavaScriptQuestion[] {
  const useFunctionStyle = startId >= 151;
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
      starterCode: createBlankStarter(q.title, q.inputStyle || "stdin", q.tests, useFunctionStyle, q.customStarter),
      testCases: q.tests,
      hints: q.hints || ["Think about boundary values, edge cases, and off-by-one errors."],
      active: true,
    };
  });
}
