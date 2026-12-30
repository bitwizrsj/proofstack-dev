import type { ZeroToHeroJavaScriptQuestion } from "../../zeroToHeroJavaScript";
import type { DomTestCase } from "@/lib/domRunner";

export interface DomQuestionSeed {
  title: string;
  diff: "easy" | "medium" | "hard" | "expert";
  desc: string;
  expected: string;
  html: string;
  starterJs: string;
  domTests: DomTestCase[];
  hints?: string[];
  explanationQuestions?: string[];
}

export function buildDomQuestionsForCategory(
  categoryIndex: number,
  categoryName: string,
  categoryKey: string,
  startId: number,
  questions: DomQuestionSeed[]
): ZeroToHeroJavaScriptQuestion[] {
  return questions.map((q, idx) => {
    const id = startId + idx;
    const slug = `js-q${id}-${q.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "")}`;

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
      starterCode: q.starterJs,
      htmlStarter: q.html,
      isDom: true,
      domTests: q.domTests,
      testCases: q.domTests.map((t) => ({
        input: t.inputLabel || t.name,
        expectedOutput: t.expectedOutput,
        isHidden: t.isHidden,
      })),
      hints: q.hints || ["Inspect index.html elements and use real browser DOM APIs."],
      explanationQuestions: q.explanationQuestions || [
        `Which DOM API did you use in "${q.title}" and why is it suitable here?`,
      ],
      active: true,
    };
  });
}
