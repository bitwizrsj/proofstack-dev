import type { ZeroToHeroQuestion } from "../zeroToHeroJava";

export type JavaInputStyle = "none" | "scanner" | "line" | "array";

export interface JavaQuestionSeed {
  title: string;
  diff: "easy" | "medium" | "hard" | "expert";
  desc: string;
  expected: string;
  inputStyle?: JavaInputStyle;
  starter?: string;
  tests: { input: string; expectedOutput: string; isHidden?: boolean }[];
  hints?: string[];
  explanationQuestions?: string[];
}

export function createJavaStarter(
  title: string,
  inputStyle: JavaInputStyle = "scanner",
  customStarter?: string
): string {
  if (customStarter) return customStarter;

  if (inputStyle === "none") {
    return `// Problem: ${title}
public class Main {
    public static void main(String[] args) {
        // TODO: Write your solution here

    }
}
`;
  }

  if (inputStyle === "line") {
    return `import java.util.*;

// Problem: ${title}
public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String line = sc.hasNextLine() ? sc.nextLine() : "";

        // TODO: Write your solution here

    }
}
`;
  }

  if (inputStyle === "array") {
    return `import java.util.*;

// Problem: ${title}
public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) {
            arr[i] = sc.nextInt();
        }

        // TODO: Write your solution here

    }
}
`;
  }

  return `import java.util.*;

// Problem: ${title}
public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        // TODO: Write your solution here

    }
}
`;
}

function getDefaultExplanations(categoryKey: string, title: string): string[] {
  const t = title.toLowerCase();
  if (categoryKey === "oop" || categoryKey === "interfaces" || categoryKey === "enums") {
    return [
      "Which OOP principle (encapsulation, inheritance, polymorphism, or abstraction) is central to your design?",
      "How does your class/interface structure prevent invalid state or tight coupling?",
    ];
  }
  if (categoryKey === "exceptions") {
    return [
      "Why is handling or throwing a specific exception better than catching generic Exception?",
      "How does try-catch-finally or try-with-resources ensure clean recovery?",
    ];
  }
  if (categoryKey === "streams" || categoryKey === "lambdas") {
    return [
      "How does your stream/lambda pipeline avoid mutating shared external state?",
      "What is the difference between intermediate and terminal operations used in your solution?",
    ];
  }
  if (categoryKey === "concurrency") {
    return [
      "What race condition or visibility issue could occur without synchronization?",
      "How does your synchronization or executor design guarantee deterministic results?",
    ];
  }
  if (t.includes("sort") || t.includes("search") || categoryKey === "dsa") {
    return [
      "What are the time and space complexities of your solution?",
      "Which edge cases (empty input, duplicates, single element, or extreme values) did you verify?",
    ];
  }
  return [
    "Walk through the logic of your Java solution step-by-step.",
    "What edge cases or boundary values could affect this program?",
  ];
}

export function buildJavaQuestions(
  categoryIndex: number,
  categoryTitle: string,
  categoryKey: string,
  startId: number,
  seeds: JavaQuestionSeed[]
): ZeroToHeroQuestion[] {
  return seeds.map((q, idx) => {
    const id = startId + idx;
    const slugPart = q.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "")
      .slice(0, 48);

    return {
      id,
      title: q.title,
      category: categoryKey,
      categoryIndex,
      categoryName: `${categoryIndex}. ${categoryTitle}`,
      slug: `java-m${categoryIndex}-q${id}-${slugPart}`,
      difficulty: q.diff,
      description: q.desc,
      expectedBehavior: q.expected,
      starterCode: createJavaStarter(q.title, q.inputStyle || "scanner", q.starter),
      testCases: q.tests,
      explanationQuestions: q.explanationQuestions || getDefaultExplanations(categoryKey, q.title),
      hints: q.hints || ["Trace the sample input step-by-step and watch for edge cases."],
      active: true,
    };
  });
}
