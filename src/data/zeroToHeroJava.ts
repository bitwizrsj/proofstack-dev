export type Challenge = {
  id: number;
  title: string;
  category: string;
  categoryIndex: number;
  categoryName: string;
  slug: string;
  difficulty: "easy" | "medium" | "hard" | "expert";
  description: string;
  expectedBehavior: string;
  starterCode: string;
  testCases?: { input: string; expectedOutput: string; isHidden?: boolean }[];
  explanationQuestions?: string[];
  hints: string[];
  active: boolean;
  previewImage?: string;
};
export type ZeroToHeroQuestion = Challenge;

import {
  ARRAY_QUESTIONS_26_TO_45,
  MATRIX_QUESTIONS_46_TO_55,
  STRING_QUESTIONS_56_TO_80,
  OOP_QUESTIONS_81_TO_95,
  LINKED_LIST_QUESTIONS_96_TO_110,
  STACK_QUEUE_QUESTIONS_111_TO_125,
  TREE_QUESTIONS_126_TO_140,
  HASHING_QUESTIONS_141_TO_150,
  RECURSION_QUESTIONS_151_TO_160,
  DP_QUESTIONS_161_TO_170,
  ADVANCED_QUESTIONS_171_TO_175,
} from "./zeroToHeroJavaQuestions";

// Generate tailored explanation questions based on the topic
function getQuestionsForTitle(title: string): string[] {
  const t = title.toLowerCase();
  let q1 = "What is the time and space complexity of your solution, and why?";
  let q2 = "Can you walk through your algorithm step-by-step?";
  
  if (t.includes('array')) {
    q1 = "How did you manage the array indices to avoid out-of-bounds exceptions?";
    if (t.includes('sort')) q2 = "Which sorting approach did you take, and what is its worst-case performance?";
    else if (t.includes('sum')) q2 = "Did you use a brute-force approach, or something more optimized like two pointers/hashing?";
    else q2 = "Did you perform this operation in-place, or did you allocate extra memory?";
  } else if (t.includes('string') || t.includes('anagram') || t.includes('palindrome') || t.includes('word')) {
    q1 = "Strings are immutable in Java. How did you ensure your solution doesn't create unnecessary objects?";
    q2 = "Did you use a StringBuilder or char array? Why?";
  } else if (t.includes('linked list') || t.includes('node')) {
    q1 = "How do you handle edge cases like an empty list or a list with only one node?";
    if (t.includes('reverse') || t.includes('sort')) q2 = "Did you manipulate the node values or the actual pointers?";
    else q2 = "Did you need to keep a reference to the previous node or use a slow/fast pointer technique?";
  } else if (t.includes('stack') || t.includes('queue') || t.includes('parentheses') || t.includes('postfix')) {
    q1 = "Which underlying data structure (array, linked list, or deque) did you use and why?";
    q2 = "How did you handle underflow (popping/dequeuing when empty) or overflow conditions?";
  } else if (t.includes('tree') || t.includes('bst') || t.includes('lca')) {
    q1 = "Did you choose a recursive or an iterative approach for this? What are the tradeoffs here?";
    q2 = "What is the worst-case time complexity if the tree is highly skewed (looks like a linked list)?";
  } else if (t.includes('hash') || t.includes('duplicate') || t.includes('frequency') || t.includes('cache')) {
    q1 = "How does your solution handle potential hash collisions?";
    q2 = "What is the tradeoff between the O(1) time complexity of a HashSet/HashMap and the memory space it requires?";
  } else if (t.includes('2d') || t.includes('matrix') || t.includes('spiral') || t.includes('diagonal') || t.includes('transpose') || t.includes('saddle')) {
    q1 = "How did you handle the row and column indices to avoid ArrayIndexOutOfBoundsException?";
    q2 = "What are the time and space complexities of your 2D matrix solution?";
  } else if (t.includes('recursion') || t.includes('maze') || t.includes('queen') || t.includes('sudoku') || t.includes('subset') || t.includes('permutation')) {
    q1 = "What is the base case that stops your recursive calls?";
    q2 = "How deep can your recursion stack get, and is there a risk of a StackOverflowError?";
  } else if (t.includes('dp') || t.includes('subsequence') || t.includes('stairs') || t.includes('knapsack') || t.includes('path') || t.includes('robber')) {
    q1 = "Did you use memoization (top-down) or tabulation (bottom-up)? Why?";
    q2 = "Can you describe the state representation and the transition formula for your DP approach?";
  } else if (t.includes('class') || t.includes('object') || t.includes('inherit') || t.includes('polymorph') || t.includes('interface') || t.includes('encapsul') || t.includes('abstract') || t.includes('exception')) {
    q1 = "How does this design adhere to key Object-Oriented principles (encapsulation, abstraction, inheritance)?";
    q2 = "Why did you choose this specific access modifier or interface design?";
  } else if (t.includes('design') || t.includes('system') || t.includes('implement')) {
    q1 = "What data structures did you choose to back this system and why?";
    q2 = "How would your design handle concurrent access from multiple threads?";
  } else {
    q1 = "Can you explain the core logic of your algorithm step-by-step?";
    q2 = "Are there any edge cases (like null inputs or negative numbers) that could break your solution?";
  }

  return [q1, q2];
}

export interface ZeroToHeroCategory {
  id: number;
  title: string;
  range: string;
  description: string;
}

export const ZERO_TO_HERO_CATEGORIES: ZeroToHeroCategory[] = [
  { id: 1, title: "Basic Programming", range: "1–20", description: "Fundamental control flow, math, and number manipulation." },
  { id: 2, title: "Arrays", range: "21–45", description: "Traversal, searching, sorting, and core 1D array operations." },
  { id: 3, title: "2D Arrays", range: "46–55", description: "Matrix creation, traversal, searching, rotation, transpose, spiral order, and more." },
  { id: 4, title: "Strings", range: "56–80", description: "String manipulation, pattern matching, sliding window on text." },
  { id: 5, title: "Object-Oriented Programming", range: "81–95", description: "Classes, encapsulation, inheritance, polymorphism, abstraction, interfaces, exception handling, and deep copy." },
  { id: 6, title: "Linked List", range: "96–110", description: "Singly/doubly linked lists, cycle detection, multi-pointer strategies." },
  { id: 7, title: "Stack & Queue", range: "111–125", description: "LIFO & FIFO structures, expression evaluation, monotonic stacks." },
  { id: 8, title: "Trees & BST", range: "126–140", description: "Binary trees, traversals, BST properties, ancestor problems." },
  { id: 9, title: "Hashing", range: "141–150", description: "HashMaps, HashSets, frequency counting, fast O(1) lookups." },
  { id: 10, title: "Recursion & Backtracking", range: "151–160", description: "Subsets, permutations, N-Queens, maze traversal." },
  { id: 11, title: "Dynamic Programming", range: "161–170", description: "Memoization, tabulation, subproblem optimization." },
  { id: 12, title: "Advanced Problems", range: "171–175", description: "System design basics, LRU caches, multithreading, system architectures." },
];

export const ALL_JAVA_QUESTIONS: ZeroToHeroQuestion[] = [
  // ── 1. Basic Programming (1–20) ──
  {
    id: 1,
    title: "Print 'Hello World'",
    category: "basic",
    categoryIndex: 1,
    categoryName: "1. Basic Programming (1–20)",
    slug: "java-q1-hello-world",
    difficulty: "easy",
    description: "Write a standard Java program that prints 'Hello, World!' to the console output.",
    expectedBehavior: "Output exactly 'Hello, World!' using System.out.println().",
    starterCode: `public class Main {\n    public static void main(String[] args) {\n        // Write code here to print Hello, World!\n        \n    }\n}`,
    hints: ["Use System.out.println() inside the main method.", "Ensure exact string casing and punctuation."],
    active: true,
    explanationQuestions: [
      "What is the purpose of 'public' in the class definition?",
      "Why must the main method be 'static'?",
      "What does 'String[] args' represent?"
    ],
    testCases: [
      { input: "", expectedOutput: "Hello, World!" }
    ]
  },
  {
    id: 2,
    title: "Swap two numbers without using a third variable",
    category: "basic",
    categoryIndex: 1,
    categoryName: "1. Basic Programming (1–20)",
    slug: "java-q2-swap-two-numbers",
    difficulty: "easy",
    description: "Swap two integer variables `a` and `b` without introducing a temporary third variable.",
    expectedBehavior: "Read two integers from stdin, swap them, and print 'a = {val}, b = {val}'.",
    starterCode: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int a = scanner.nextInt();\n        int b = scanner.nextInt();\n        \n        // Swap without third variable\n        \n        System.out.println("a = " + a + ", b = " + b);\n    }\n}`,
    hints: ["Addition approach: a = a + b; b = a - b; a = a - b;", "XOR approach: a = a ^ b; b = a ^ b; a = a ^ b;"],
    active: true,
    explanationQuestions: [
      "Can you explain the mathematical approach you used to swap the numbers?",
      "What happens if 'a' and 'b' are extremely large? Is there a risk of integer overflow in your solution?"
    ],
    testCases: [
      { input: "5\n10", expectedOutput: "a = 10, b = 5" },
      { input: "100\n-50", expectedOutput: "a = -50, b = 100" },
      { input: "0\n0", expectedOutput: "a = 0, b = 0" },
      { input: "-25\n-75", expectedOutput: "a = -75, b = -25", isHidden: true },
      { input: "123456\n654321", expectedOutput: "a = 654321, b = 123456", isHidden: true }
    ]
  },
  {
    id: 3,
    title: "Check if a number is even or odd",
    category: "basic",
    categoryIndex: 1,
    categoryName: "1. Basic Programming (1–20)",
    slug: "java-q3-even-or-odd",
    difficulty: "easy",
    description: "Given an integer `n`, determine if it is Even or Odd using arithmetic operators.",
    expectedBehavior: "Read an integer from stdin and print 'Even' if n is even, otherwise print 'Odd'.",
    starterCode: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int num = scanner.nextInt();\n        \n        // Write your logic here\n    }\n}`,
    hints: ["Use the modulus operator % 2.", "Alternatively check the least significant bit with (num & 1) == 0."],
    active: true,
    testCases: [
      { input: "42", expectedOutput: "Even" },
      { input: "7", expectedOutput: "Odd" },
      { input: "0", expectedOutput: "Even" },
      { input: "-5", expectedOutput: "Odd", isHidden: true },
      { input: "-18", expectedOutput: "Even", isHidden: true },
      { input: "1000001", expectedOutput: "Odd", isHidden: true }
    ],
    explanationQuestions: [
      "What is the difference between using modulo (%) and bitwise AND (&) for this check?",
      "Why does modulo arithmetic sometimes behave unexpectedly with negative numbers?",
      "Is bitwise AND faster than modulo?"
    ]
  },
  {
    id: 4,
    title: "Find the largest of three numbers",
    category: "basic",
    categoryIndex: 1,
    categoryName: "1. Basic Programming (1–20)",
    slug: "java-q4-largest-of-three",
    difficulty: "easy",
    description: "Write a program to determine and print the largest of three integers `a`, `b`, and `c`.",
    expectedBehavior: "Read three integers from stdin and print the maximum value.",
    starterCode: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int a = scanner.nextInt();\n        int b = scanner.nextInt();\n        int c = scanner.nextInt();\n        \n        // Write your logic here to find and print the largest number\n    }\n}`,
    hints: ["You can use conditional if-else statements or Math.max(a, Math.max(b, c))."],
    active: true,
    testCases: [
      { input: "10\n25\n15", expectedOutput: "25" },
      { input: "-5\n-1\n-10", expectedOutput: "-1" },
      { input: "7\n7\n7", expectedOutput: "7" },
      { input: "100\n50\n25", expectedOutput: "100", isHidden: true },
      { input: "3\n9\n1", expectedOutput: "9", isHidden: true },
      { input: "-50\n-50\n0", expectedOutput: "0", isHidden: true }
    ],
    explanationQuestions: [
      "How would you scale this to find the largest of N numbers?",
      "Can you write this using a single line with nested ternary operators?",
      "What happens if all three numbers are equal?"
    ]
  },
  {
    id: 5,
    title: "Check if a number is positive, negative, or zero",
    category: "basic",
    categoryIndex: 1,
    categoryName: "1. Basic Programming (1–20)",
    slug: "java-q5-positive-negative-zero",
    difficulty: "easy",
    description: "Determine whether a given number is positive (> 0), negative (< 0), or zero (== 0).",
    expectedBehavior: "Read an integer from stdin and print 'Positive', 'Negative', or 'Zero'.",
    starterCode: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        \n        // Write your logic here\n    }\n}`,
    hints: ["Use if-else ladder."],
    active: true,
    testCases: [
      { input: "42", expectedOutput: "Positive" },
      { input: "-7", expectedOutput: "Negative" },
      { input: "0", expectedOutput: "Zero" },
      { input: "99999", expectedOutput: "Positive", isHidden: true },
      { input: "-1", expectedOutput: "Negative", isHidden: true }
    ],
    explanationQuestions: [
      "What happens if the number is exactly at the limit of an integer size?",
      "Why might using if-else blocks be better than multiple independent if statements?",
      "How does Java handle negative zero (-0.0) for floating points?"
    ]
  },
  {
    id: 6,
    title: "Calculate the factorial of a number",
    category: "basic",
    categoryIndex: 1,
    categoryName: "1. Basic Programming (1–20)",
    slug: "java-q6-factorial",
    difficulty: "easy",
    description: "Calculate n! (n factorial) for a non-negative integer n.",
    expectedBehavior: "Read a non-negative integer n from stdin and print its factorial. Handle 0! = 1.",
    starterCode: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        \n        // Write your logic here (use 'long' for the result to prevent overflow)\n    }\n}`,
    hints: ["Use a loop from 1 to n or recursion.", "Use `long` to prevent overflow for numbers > 12."],
    active: true,
    testCases: [
      { input: "5", expectedOutput: "120" },
      { input: "0", expectedOutput: "1" },
      { input: "1", expectedOutput: "1" },
      { input: "4", expectedOutput: "24", isHidden: true },
      { input: "10", expectedOutput: "3628800", isHidden: true },
      { input: "12", expectedOutput: "479001600", isHidden: true }
    ],
    explanationQuestions: [
      "What is the maximum factorial you can calculate using a standard 32-bit integer?",
      "Why might an iterative approach be preferred over recursion for factorials?",
      "How would you handle extremely large factorials like 100!"
    ]
  },
  {
    id: 7,
    title: "Generate the Fibonacci series",
    category: "basic",
    categoryIndex: 1,
    categoryName: "1. Basic Programming (1–20)",
    slug: "java-q7-fibonacci-series",
    difficulty: "easy",
    description: "Generate the first N terms of the Fibonacci sequence starting from 0, 1.",
    expectedBehavior: "Read N from stdin and print the first N Fibonacci terms space-separated.",
    starterCode: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        \n        // Write your logic here\n    }\n}`,
    hints: ["Maintain two variables `a` and `b` and update `next = a + b`."],
    active: true,
    testCases: [
      { input: "7", expectedOutput: "0 1 1 2 3 5 8" },
      { input: "1", expectedOutput: "0" },
      { input: "5", expectedOutput: "0 1 1 2 3" },
      { input: "2", expectedOutput: "0 1", isHidden: true },
      { input: "10", expectedOutput: "0 1 1 2 3 5 8 13 21 34", isHidden: true }
    ],
    explanationQuestions: [
      "What is the time complexity of a recursive Fibonacci approach versus an iterative one?",
      "How can memoization (caching) improve the performance of Fibonacci generation?",
      "What is the Golden Ratio and how does it relate to this sequence?"
    ]
  },
  {
    id: 8,
    title: "Reverse a number",
    category: "basic",
    categoryIndex: 1,
    categoryName: "1. Basic Programming (1–20)",
    slug: "java-q8-reverse-number",
    difficulty: "easy",
    description: "Given an integer n, reverse its digits (e.g. 1234 -> 4321).",
    expectedBehavior: "Read an integer n from stdin and print it with reversed digits.",
    starterCode: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        \n        // Write your logic here\n    }\n}`,
    hints: ["Extract last digit with `% 10` and append to reverse variable `rev = rev * 10 + digit`."],
    active: true,
    testCases: [
      { input: "12345", expectedOutput: "54321" },
      { input: "100", expectedOutput: "1" },
      { input: "0", expectedOutput: "0" },
      { input: "7", expectedOutput: "7", isHidden: true },
      { input: "90807", expectedOutput: "70809", isHidden: true }
    ],
    explanationQuestions: [
      "How do you handle trailing zeros when reversing a number?",
      "What happens if reversing the number causes integer overflow?",
      "Why use a while loop instead of a for loop here?"
    ]
  },
  {
    id: 9,
    title: "Check if a number is a palindrome",
    category: "basic",
    categoryIndex: 1,
    categoryName: "1. Basic Programming (1–20)",
    slug: "java-q9-palindrome-number",
    difficulty: "easy",
    description: "Check whether a given integer reads the same backwards as forwards.",
    expectedBehavior: "Read an integer n from stdin and print 'true' if it is a palindrome, otherwise 'false'.",
    starterCode: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        \n        // Write your logic here\n    }\n}`,
    hints: ["Reverse the number and compare with original."],
    active: true,
    testCases: [
      { input: "121", expectedOutput: "true" },
      { input: "-121", expectedOutput: "false" },
      { input: "10", expectedOutput: "false" },
      { input: "1331", expectedOutput: "true", isHidden: true },
      { input: "7", expectedOutput: "true", isHidden: true },
      { input: "1234321", expectedOutput: "true", isHidden: true }
    ],
    explanationQuestions: [
      "Why is converting the number to a string often considered less efficient?",
      "Can you check if a number is a palindrome by only reversing half of it?",
      "How do negative numbers behave in this context?"
    ]
  },
  {
    id: 10,
    title: "Check if a number is prime",
    category: "basic",
    categoryIndex: 1,
    categoryName: "1. Basic Programming (1–20)",
    slug: "java-q10-check-prime",
    difficulty: "easy",
    description: "Determine if a number n > 1 is a prime number (divisible only by 1 and itself).",
    expectedBehavior: "Read an integer n from stdin and print 'true' if it is prime, otherwise 'false'.",
    starterCode: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        \n        // Write your logic here\n    }\n}`,
    hints: ["Iterate up to sqrt(n). If any number divides n, it is not prime."],
    active: true,
    testCases: [
      { input: "29", expectedOutput: "true" },
      { input: "4", expectedOutput: "false" },
      { input: "1", expectedOutput: "false" },
      { input: "2", expectedOutput: "true", isHidden: true },
      { input: "0", expectedOutput: "false", isHidden: true },
      { input: "97", expectedOutput: "true", isHidden: true },
      { input: "49", expectedOutput: "false", isHidden: true }
    ],
    explanationQuestions: [
      "Why do we only need to check for factors up to the square root of the number?",
      "What are the edge cases for prime number checking (e.g., 0, 1, negative numbers)?",
      "How can you optimize this further by skipping even numbers?"
    ]
  },
  {
    id: 11,
    title: "Print all prime numbers in a range",
    category: "basic",
    categoryIndex: 1,
    categoryName: "1. Basic Programming (1–20)",
    slug: "java-q11-primes-in-range",
    difficulty: "easy",
    description: "Print all prime numbers between a given range [start, end].",
    expectedBehavior: "Read start and end from stdin, and print all prime numbers in the range, separated by spaces.",
    starterCode: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int start = scanner.nextInt();\n        int end = scanner.nextInt();\n        \n        // Write your logic here to print primes separated by space\n    }\n}`,
    hints: ["Use nested loops or helper isPrime function."],
    active: true,
    testCases: [
      { input: "10\n30", expectedOutput: "11 13 17 19 23 29" },
      { input: "1\n10", expectedOutput: "2 3 5 7" },
      { input: "20\n25", expectedOutput: "23" },
      { input: "2\n5", expectedOutput: "2 3 5", isHidden: true },
      { input: "14\n16", expectedOutput: "", isHidden: true }
    ],
    explanationQuestions: [
      "What is the Sieve of Eratosthenes and how does it improve finding prime ranges?",
      "What is the time complexity of checking every number individually?",
      "How does space complexity factor into range-based prime generation?"
    ]
  },
  {
    id: 12,
    title: "Find the GCD (HCF) of two numbers",
    category: "basic",
    categoryIndex: 1,
    categoryName: "1. Basic Programming (1–20)",
    slug: "java-q12-gcd-hcf",
    difficulty: "easy",
    description: "Find the Greatest Common Divisor (GCD) of two integers `a` and `b` using Euclidean algorithm.",
    expectedBehavior: "Read a and b from stdin, calculate and print their GCD.",
    starterCode: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int a = scanner.nextInt();\n        int b = scanner.nextInt();\n        \n        // Write your logic here\n    }\n}`,
    hints: ["Euclidean algorithm: gcd(a, b) = gcd(b, a % b)."],
    active: true,
    testCases: [
      { input: "48\n18", expectedOutput: "6" },
      { input: "54\n24", expectedOutput: "6" },
      { input: "7\n13", expectedOutput: "1" },
      { input: "100\n25", expectedOutput: "25", isHidden: true },
      { input: "81\n27", expectedOutput: "27", isHidden: true }
    ],
    explanationQuestions: [
      "What is the Euclidean algorithm for finding the GCD?",
      "How does the modulo-based Euclidean algorithm compare to the subtraction-based one?",
      "Can GCD be used to simplify fractions in a program?"
    ]
  },
  {
    id: 13,
    title: "Find the LCM of two numbers",
    category: "basic",
    categoryIndex: 1,
    categoryName: "1. Basic Programming (1–20)",
    slug: "java-q13-lcm",
    difficulty: "easy",
    description: "Calculate the Least Common Multiple (LCM) of two numbers `a` and `b`.",
    expectedBehavior: "Read a and b from stdin, calculate and print their LCM.",
    starterCode: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int a = scanner.nextInt();\n        int b = scanner.nextInt();\n        \n        // Write your logic here\n    }\n}`,
    hints: ["Formula: LCM(a, b) = (a * b) / GCD(a, b)."],
    active: true,
    testCases: [
      { input: "12\n18", expectedOutput: "36" },
      { input: "3\n4", expectedOutput: "12" },
      { input: "7\n14", expectedOutput: "14" },
      { input: "15\n20", expectedOutput: "60", isHidden: true },
      { input: "9\n6", expectedOutput: "18", isHidden: true }
    ],
    explanationQuestions: [
      "How does the formula (A * B) / GCD(A, B) help in finding the LCM?",
      "Why might the multiplication step cause an integer overflow?",
      "How would you find the LCM of an array of numbers?"
    ]
  },
  {
    id: 14,
    title: "Count the digits in a number",
    category: "basic",
    categoryIndex: 1,
    categoryName: "1. Basic Programming (1–20)",
    slug: "java-q14-count-digits",
    difficulty: "easy",
    description: "Count the total number of digits in an integer n.",
    expectedBehavior: "Read an integer from stdin and print the total number of digits.",
    starterCode: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        \n        // Write your logic here\n    }\n}`,
    hints: ["Divide by 10 continuously or use (int)Math.log10(n) + 1."],
    active: true,
    testCases: [
      { input: "9842", expectedOutput: "4" },
      { input: "0", expectedOutput: "1" },
      { input: "-55", expectedOutput: "2" },
      { input: "100000", expectedOutput: "6", isHidden: true },
      { input: "7", expectedOutput: "1", isHidden: true }
    ],
    explanationQuestions: [
      "Why does dividing by 10 continuously count the digits?",
      "Can you solve this mathematically using logarithms instead of a loop?",
      "How do negative numbers affect the digit count?"
    ]
  },
  {
    id: 15,
    title: "Find the sum of digits",
    category: "basic",
    categoryIndex: 1,
    categoryName: "1. Basic Programming (1–20)",
    slug: "java-q15-sum-of-digits",
    difficulty: "easy",
    description: "Calculate the sum of all digits of a given integer n.",
    expectedBehavior: "Read an integer from stdin and print the sum of its digits.",
    starterCode: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        \n        // Write your logic here\n    }\n}`,
    hints: ["Add `n % 10` to sum in each iteration."],
    active: true,
    testCases: [
      { input: "1234", expectedOutput: "10" },
      { input: "5", expectedOutput: "5" },
      { input: "-55", expectedOutput: "10" },
      { input: "909", expectedOutput: "18", isHidden: true },
      { input: "1000", expectedOutput: "1", isHidden: true }
    ],
    explanationQuestions: [
      "What does the modulo 10 operation extract from the number?",
      "Is there a recursive way to find the sum of digits?",
      "What if the number is stored as a string instead of an int?"
    ]
  },
  {
    id: 16,
    title: "Check if a number is an Armstrong number",
    category: "basic",
    categoryIndex: 1,
    categoryName: "1. Basic Programming (1–20)",
    slug: "java-q16-armstrong-number",
    difficulty: "easy",
    description: "Check if a number of k digits equals the sum of its digits each raised to the k-th power (e.g. 153 = 1^3 + 5^3 + 3^3).",
    expectedBehavior: "Read an integer from stdin and print 'true' if it is an Armstrong number, otherwise 'false'.",
    starterCode: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        \n        // Write your logic here\n    }\n}`,
    hints: ["Find number of digits k first, then sum d^k for each digit."],
    active: true,
    testCases: [
      { input: "153", expectedOutput: "true" },
      { input: "370", expectedOutput: "true" },
      { input: "123", expectedOutput: "false" },
      { input: "9474", expectedOutput: "true", isHidden: true },
      { input: "9", expectedOutput: "true", isHidden: true },
      { input: "10", expectedOutput: "false", isHidden: true }
    ],
    explanationQuestions: [
      "What defines an Armstrong number (Narcissistic number)?",
      "Why is it important to count the total digits first?",
      "Can you use the Math.pow() function, and what are its performance implications?"
    ]
  },
  {
    id: 17,
    title: "Check if a number is a perfect number",
    category: "basic",
    categoryIndex: 1,
    categoryName: "1. Basic Programming (1–20)",
    slug: "java-q17-perfect-number",
    difficulty: "easy",
    description: "Check if a number equals the sum of its proper positive divisors (excluding itself e.g. 6 = 1 + 2 + 3).",
    expectedBehavior: "Read an integer from stdin and print 'true' if it is a perfect number, otherwise 'false'.",
    starterCode: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        \n        // Write your logic here\n    }\n}`,
    hints: ["Sum proper divisors up to sqrt(n)."],
    active: true,
    testCases: [
      { input: "28", expectedOutput: "true" },
      { input: "6", expectedOutput: "true" },
      { input: "12", expectedOutput: "false" },
      { input: "496", expectedOutput: "true", isHidden: true },
      { input: "1", expectedOutput: "false", isHidden: true },
      { input: "8", expectedOutput: "false", isHidden: true }
    ],
    explanationQuestions: [
      "What is a perfect number and how does it relate to its divisors?",
      "Do we need to check divisors up to N, or is N/2 sufficient?",
      "Are all known perfect numbers even?"
    ]
  },
  {
    id: 18,
    title: "Print multiplication tables",
    category: "basic",
    categoryIndex: 1,
    categoryName: "1. Basic Programming (1–20)",
    slug: "java-q18-multiplication-tables",
    difficulty: "easy",
    description: "Print the multiplication table for a given integer n up to 10.",
    expectedBehavior: "Read an integer N from stdin and print its multiplication table from 1 to 10. Format: 'N x i = Result'.",
    starterCode: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        \n        // Write your logic here\n    }\n}`,
    hints: ["Use a loop from 1 to 10."],
    active: true,
    testCases: [
      { input: "5", expectedOutput: "5 x 1 = 5\n5 x 2 = 10\n5 x 3 = 15\n5 x 4 = 20\n5 x 5 = 25\n5 x 6 = 30\n5 x 7 = 35\n5 x 8 = 40\n5 x 9 = 45\n5 x 10 = 50" },
      { input: "2", expectedOutput: "2 x 1 = 2\n2 x 2 = 4\n2 x 3 = 6\n2 x 4 = 8\n2 x 5 = 10\n2 x 6 = 12\n2 x 7 = 14\n2 x 8 = 16\n2 x 9 = 18\n2 x 10 = 20" },
      { input: "7", expectedOutput: "7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28\n7 x 5 = 35\n7 x 6 = 42\n7 x 7 = 49\n7 x 8 = 56\n7 x 9 = 63\n7 x 10 = 70", isHidden: true }
    ],
    explanationQuestions: [
      "How do nested loops help when printing tables for multiple numbers?",
      "What is the time complexity of printing an N x M table?",
      "How would you format the output to align perfectly in columns?"
    ]
  },
  {
    id: 19,
    title: "Generate a number pyramid",
    category: "basic",
    categoryIndex: 1,
    categoryName: "1. Basic Programming (1–20)",
    slug: "java-q19-number-pyramid",
    difficulty: "easy",
    description: "Print a centered number pyramid pattern of height N.",
    expectedBehavior: "Read N from stdin and print a centered number pyramid. For each row i (1 to N), print (N - i) spaces followed by numbers 1 to i separated by a single space.",
    starterCode: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        \n        // Write your logic here\n    }\n}`,
    hints: ["Use nested loops for leading spaces and numbers."],
    active: true,
    testCases: [
      { input: "3", expectedOutput: "  1\n 1 2\n1 2 3" },
      { input: "2", expectedOutput: " 1\n1 2" },
      { input: "1", expectedOutput: "1" },
      { input: "4", expectedOutput: "   1\n  1 2\n 1 2 3\n1 2 3 4", isHidden: true },
      { input: "5", expectedOutput: "    1\n   1 2\n  1 2 3\n 1 2 3 4\n1 2 3 4 5", isHidden: true }
    ],
    explanationQuestions: [
      "How do outer loops and inner loops coordinate to form pyramid patterns?",
      "Why is keeping track of whitespace crucial for pyramid shapes?",
      "How would you invert the pyramid to point downwards?"
    ]
  },
  {
    id: 20,
    title: "Print various star patterns",
    category: "basic",
    categoryIndex: 1,
    categoryName: "1. Basic Programming (1–20)",
    slug: "java-q20-star-patterns",
    difficulty: "easy",
    description: "Print a right-angled star triangle pattern of N rows.",
    expectedBehavior: "Read N from stdin and print a right-angled star triangle pattern of N rows.",
    starterCode: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        \n        // Write your logic here\n    }\n}`,
    hints: ["Outer loop for rows, inner loop for column stars."],
    active: true,
    testCases: [
      { input: "3", expectedOutput: "*\n**\n***" },
      { input: "1", expectedOutput: "*" },
      { input: "5", expectedOutput: "*\n**\n***\n****\n*****" },
      { input: "2", expectedOutput: "*\n**", isHidden: true },
      { input: "4", expectedOutput: "*\n**\n***\n****", isHidden: true }
    ],
    explanationQuestions: [
      "What is the relationship between the row number and the number of stars?",
      "How do you construct an empty box pattern with borders only?",
      "Is it possible to use a single loop and string manipulation for patterns?"
    ]
  },

  // ── 2. Arrays (21–45) ──
  {
    id: 21,
    title: "Find the largest element in an array",
    category: "arrays",
    categoryIndex: 2,
    categoryName: "2. Arrays (21–45)",
    slug: "java-q21-largest-element-array",
    difficulty: "easy",
    description: "Find and return the maximum element present in an integer array.",
    expectedBehavior: "Read array length N, then N integers. Print the maximum value.",
    starterCode: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int[] arr = new int[n];\n        for (int i = 0; i < n; i++) {\n            arr[i] = scanner.nextInt();\n        }\n        \n        // Write your logic here to find and print max\n    }\n}`,
    hints: ["Initialize max to arr[0] and iterate."],
    active: true,
    testCases: [
      { input: "5\n14 5 89 32 7", expectedOutput: "89" },
      { input: "3\n-5 -10 -2", expectedOutput: "-2" },
      { input: "1\n42", expectedOutput: "42" }
    ],
    explanationQuestions: [
      "How do you initialize the 'max' variable safely? (e.g. Integer.MIN_VALUE)",
      "What is the time complexity to find the maximum in an unsorted array?",
      "Can you find the largest element in O(log N) if the array is sorted?"
    ]
  },
  {
    id: 22,
    title: "Find the smallest element in an array",
    category: "arrays",
    categoryIndex: 2,
    categoryName: "2. Arrays (21–45)",
    slug: "java-q22-smallest-element-array",
    difficulty: "easy",
    description: "Find and return the minimum element present in an integer array.",
    expectedBehavior: "Read array length N, then N integers. Print the minimum value.",
    starterCode: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int[] arr = new int[n];\n        for (int i = 0; i < n; i++) {\n            arr[i] = scanner.nextInt();\n        }\n        \n        // Write your logic here to find and print min\n    }\n}`,
    hints: ["Initialize min to arr[0] and compare."],
    active: true,
    testCases: [
      { input: "5\n14 5 89 32 7", expectedOutput: "5" },
      { input: "3\n-5 -10 -2", expectedOutput: "-10" },
      { input: "1\n42", expectedOutput: "42" }
    ],
    explanationQuestions: [
      "Why initialize 'min' with the first element instead of 0?",
      "What happens if the array is empty?",
      "How can you find both the min and max in a single pass?"
    ]
  },
  {
    id: 23,
    title: "Find the second largest element in an array",
    category: "arrays",
    categoryIndex: 2,
    categoryName: "2. Arrays (21–45)",
    slug: "java-q23-second-largest-element",
    difficulty: "easy",
    description: "Find the second largest distinct element in an array in O(n) time.",
    expectedBehavior: "Read N, then N integers. Print the second largest distinct integer.",
    starterCode: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int[] arr = new int[n];\n        for (int i = 0; i < n; i++) {\n            arr[i] = scanner.nextInt();\n        }\n        \n        // Write your logic here\n    }\n}`,
    hints: ["Keep track of `first` and `second` in a single pass."],
    active: true,
    testCases: [
      { input: "6\n12 35 1 10 34 1", expectedOutput: "34" },
      { input: "4\n10 10 10 5", expectedOutput: "5" },
      { input: "3\n-2 -5 -1", expectedOutput: "-2" }
    ],
    explanationQuestions: [
      "How can you find the second largest element in a single pass (O(N))?",
      "What happens if all elements in the array are identical?",
      "Why is sorting the array first (O(N log N)) less optimal here?"
    ]
  },
  {
    id: 24,
    title: "Find duplicate elements in an array",
    category: "arrays",
    categoryIndex: 2,
    categoryName: "2. Arrays (21–45)",
    slug: "java-q24-find-duplicates",
    difficulty: "easy",
    description: "Find all duplicate values present in an array.",
    expectedBehavior: "Read N, then N integers. Print duplicate numbers separated by space.",
    starterCode: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int[] arr = new int[n];\n        for (int i = 0; i < n; i++) {\n            arr[i] = scanner.nextInt();\n        }\n        \n        // Write your logic here. (Print duplicates separated by a space)\n    }\n}`,
    hints: ["Use a HashSet to track seen elements."],
    active: true,
    testCases: [
      { input: "7\n1 2 3 2 4 5 1", expectedOutput: "2 1" },
      { input: "5\n1 2 2 3 4", expectedOutput: "2" },
      { input: "4\n1 2 3 4", expectedOutput: "" }
    ],
    explanationQuestions: [
      "How can a HashSet or HashMap optimize finding duplicates?",
      "What is the limitation of using nested loops (O(N^2)) for finding duplicates?",
      "If the array contains numbers from 1 to N, can you find duplicates without extra space?"
    ]
  },
  {
    id: 25,
    title: "Remove duplicates from an array",
    category: "arrays",
    categoryIndex: 2,
    categoryName: "2. Arrays (21–45)",
    slug: "java-q25-remove-duplicates",
    difficulty: "easy",
    description: "Remove duplicate values from a sorted array in-place or return a clean distinct array.",
    expectedBehavior: "Read N, then N sorted integers. Remove duplicates and print the unique elements space-separated.",
    starterCode: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int[] arr = new int[n];\n        for (int i = 0; i < n; i++) {\n            arr[i] = scanner.nextInt();\n        }\n        \n        // Write your logic here\n    }\n}`,
    hints: ["Use LinkedHashSet for maintaining order or two pointers if array is sorted."],
    active: true,
    testCases: [
      { input: "8\n1 1 2 2 3 4 4 5", expectedOutput: "1 2 3 4 5" },
      { input: "3\n1 1 1", expectedOutput: "1" },
      { input: "5\n1 2 3 4 5", expectedOutput: "1 2 3 4 5" }
    ],
    explanationQuestions: [
      "How does using a HashSet easily remove duplicates?",
      "If the array is sorted, how can the Two-Pointer technique do this in-place?",
      "What happens to the remaining empty slots if you do it in-place?"
    ]
  },

  // ── 2. Arrays Continued (26–45) ──
  ...ARRAY_QUESTIONS_26_TO_45,

  // ── 3. 2D Arrays (46–55) ──
  ...MATRIX_QUESTIONS_46_TO_55,

  // ── 4. Strings (56–80) ──
  ...STRING_QUESTIONS_56_TO_80,

  // ── 5. Object-Oriented Programming (81–95) ──
  ...OOP_QUESTIONS_81_TO_95,

  // ── 6. Linked List (96–110) ──
  ...LINKED_LIST_QUESTIONS_96_TO_110,

  // ── 7. Stack & Queue (111–125) ──
  ...STACK_QUEUE_QUESTIONS_111_TO_125,

  // ── 8. Trees & BST (126–140) ──
  ...TREE_QUESTIONS_126_TO_140,

  // ── 9. Hashing (141–150) ──
  ...HASHING_QUESTIONS_141_TO_150,

  // ── 10. Recursion & Backtracking (151–160) ──
  ...RECURSION_QUESTIONS_151_TO_160,

  // ── 11. Dynamic Programming (161–170) ──
  ...DP_QUESTIONS_161_TO_170,

  // ── 12. Advanced Problems (171–175) ──
  ...ADVANCED_QUESTIONS_171_TO_175,
];

