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
  { id: 2, title: "Arrays", range: "21–45", description: "Traversal, searching, sorting, multi-dimensional array operations." },
  { id: 3, title: "Strings", range: "46–70", description: "String manipulation, pattern matching, sliding window on text." },
  { id: 4, title: "Linked List", range: "71–85", description: "Singly/doubly linked lists, cycle detection, multi-pointer strategies." },
  { id: 5, title: "Stack & Queue", range: "86–100", description: "LIFO & FIFO structures, expression evaluation, monotonic stacks." },
  { id: 6, title: "Trees & BST", range: "101–115", description: "Binary trees, traversals, BST properties, ancestor problems." },
  { id: 7, title: "Hashing", range: "116–125", description: "HashMaps, HashSets, frequency counting, fast O(1) lookups." },
  { id: 8, title: "Recursion & Backtracking", range: "126–135", description: "Subsets, permutations, N-Queens, maze traversal." },
  { id: 9, title: "Dynamic Programming", range: "136–145", description: "Memoization, tabulation, subproblem optimization." },
  { id: 10, title: "Advanced Problems", range: "146–150", description: "System design basics, LRU caches, multithreading, system architectures." },
  { id: 11, title: "2D Arrays", range: "151–160", description: "Matrix creation, traversal, searching, rotation, transpose, spiral order, and more." },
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
      { input: "0\n0", expectedOutput: "a = 0, b = 0" }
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
    expectedBehavior: "Read an integer from stdin and print 'Even' if n % 2 == 0, otherwise print 'Odd'.",
    starterCode: `import java.util.Scanner;\n\npublic class Main {\n    public static boolean isEven(int n) {\n        // Return true if even, false if odd\n        return false;\n    }\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int num = scanner.nextInt();\n        \n        // Write your logic here\n    }\n}`,
    hints: ["Use the modulus operator % 2.", "Alternatively check the least significant bit with (n & 1) == 0."],
    active: true,
    testCases: [
      { input: "42", expectedOutput: "Even" },
      { input: "7", expectedOutput: "Odd" },
      { input: "0", expectedOutput: "Even" },
      { input: "-5", expectedOutput: "Odd" }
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
    description: "Write a function to return the largest of three integers `a`, `b`, and `c`.",
    expectedBehavior: "Read three integers from stdin and print the maximum value.",
    starterCode: `public class Main {\n    public static void main(String[] args) {\n        // Write your logic here to find and print the largest number\n    }\n}`,
    hints: ["You can use conditional if-else statements or Math.max(a, Math.max(b, c))."],
    active: true,
    testCases: [
      { input: "10\n25\n15", expectedOutput: "25" },
      { input: "-5\n-1\n-10", expectedOutput: "-1" },
      { input: "7\n7\n7", expectedOutput: "7" }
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
      { input: "0", expectedOutput: "Zero" }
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
    starterCode: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        \n        // Write your logic here. (Hint: Use 'long' for the result)\n    }\n}`,
    hints: ["Use a loop from 1 to n or recursion.", "Use `long` to prevent overflow for numbers > 12."],
    active: true,
    testCases: [
      { input: "5", expectedOutput: "120" },
      { input: "0", expectedOutput: "1" },
      { input: "10", expectedOutput: "3628800" }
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
      { input: "5", expectedOutput: "0 1 1 2 3" }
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
      { input: "0", expectedOutput: "0" }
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
      { input: "1331", expectedOutput: "true" }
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
      { input: "97", expectedOutput: "true" }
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
      { input: "20\n25", expectedOutput: "23" }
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
      { input: "7\n13", expectedOutput: "1" }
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
      { input: "7\n14", expectedOutput: "14" }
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
      { input: "-55", expectedOutput: "2" }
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
      { input: "-55", expectedOutput: "10" }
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
      { input: "123", expectedOutput: "false" }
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
      { input: "12", expectedOutput: "false" }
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
      { input: "2", expectedOutput: "2 x 1 = 2\n2 x 2 = 4\n2 x 3 = 6\n2 x 4 = 8\n2 x 5 = 10\n2 x 6 = 12\n2 x 7 = 14\n2 x 8 = 16\n2 x 9 = 18\n2 x 10 = 20" }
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
    expectedBehavior: "Read N from stdin and print a centered number pyramid.",
    starterCode: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        \n        // Write your logic here\n    }\n}`,
    hints: ["Use nested loops for leading spaces and numbers."],
    active: true,
    testCases: [
      { input: "3", expectedOutput: "  1 \n 1 2 \n1 2 3 \n" },
      { input: "2", expectedOutput: " 1 \n1 2 \n" },
      { input: "4", expectedOutput: "   1 \n  1 2 \n 1 2 3 \n1 2 3 4 \n" }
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
      { input: "5", expectedOutput: "*\n**\n***\n****\n*****" }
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

  // ── Questions 26–150 placeholders for full syllabus track visibility ──
  ...[
    "Reverse an array", "Rotate an array left", "Rotate an array right", "Merge two sorted arrays",
    "Sort an array", "Find missing number", "Find common elements between arrays", "Find intersection of arrays",
    "Find union of arrays", "Move all zeros to the end", "Find maximum subarray sum (Kadane's Algorithm)",
    "Find pair with a given sum", "Find triplet with a given sum", "Find equilibrium index", "Find frequency of elements",
    "Count even and odd numbers", "Find majority element", "Rearrange positive and negative numbers",
    "Find leaders in an array", "Find the longest consecutive sequence"
  ].map((title, i) => ({
    id: 26 + i,
    title,
    category: "arrays",
    categoryIndex: 2,
    categoryName: "2. Arrays (21–45)",
    slug: `java-q${26 + i}-${title.toLowerCase().replace(/[^a-z0-0]+/g, '-')}`,
    difficulty: "medium" as const,
    description: `Solve the problem: ${title}.`,
    expectedBehavior: "Correct algorithmic solution in Java.",
    starterCode: `public class Main {\n    public static void main(String[] args) {\n        // Solution for: ${title}\n    }\n}`,
    hints: ["Will be unlocked in next draft update."],
    explanationQuestions: getQuestionsForTitle(title),
    active: true,
  })),

  // ── 3. Strings (46–70) ──
  ...[
    "Reverse a string", "Check if a string is a palindrome", "Count vowels and consonants", "Count words",
    "Remove whitespace", "Remove duplicate characters", "Find duplicate characters", "Check if two strings are anagrams",
    "Find the first non-repeated character", "Find the first repeated character", "Find the longest word",
    "Count character frequency", "Compress a string", "Reverse words in a sentence", "Check if one string is a rotation of another",
    "Convert lowercase to uppercase", "Find all substrings", "Find the longest common prefix", "Validate parentheses",
    "Remove special characters", "Find the longest palindrome substring", "Check if a string contains only digits",
    "Find the most frequent character", "Replace spaces with %20", "Check if two strings are isomorphic"
  ].map((title, i) => ({
    id: 46 + i,
    title,
    category: "strings",
    categoryIndex: 3,
    categoryName: "3. Strings (46–70)",
    slug: `java-q${46 + i}-${title.toLowerCase().replace(/[^a-z0-0]+/g, '-')}`,
    difficulty: "easy" as const,
    description: `Solve the string problem: ${title}.`,
    expectedBehavior: "Correct string algorithm.",
    starterCode: `public class Main {\n    public static void main(String[] args) {\n        // Solution for: ${title}\n    }\n}`,
    hints: ["Will be unlocked in next draft update."],
    explanationQuestions: getQuestionsForTitle(title),
    active: true,
  })),

  // ── 4. Linked List (71–85) ──
  ...[
    "Create a singly linked list", "Reverse a linked list", "Detect a loop", "Find the middle node",
    "Remove duplicates", "Merge two sorted linked lists", "Delete a node without the head pointer",
    "Find the nth node from the end", "Check if a linked list is a palindrome", "Reverse in groups of K",
    "Find the intersection point", "Detect and remove a cycle", "Flatten a linked list", "Sort a linked list",
    "Clone a linked list with random pointers"
  ].map((title, i) => ({
    id: 71 + i,
    title,
    category: "linked_list",
    categoryIndex: 4,
    categoryName: "4. Linked List (71–85)",
    slug: `java-q${71 + i}-${title.toLowerCase().replace(/[^a-z0-0]+/g, '-')}`,
    difficulty: "medium" as const,
    description: `Solve linked list problem: ${title}.`,
    expectedBehavior: "Correct pointer manipulation in Java.",
    starterCode: `public class Main {\n    public static void main(String[] args) {\n        // Solution for: ${title}\n    }\n}`,
    hints: ["Will be unlocked in next draft update."],
    explanationQuestions: getQuestionsForTitle(title),
    active: true,
  })),

  // ── 5. Stack & Queue (86–100) ──
  ...[
    "Implement a stack using an array", "Implement a stack using a linked list", "Implement a queue using an array",
    "Implement a queue using a linked list", "Implement a queue using two stacks", "Implement a stack using two queues",
    "Reverse a stack", "Reverse a queue", "Check balanced parentheses", "Next greater element",
    "Stock span problem", "Min Stack", "Circular queue", "Evaluate postfix expression", "Infix to postfix conversion"
  ].map((title, i) => ({
    id: 86 + i,
    title,
    category: "stack_queue",
    categoryIndex: 5,
    categoryName: "5. Stack & Queue (86–100)",
    slug: `java-q${86 + i}-${title.toLowerCase().replace(/[^a-z0-0]+/g, '-')}`,
    difficulty: "medium" as const,
    description: `Solve data structure problem: ${title}.`,
    expectedBehavior: "Correct LIFO/FIFO execution.",
    starterCode: `public class Main {\n    public static void main(String[] args) {\n        // Solution for: ${title}\n    }\n}`,
    hints: ["Will be unlocked in next draft update."],
    explanationQuestions: getQuestionsForTitle(title),
    active: true,
  })),

  // ── 6. Trees & BST (101–115) ──
  ...[
    "Create a binary tree", "Inorder traversal", "Preorder traversal", "Postorder traversal",
    "Level-order traversal", "Find tree height", "Count leaf nodes", "Check if two trees are identical",
    "Check if a tree is balanced", "Find the Lowest Common Ancestor (LCA)", "Validate a Binary Search Tree (BST)",
    "Find the kth smallest element in a BST", "Mirror a binary tree", "Diameter of a binary tree",
    "Serialize and deserialize a binary tree"
  ].map((title, i) => ({
    id: 101 + i,
    title,
    category: "trees",
    categoryIndex: 6,
    categoryName: "6. Trees & BST (101–115)",
    slug: `java-q${101 + i}-${title.toLowerCase().replace(/[^a-z0-0]+/g, '-')}`,
    difficulty: "hard" as const,
    description: `Solve tree problem: ${title}.`,
    expectedBehavior: "Correct tree traversal / property validation.",
    starterCode: `public class Main {\n    public static void main(String[] args) {\n        // Solution for: ${title}\n    }\n}`,
    hints: ["Will be unlocked in next draft update."],
    explanationQuestions: getQuestionsForTitle(title),
    active: true,
  })),

  // ── 7. Hashing (116–125) ──
  ...[
    "Two Sum problem", "Find duplicates using a HashSet", "Count frequencies using a HashMap",
    "Group anagrams", "Find the first unique element", "Find the longest consecutive sequence",
    "Detect duplicate values", "Find subarrays with sum K", "Find common elements", "LRU Cache implementation"
  ].map((title, i) => ({
    id: 116 + i,
    title,
    category: "hashing",
    categoryIndex: 7,
    categoryName: "7. Hashing (116–125)",
    slug: `java-q${116 + i}-${title.toLowerCase().replace(/[^a-z0-0]+/g, '-')}`,
    difficulty: "medium" as const,
    description: `Solve hashing problem: ${title}.`,
    expectedBehavior: "O(1) hash map operations.",
    starterCode: `public class Main {\n    public static void main(String[] args) {\n        // Solution for: ${title}\n    }\n}`,
    hints: ["Will be unlocked in next draft update."],
    explanationQuestions: getQuestionsForTitle(title),
    active: true,
  })),

  // ── 8. Recursion & Backtracking (126–135) ──
  ...[
    "Factorial using recursion", "Fibonacci using recursion", "Generate all subsets", "Generate permutations",
    "Solve the N-Queens problem", "Solve Sudoku", "Rat in a Maze", "Word Search", "Tower of Hanoi",
    "Generate balanced parentheses"
  ].map((title, i) => ({
    id: 126 + i,
    title,
    category: "recursion",
    categoryIndex: 8,
    categoryName: "8. Recursion & Backtracking (126–135)",
    slug: `java-q${126 + i}-${title.toLowerCase().replace(/[^a-z0-0]+/g, '-')}`,
    difficulty: "hard" as const,
    description: `Solve backtracking problem: ${title}.`,
    expectedBehavior: "Correct recursive depth-first search logic.",
    starterCode: `public class Main {\n    public static void main(String[] args) {\n        // Solution for: ${title}\n    }\n}`,
    hints: ["Will be unlocked in next draft update."],
    explanationQuestions: getQuestionsForTitle(title),
    active: true,
  })),

  // ── 9. Dynamic Programming (136–145) ──
  ...[
    "Climbing stairs", "Coin change", "Knapsack (0/1)", "Longest Common Subsequence (LCS)",
    "Longest Increasing Subsequence (LIS)", "Edit distance", "House Robber", "Maximum Product Subarray",
    "Minimum Path Sum", "Partition Equal Subset Sum"
  ].map((title, i) => ({
    id: 136 + i,
    title,
    category: "dp",
    categoryIndex: 9,
    categoryName: "9. Dynamic Programming (136–145)",
    slug: `java-q${136 + i}-${title.toLowerCase().replace(/[^a-z0-0]+/g, '-')}`,
    difficulty: "hard" as const,
    description: `Solve DP problem: ${title}.`,
    expectedBehavior: "Optimal subproblem lookup / tabulation solution.",
    starterCode: `public class Main {\n    public static void main(String[] args) {\n        // Solution for: ${title}\n    }\n}`,
    hints: ["Will be unlocked in next draft update."],
    explanationQuestions: [
      "What is the time complexity of your solution and why?",
      "Can you walk through your algorithm step-by-step?"
    ],
    active: true,
  })),

  // ── 10. Advanced Problems (146–150) ──
  ...[
    "Implement an LRU Cache", "Design a Parking Lot system", "Design a Library Management System",
    "Implement a URL Shortener", "Design a Multi-threaded Producer-Consumer system"
  ].map((title, i) => ({
    id: 146 + i,
    title,
    category: "advanced",
    categoryIndex: 10,
    categoryName: "10. Advanced Problems (146–150)",
    slug: `java-q${146 + i}-${title.toLowerCase().replace(/[^a-z0-0]+/g, '-')}`,
    difficulty: "expert" as const,
    description: `Design & implement system problem: ${title}.`,
    expectedBehavior: "Clean object oriented / multithreaded architecture.",
    starterCode: `public class Main {\n    public static void main(String[] args) {\n        // Solution for: ${title}\n    }\n}`,
    hints: ["Will be unlocked in next draft update."],
    explanationQuestions: [
      "What is the time complexity of your solution and why?",
      "Can you walk through your algorithm step-by-step?"
    ],
    active: true,
  })),

  // ── 11. 2D Arrays (151–160) ──
  {
    id: 151,
    title: "Create and print a 2D matrix",
    category: "2d_arrays",
    categoryIndex: 11,
    categoryName: "11. 2D Arrays (151–160)",
    slug: "java-q151-create-print-2d-matrix",
    difficulty: "easy",
    description: "Read a 2D matrix of size R×C from stdin and print it row by row, with elements separated by spaces.",
    expectedBehavior: "Read R and C, then R×C integers. Print the matrix with each row on a new line and elements separated by a single space.",
    starterCode: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int r = scanner.nextInt();\n        int c = scanner.nextInt();\n        int[][] matrix = new int[r][c];\n        for (int i = 0; i < r; i++) {\n            for (int j = 0; j < c; j++) {\n                matrix[i][j] = scanner.nextInt();\n            }\n        }\n        // Print the matrix row by row\n        \n    }\n}`,
    hints: [
      "Use a nested for-loop: outer for rows (i), inner for columns (j).",
      "Use System.out.print() inside the inner loop and System.out.println() at the end of each row."
    ],
    active: true,
    testCases: [
      { input: "2 3\n1 2 3\n4 5 6", expectedOutput: "1 2 3\n4 5 6" },
      { input: "3 3\n1 2 3\n4 5 6\n7 8 9", expectedOutput: "1 2 3\n4 5 6\n7 8 9" },
      { input: "1 4\n10 20 30 40", expectedOutput: "10 20 30 40" }
    ],
    explanationQuestions: [
      "How do row-major and column-major order differ in memory layout for 2D arrays?",
      "What is the relationship between a 2D array and an array of arrays in Java?"
    ]
  },
  {
    id: 152,
    title: "Find the sum of each row and column in a matrix",
    category: "2d_arrays",
    categoryIndex: 11,
    categoryName: "11. 2D Arrays (151–160)",
    slug: "java-q152-row-column-sum-matrix",
    difficulty: "easy",
    description: "Given a 2D matrix, compute and print the sum of each row and the sum of each column.",
    expectedBehavior: "Read R and C, then the matrix. Print 'Row i: <sum>' for each row, then 'Col j: <sum>' for each column.",
    starterCode: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int r = scanner.nextInt();\n        int c = scanner.nextInt();\n        int[][] matrix = new int[r][c];\n        for (int i = 0; i < r; i++)\n            for (int j = 0; j < c; j++)\n                matrix[i][j] = scanner.nextInt();\n        \n        // Print row sums then column sums\n        \n    }\n}`,
    hints: [
      "For row sum: iterate j over each row i.",
      "For column sum: iterate i over each column j."
    ],
    active: true,
    testCases: [
      { input: "2 3\n1 2 3\n4 5 6", expectedOutput: "Row 0: 6\nRow 1: 15\nCol 0: 5\nCol 1: 7\nCol 2: 9" },
      { input: "3 3\n1 0 0\n0 1 0\n0 0 1", expectedOutput: "Row 0: 1\nRow 1: 1\nRow 2: 1\nCol 0: 1\nCol 1: 1\nCol 2: 1" }
    ],
    explanationQuestions: [
      "How do you accumulate a row sum versus a column sum differently using nested loops?",
      "What is the time complexity of computing all row and column sums?"
    ]
  },
  {
    id: 153,
    title: "Transpose a matrix",
    category: "2d_arrays",
    categoryIndex: 11,
    categoryName: "11. 2D Arrays (151–160)",
    slug: "java-q153-transpose-matrix",
    difficulty: "easy",
    description: "Compute the transpose of a given N×N square matrix (swap rows with columns).",
    expectedBehavior: "Read N, then an N×N matrix. Print the transposed matrix row by row, elements space-separated.",
    starterCode: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int[][] matrix = new int[n][n];\n        for (int i = 0; i < n; i++)\n            for (int j = 0; j < n; j++)\n                matrix[i][j] = scanner.nextInt();\n        \n        // Transpose and print\n        \n    }\n}`,
    hints: [
      "Swap matrix[i][j] with matrix[j][i] for all i < j (in-place for square matrices).",
      "Or create a new matrix T where T[j][i] = matrix[i][j]."
    ],
    active: true,
    testCases: [
      { input: "3\n1 2 3\n4 5 6\n7 8 9", expectedOutput: "1 4 7\n2 5 8\n3 6 9" },
      { input: "2\n1 2\n3 4", expectedOutput: "1 3\n2 4" },
      { input: "1\n5", expectedOutput: "5" }
    ],
    explanationQuestions: [
      "How do you transpose a non-square (R×C) matrix? What dimensions does the result have?",
      "Can you transpose a square matrix in-place without extra memory? How?"
    ]
  },
  {
    id: 154,
    title: "Search for an element in a matrix",
    category: "2d_arrays",
    categoryIndex: 11,
    categoryName: "11. 2D Arrays (151–160)",
    slug: "java-q154-search-element-matrix",
    difficulty: "easy",
    description: "Search for a target value in an R×C matrix and print its position, or 'Not found' if absent.",
    expectedBehavior: "Read R, C, then R×C integers, then target. Print 'Found at (row, col)' (0-indexed) or 'Not found'.",
    starterCode: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int r = scanner.nextInt();\n        int c = scanner.nextInt();\n        int[][] matrix = new int[r][c];\n        for (int i = 0; i < r; i++)\n            for (int j = 0; j < c; j++)\n                matrix[i][j] = scanner.nextInt();\n        int target = scanner.nextInt();\n        \n        // Search and print result\n        \n    }\n}`,
    hints: [
      "Use nested loops. When you find the target, print the indices and stop.",
      "If the matrix is sorted row-wise and column-wise, you can use the Staircase Search (O(R+C))."
    ],
    active: true,
    testCases: [
      { input: "3 3\n1 2 3\n4 5 6\n7 8 9\n5", expectedOutput: "Found at (1, 1)" },
      { input: "2 2\n10 20\n30 40\n99", expectedOutput: "Not found" },
      { input: "2 3\n1 2 3\n4 5 6\n1", expectedOutput: "Found at (0, 0)" }
    ],
    explanationQuestions: [
      "How do you perform an efficient O(R+C) search on a row-sorted and column-sorted matrix?",
      "What is the worst-case time complexity of a brute-force linear search through a matrix?"
    ]
  },
  {
    id: 155,
    title: "Find the diagonal sum of a matrix",
    category: "2d_arrays",
    categoryIndex: 11,
    categoryName: "11. 2D Arrays (151–160)",
    slug: "java-q155-diagonal-sum-matrix",
    difficulty: "easy",
    description: "Compute the sum of both the primary diagonal (top-left to bottom-right) and the secondary diagonal (top-right to bottom-left) of an N×N matrix.",
    expectedBehavior: "Read N then an N×N matrix. Print 'Primary: <sum>' and 'Secondary: <sum>'.",
    starterCode: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int[][] matrix = new int[n][n];\n        for (int i = 0; i < n; i++)\n            for (int j = 0; j < n; j++)\n                matrix[i][j] = scanner.nextInt();\n        \n        // Compute and print primary and secondary diagonal sums\n        \n    }\n}`,
    hints: [
      "Primary diagonal: matrix[i][i] for i from 0 to n-1.",
      "Secondary diagonal: matrix[i][n-1-i] for i from 0 to n-1."
    ],
    active: true,
    testCases: [
      { input: "3\n1 2 3\n4 5 6\n7 8 9", expectedOutput: "Primary: 15\nSecondary: 15" },
      { input: "2\n1 2\n3 4", expectedOutput: "Primary: 5\nSecondary: 5" },
      { input: "3\n1 0 0\n0 2 0\n0 0 3", expectedOutput: "Primary: 6\nSecondary: 2" }
    ],
    explanationQuestions: [
      "How does the index formula differ between the primary and secondary diagonal?",
      "If n is odd, which element is shared by both diagonals? How do you avoid double-counting?"
    ]
  },
  {
    id: 156,
    title: "Print a matrix in spiral order",
    category: "2d_arrays",
    categoryIndex: 11,
    categoryName: "11. 2D Arrays (151–160)",
    slug: "java-q156-spiral-order-matrix",
    difficulty: "medium",
    description: "Print all elements of an R×C matrix in clockwise spiral order (outer ring first, then inner).",
    expectedBehavior: "Read R, C, then the matrix. Print all elements space-separated in clockwise spiral order.",
    starterCode: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int r = scanner.nextInt();\n        int c = scanner.nextInt();\n        int[][] matrix = new int[r][c];\n        for (int i = 0; i < r; i++)\n            for (int j = 0; j < c; j++)\n                matrix[i][j] = scanner.nextInt();\n        \n        // Print in spiral order\n        int top = 0, bottom = r - 1, left = 0, right = c - 1;\n        StringBuilder sb = new StringBuilder();\n        while (top <= bottom && left <= right) {\n            // Fill in the spiral logic here\n        }\n        System.out.println(sb.toString().trim());\n    }\n}`,
    hints: [
      "Maintain four boundaries: top, bottom, left, right. Peel them inward layer by layer.",
      "Order of traversal per layer: left→right (top row), top→bottom (right col), right→left (bottom row), bottom→top (left col)."
    ],
    active: true,
    testCases: [
      { input: "3 3\n1 2 3\n4 5 6\n7 8 9", expectedOutput: "1 2 3 6 9 8 7 4 5" },
      { input: "2 4\n1 2 3 4\n5 6 7 8", expectedOutput: "1 2 3 4 8 7 6 5" },
      { input: "1 5\n1 2 3 4 5", expectedOutput: "1 2 3 4 5" }
    ],
    explanationQuestions: [
      "How do the four boundary pointers (top, bottom, left, right) help in simulating spiral traversal?",
      "What edge cases must you handle when the matrix has only one row or one column remaining?"
    ]
  },
  {
    id: 157,
    title: "Rotate a matrix 90 degrees clockwise",
    category: "2d_arrays",
    categoryIndex: 11,
    categoryName: "11. 2D Arrays (151–160)",
    slug: "java-q157-rotate-matrix-90",
    difficulty: "medium",
    description: "Rotate an N×N square matrix 90 degrees clockwise in-place.",
    expectedBehavior: "Read N then an N×N matrix. Print the rotated matrix.",
    starterCode: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int[][] matrix = new int[n][n];\n        for (int i = 0; i < n; i++)\n            for (int j = 0; j < n; j++)\n                matrix[i][j] = scanner.nextInt();\n        \n        // Step 1: Transpose the matrix\n        // Step 2: Reverse each row\n        \n        // Print result\n        for (int i = 0; i < n; i++) {\n            StringBuilder sb = new StringBuilder();\n            for (int j = 0; j < n; j++) {\n                if (j > 0) sb.append(\" \");\n                sb.append(matrix[i][j]);\n            }\n            System.out.println(sb.toString());\n        }\n    }\n}`,
    hints: [
      "Classic two-step: (1) Transpose the matrix in-place, (2) Reverse each row.",
      "For counter-clockwise: (1) Transpose, (2) Reverse each column."
    ],
    active: true,
    testCases: [
      { input: "3\n1 2 3\n4 5 6\n7 8 9", expectedOutput: "7 4 1\n8 5 2\n9 6 3" },
      { input: "2\n1 2\n3 4", expectedOutput: "3 1\n4 2" },
      { input: "1\n7", expectedOutput: "7" }
    ],
    explanationQuestions: [
      "Why does transpose + row-reverse produce a 90-degree clockwise rotation?",
      "How would you rotate the matrix 180 degrees or 270 degrees using the same technique?"
    ]
  },
  {
    id: 158,
    title: "Find the maximum element in each row",
    category: "2d_arrays",
    categoryIndex: 11,
    categoryName: "11. 2D Arrays (151–160)",
    slug: "java-q158-max-element-each-row",
    difficulty: "easy",
    description: "For each row in an R×C matrix, find and print the maximum element.",
    expectedBehavior: "Read R and C, then R×C integers. Print the maximum element of each row, one per line.",
    starterCode: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int r = scanner.nextInt();\n        int c = scanner.nextInt();\n        int[][] matrix = new int[r][c];\n        for (int i = 0; i < r; i++)\n            for (int j = 0; j < c; j++)\n                matrix[i][j] = scanner.nextInt();\n        \n        // Find max in each row and print it\n        \n    }\n}`,
    hints: [
      "For each row i, initialize rowMax = matrix[i][0], then compare with remaining columns."
    ],
    active: true,
    testCases: [
      { input: "3 4\n1 8 3 2\n5 2 9 1\n4 6 0 7", expectedOutput: "8\n9\n7" },
      { input: "2 2\n-1 -5\n-3 -2", expectedOutput: "-1\n-2" },
      { input: "1 3\n10 20 15", expectedOutput: "20" }
    ],
    explanationQuestions: [
      "How would you find the minimum element of each column instead of each row?",
      "Can you do this using Java Streams? What would that look like?"
    ]
  },
  {
    id: 159,
    title: "Check if a matrix is symmetric",
    category: "2d_arrays",
    categoryIndex: 11,
    categoryName: "11. 2D Arrays (151–160)",
    slug: "java-q159-check-symmetric-matrix",
    difficulty: "easy",
    description: "A square matrix is symmetric if it equals its own transpose (matrix[i][j] == matrix[j][i] for all i, j). Check if the given N×N matrix is symmetric.",
    expectedBehavior: "Read N then an N×N matrix. Print 'Symmetric' if it equals its transpose, otherwise 'Not Symmetric'.",
    starterCode: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int[][] matrix = new int[n][n];\n        for (int i = 0; i < n; i++)\n            for (int j = 0; j < n; j++)\n                matrix[i][j] = scanner.nextInt();\n        \n        // Check symmetry and print result\n        \n    }\n}`,
    hints: [
      "Check if matrix[i][j] == matrix[j][i] for all i and j where i != j.",
      "You only need to check the upper triangle (j > i) against the lower triangle."
    ],
    active: true,
    testCases: [
      { input: "3\n1 2 3\n2 4 5\n3 5 6", expectedOutput: "Symmetric" },
      { input: "3\n1 2 3\n4 5 6\n7 8 9", expectedOutput: "Not Symmetric" },
      { input: "2\n1 0\n0 1", expectedOutput: "Symmetric" }
    ],
    explanationQuestions: [
      "What is the mathematical definition of a symmetric matrix and where is it used (e.g., in graph adjacency matrices)?",
      "Why do you only need to check the upper-triangular portion of the matrix for symmetry?"
    ]
  },
  {
    id: 160,
    title: "Multiply two matrices",
    category: "2d_arrays",
    categoryIndex: 11,
    categoryName: "11. 2D Arrays (151–160)",
    slug: "java-q160-multiply-two-matrices",
    difficulty: "medium",
    description: "Multiply two matrices A (R×K) and B (K×C) and print the resulting R×C matrix.",
    expectedBehavior: "Read R, K, C. Then read matrix A (R×K) and matrix B (K×C). Print the product matrix, elements space-separated per row.",
    starterCode: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int r = scanner.nextInt();\n        int k = scanner.nextInt();\n        int c = scanner.nextInt();\n        int[][] a = new int[r][k];\n        int[][] b = new int[k][c];\n        for (int i = 0; i < r; i++)\n            for (int j = 0; j < k; j++)\n                a[i][j] = scanner.nextInt();\n        for (int i = 0; i < k; i++)\n            for (int j = 0; j < c; j++)\n                b[i][j] = scanner.nextInt();\n        \n        int[][] result = new int[r][c];\n        // Compute result[i][j] = sum of a[i][p] * b[p][j] for p in 0..k-1\n        \n        // Print result\n        for (int i = 0; i < r; i++) {\n            StringBuilder sb = new StringBuilder();\n            for (int j = 0; j < c; j++) {\n                if (j > 0) sb.append(\" \");\n                sb.append(result[i][j]);\n            }\n            System.out.println(sb.toString());\n        }\n    }\n}`,
    hints: [
      "Use three nested loops: i (rows of A), j (cols of B), p (shared dimension K). result[i][j] += a[i][p] * b[p][j].",
      "The resulting matrix has dimensions R×C."
    ],
    active: true,
    testCases: [
      { input: "2 3 2\n1 2 3\n4 5 6\n7 8\n9 10\n11 12", expectedOutput: "58 64\n139 154" },
      { input: "2 2 2\n1 0\n0 1\n5 6\n7 8", expectedOutput: "5 6\n7 8" },
      { input: "1 2 1\n3 4\n2\n1", expectedOutput: "10" }
    ],
    explanationQuestions: [
      "What is the time complexity of the standard O(R×K×C) matrix multiplication? Are there faster algorithms?",
      "What condition must be satisfied for two matrices to be multipliable (dimensions compatibility)?"
    ]
  },
];
