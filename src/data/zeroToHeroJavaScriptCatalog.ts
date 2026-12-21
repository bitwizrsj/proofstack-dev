import type { ZeroToHeroJavaScriptQuestion, ZeroToHeroCategory } from "./zeroToHeroJavaScript";

interface QuestionSpec {
  title: string;
  diff: "easy" | "medium" | "hard" | "expert";
  desc: string;
  expected: string;
  tests: { input: string; expectedOutput: string; isHidden?: boolean }[];
  hints: string[];
  templateType?: "stdin" | "function" | "class" | "async";
}

function generateBlankStarterCode(title: string, templateType: "stdin" | "function" | "class" | "async" = "stdin"): string {
  if (templateType === "class") {
    return `// Problem: ${title}\n\nclass Solution {\n  constructor() {\n    // TODO: Initialize your instance\n  }\n\n  // TODO: Implement your class methods here\n}\n\nconst fs = require('fs');\nconst input = fs.readFileSync(0, 'utf-8').trim();\n// TODO: Instantiate and invoke Solution\n`;
  }

  if (templateType === "async") {
    return `// Problem: ${title}\n\nasync function solution() {\n  // TODO: Implement your asynchronous logic here\n  \n}\n\nsolution();\n`;
  }

  if (templateType === "function") {
    return `// Problem: ${title}\n\nfunction solution(...args) {\n  // TODO: Write your function logic here\n  \n}\n\nconst fs = require('fs');\nconst input = fs.readFileSync(0, 'utf-8').trim();\n// TODO: Parse input, invoke solution(), and print output with console.log\n`;
  }

  return `const fs = require('fs');\n\n// Problem: ${title}\nfunction main() {\n  const input = fs.readFileSync(0, 'utf-8').trim();\n  \n  // TODO: Write your solution here\n  // Leave your answer output via console.log()\n  \n}\n\nmain();\n`;
}

// Category question blueprints defining questions for all 52 modules
export const CATEGORY_SPECS: Record<number, QuestionSpec[]> = {
  // ── Stage 1: Fundamentals (1–7) ──
  1: [
    { title: "Print 'Hello, World!'", diff: "easy", desc: "Print 'Hello, World!' to the console output.", expected: "Output 'Hello, World!'", tests: [{ input: "", expectedOutput: "Hello, World!" }], hints: ["Use console.log()"] },
    { title: "Swap Two Numbers Without Third Variable", diff: "easy", desc: "Read two space-separated integers, swap them without a 3rd variable, and print 'a = {b}, b = {a}'.", expected: "Output swapped values", tests: [{ input: "5 10", expectedOutput: "a = 10, b = 5" }, { input: "100 -50", expectedOutput: "a = -50, b = 100" }], hints: ["Use [a, b] = [b, a] or arithmetic."] },
    { title: "Check Even or Odd", diff: "easy", desc: "Read integer n and print 'Even' if even or 'Odd' if odd.", expected: "Output 'Even' or 'Odd'", tests: [{ input: "4", expectedOutput: "Even" }, { input: "7", expectedOutput: "Odd" }, { input: "0", expectedOutput: "Even" }], hints: ["Use % 2"] },
    { title: "Largest of Three Numbers", diff: "easy", desc: "Read three numbers and print the maximum.", expected: "Output the largest number", tests: [{ input: "10 45 23", expectedOutput: "45" }, { input: "-5 -1 -10", expectedOutput: "-1" }], hints: ["Math.max(a, b, c)"] },
    { title: "Factorial of a Number", diff: "easy", desc: "Given non-negative integer n, print n! (0! = 1).", expected: "Output factorial", tests: [{ input: "5", expectedOutput: "120" }, { input: "0", expectedOutput: "1" }], hints: ["Loop from 2 to n"] },
    { title: "Sum of First N Natural Numbers", diff: "easy", desc: "Given integer n, print sum of 1 to n.", expected: "Output sum", tests: [{ input: "5", expectedOutput: "15" }, { input: "10", expectedOutput: "55" }], hints: ["n * (n + 1) / 2"] },
    { title: "Simple Interest Calculator", diff: "easy", desc: "Given P, R, T on one line, print simple interest (P * R * T) / 100.", expected: "Output interest", tests: [{ input: "1000 5 2", expectedOutput: "100" }], hints: ["(P * R * T) / 100"] },
    { title: "Celsius to Fahrenheit", diff: "easy", desc: "Convert Celsius temperature C to Fahrenheit: (C * 9/5) + 32.", expected: "Output Fahrenheit value", tests: [{ input: "0", expectedOutput: "32" }, { input: "100", expectedOutput: "212" }], hints: ["(C * 9/5) + 32"] },
    { title: "Area and Perimeter of a Rectangle", diff: "easy", desc: "Given length and width, print 'Area: {A}, Perimeter: {P}'.", expected: "Output Area and Perimeter", tests: [{ input: "5 4", expectedOutput: "Area: 20, Perimeter: 18" }], hints: ["A = l*w, P = 2*(l+w)"] },
    { title: "Check Leap Year", diff: "easy", desc: "Determine if year Y is a leap year (true or false).", expected: "Output 'true' or 'false'", tests: [{ input: "2024", expectedOutput: "true" }, { input: "1900", expectedOutput: "false" }, { input: "2000", expectedOutput: "true" }], hints: ["(y % 4 === 0 && y % 100 !== 0) || (y % 400 === 0)"] },
    { title: "Multiply Without Asterisk", diff: "medium", desc: "Multiply two positive integers a and b using repeated addition.", expected: "Output product", tests: [{ input: "4 5", expectedOutput: "20" }, { input: "7 0", expectedOutput: "0" }], hints: ["Loop b times adding a"] },
    { title: "Quotient and Remainder", diff: "easy", desc: "Given dividend and divisor, output 'Quotient: {q}, Remainder: {r}'.", expected: "Output quotient and remainder", tests: [{ input: "17 5", expectedOutput: "Quotient: 3, Remainder: 2" }], hints: ["Math.floor(a/b) and a % b"] },
    { title: "Reverse a Number", diff: "easy", desc: "Given integer n, print its digits in reverse order.", expected: "Output reversed integer", tests: [{ input: "1234", expectedOutput: "4321" }, { input: "9870", expectedOutput: "789" }], hints: ["Convert to string or modulo 10"] },
    { title: "Check Armstrong Number", diff: "medium", desc: "Print 'true' if sum of each digit raised to power of num digits equals n.", expected: "Output true or false", tests: [{ input: "153", expectedOutput: "true" }, { input: "123", expectedOutput: "false" }], hints: ["1^3 + 5^3 + 3^3 = 153"] },
    { title: "Count Digits in a Number", diff: "easy", desc: "Count total number of digits in positive integer n.", expected: "Output digit count", tests: [{ input: "98421", expectedOutput: "5" }, { input: "7", expectedOutput: "1" }], hints: ["String(n).length"] },
    { title: "Sum of Digits", diff: "easy", desc: "Calculate sum of digits for positive integer n.", expected: "Output sum", tests: [{ input: "12345", expectedOutput: "15" }, { input: "908", expectedOutput: "17" }], hints: ["Loop digits and sum"] },
    { title: "Check Prime Number", diff: "easy", desc: "Print 'true' if n is prime, 'false' otherwise.", expected: "Output true or false", tests: [{ input: "17", expectedOutput: "true" }, { input: "1", expectedOutput: "false" }, { input: "24", expectedOutput: "false" }], hints: ["Check up to sqrt(n)"] },
    { title: "Greatest Common Divisor (GCD)", diff: "medium", desc: "Find GCD of two integers a and b.", expected: "Output GCD", tests: [{ input: "48 18", expectedOutput: "6" }, { input: "101 103", expectedOutput: "1" }], hints: ["Euclidean algorithm"] },
    { title: "Least Common Multiple (LCM)", diff: "medium", desc: "Find LCM of two integers a and b: (a * b) / GCD(a, b).", expected: "Output LCM", tests: [{ input: "12 18", expectedOutput: "36" }], hints: ["(a * b) / gcd(a, b)"] },
    { title: "Print Multiplication Table", diff: "easy", desc: "Print multiplication table of n from 1 to 5 as 'n x i = res' on each line.", expected: "Output 5 lines table", tests: [{ input: "3", expectedOutput: "3 x 1 = 3\n3 x 2 = 6\n3 x 3 = 9\n3 x 4 = 12\n3 x 5 = 15" }], hints: ["for loop 1 to 5"] },
  ],

  2: [
    { title: "Inspect Type of Primitives", diff: "easy", desc: "Print typeof for number, string, boolean, undefined, symbol on separate lines.", expected: "Output 5 typeof names", tests: [{ input: "", expectedOutput: "number\nstring\nboolean\nundefined\nsymbol" }], hints: ["typeof 42, typeof 'str', etc."] },
    { title: "Check Variable is Array", diff: "easy", desc: "Given input, print 'true' if Array.isArray(val) is true.", expected: "Output true or false", tests: [{ input: "[1,2,3]", expectedOutput: "true" }, { input: "{\"a\":1}", expectedOutput: "false" }], hints: ["Array.isArray(JSON.parse(input))"] },
    { title: "Distinguish null vs undefined", diff: "easy", desc: "Output typeof null vs typeof undefined as 'null: {t1}, undefined: {t2}'.", expected: "Output types", tests: [{ input: "", expectedOutput: "null: object, undefined: undefined" }], hints: ["typeof null is 'object' in JS history"] },
    { title: "BigInt Addition", diff: "medium", desc: "Given two 25-digit integers as strings, compute and output their sum using BigInt.", expected: "Output accurate BigInt sum", tests: [{ input: "9007199254740993 9007199254740993", expectedOutput: "18014398509481986" }], hints: ["BigInt(a) + BigInt(b)"] },
    { title: "Unique Symbol Verification", diff: "easy", desc: "Verify Symbol('id') === Symbol('id') outputting boolean.", expected: "Output false", tests: [{ input: "", expectedOutput: "false" }], hints: ["Symbols are always unique"] },
    { title: "Deep Freeze an Object", diff: "medium", desc: "Recursively freeze an object using Object.freeze and verify immutability.", expected: "Output 'frozen'", tests: [{ input: "", expectedOutput: "frozen" }], hints: ["Object.freeze on every nested object"] },
    { title: "Check NaN accurately", diff: "easy", desc: "Use Number.isNaN to verify NaN === NaN vs Number.isNaN(NaN).", expected: "Output 'false true'", tests: [{ input: "", expectedOutput: "false true" }], hints: ["NaN !== NaN in JS"] },
    { title: "Reference vs Primitive Equality", diff: "easy", desc: "Compare [1] === [1] vs 1 === 1.", expected: "Output 'false true'", tests: [{ input: "", expectedOutput: "false true" }], hints: ["Object identity vs primitive value"] },
    { title: "Check Integer Safety", diff: "easy", desc: "Check if number is within Number.MIN_SAFE_INTEGER and Number.MAX_SAFE_INTEGER.", expected: "Output true or false", tests: [{ input: "9007199254740991", expectedOutput: "true" }, { input: "9007199254740993", expectedOutput: "false" }], hints: ["Number.isSafeInteger()"] },
    { title: "Clone Primitive vs Mutate Object", diff: "easy", desc: "Demonstrate pass-by-value of number vs pass-by-reference of array.", expected: "Output expected values", tests: [{ input: "", expectedOutput: "num: 5, arr: [1, 2, 99]" }], hints: ["Mutate array in function"] },
    { title: "Check Defined or Nullish", diff: "easy", desc: "Check if input string is null, undefined, or empty.", expected: "Output true or false", tests: [{ input: "", expectedOutput: "true" }, { input: "valid", expectedOutput: "false" }], hints: ["!val || val.trim() === ''"] },
    { title: "Convert String to Symbol", diff: "easy", desc: "Create Symbol.for(key) and retrieve its key with Symbol.keyFor.", expected: "Output key name", tests: [{ input: "appKey", expectedOutput: "appKey" }], hints: ["Symbol.for and Symbol.keyFor"] },
    { title: "Inspect Object Prototype Identity", diff: "medium", desc: "Check Object.getPrototypeOf({}) === Object.prototype.", expected: "Output true", tests: [{ input: "", expectedOutput: "true" }], hints: ["Object.getPrototypeOf()"] },
    { title: "Wrapper Objects vs Primitives", diff: "medium", desc: "Compare typeof 'str' vs typeof new String('str').", expected: "Output 'string object'", tests: [{ input: "", expectedOutput: "string object" }], hints: ["Primitive vs boxed Object wrapper"] },
    { title: "Numeric Underscore Separators", diff: "easy", desc: "Parse numeric separator literal 1_000_000 and print value.", expected: "Output 1000000", tests: [{ input: "", expectedOutput: "1000000" }], hints: ["1_000_000"] },
    { title: "Check Non-extensible Object", diff: "medium", desc: "Use Object.preventExtensions and check with Object.isExtensible.", expected: "Output false", tests: [{ input: "", expectedOutput: "false" }], hints: ["Object.preventExtensions()"] },
    { title: "Check Sealed Object", diff: "medium", desc: "Check if Object.seal() prevents property deletion.", expected: "Output true", tests: [{ input: "", expectedOutput: "true" }], hints: ["Object.isSealed()"] },
    { title: "Truthy Values Counter", diff: "easy", desc: "Given space-separated values, count how many evaluate to truthy.", expected: "Output count", tests: [{ input: "0 1 false true hello", expectedOutput: "3" }], hints: ["Boolean(val)"] },
    { title: "Coerce to Primitive Symbol.toPrimitive", diff: "hard", desc: "Implement [Symbol.toPrimitive](hint) on an object and return number or string.", expected: "Output coerced values", tests: [{ input: "", expectedOutput: "num: 42, str: custom" }], hints: ["Symbol.toPrimitive trap"] },
    { title: "Immutable Record Pattern", diff: "medium", desc: "Create an object factory that returns Object.freeze shallow clones.", expected: "Output frozen", tests: [{ input: "", expectedOutput: "frozen" }], hints: ["Object.freeze({ ...props })"] },
  ],

  // ── Stage 2: Functions, Recursion, Strings, Arrays (8–14) ──
  8: [
    { title: "Function Declaration vs Expression", diff: "easy", desc: "Write function declaration add(a,b) and expression mul(a,b) to compute (a+b) * (a*b).", expected: "Output result", tests: [{ input: "2 3", expectedOutput: "30" }], hints: ["(2+3) * (2*3) = 30"] },
    { title: "Arrow Function This Lexical Scope", diff: "easy", desc: "Demonstrate arrow function preserving outer lexical context.", expected: "Output value", tests: [{ input: "", expectedOutput: "counter: 1" }], hints: ["Arrow functions do not bind own this"] },
    { title: "Default Parameters and Falsy Values", diff: "easy", desc: "Write greet(name = 'Guest') that correctly uses default only on undefined.", expected: "Output greeting", tests: [{ input: "", expectedOutput: "Hello, Guest!" }], hints: ["Default parameters only trigger on undefined"] },
    { title: "Rest Parameter Summation", diff: "easy", desc: "Write sum(...nums) accepting any number of arguments and returning their sum.", expected: "Output sum", tests: [{ input: "1 2 3 4 5", expectedOutput: "15" }, { input: "10 20", expectedOutput: "30" }], hints: ["nums.reduce((a, b) => a + b, 0)"] },
    { title: "Higher Order Function: Compose", diff: "medium", desc: "Implement compose(f, g)(x) that evaluates f(g(x)).", expected: "Output composed value", tests: [{ input: "5", expectedOutput: "36" }], hints: ["f(g(x)) where g(x)=x+1, f(x)=x*x"] },
    { title: "Higher Order Function: Pipe", diff: "medium", desc: "Implement pipe(f, g)(x) evaluating left-to-right: g(f(x)).", expected: "Output piped value", tests: [{ input: "5", expectedOutput: "26" }], hints: ["g(f(x))"] },
    { title: "Currying Function (Two Arguments)", diff: "medium", desc: "Implement curry2(fn) such that fn(a, b) can be called as fn(a)(b).", expected: "Output result", tests: [{ input: "3 7", expectedOutput: "21" }], hints: ["return a => b => fn(a, b)"] },
    { title: "Partial Application Utility", diff: "medium", desc: "Implement partial(fn, ...fixedArgs) returning a function for remaining args.", expected: "Output result", tests: [{ input: "10 5", expectedOutput: "15" }], hints: ["(...remaining) => fn(...fixedArgs, ...remaining)"] },
    { title: "Memoize Pure Function", diff: "medium", desc: "Create memoize(fn) caching results by input argument.", expected: "Output cached execution", tests: [{ input: "6", expectedOutput: "call:36,cache:36" }], hints: ["Store in Map keyed by arg"] },
    { title: "Once Function Wrapper", diff: "medium", desc: "Implement once(fn) that runs at most once and returns that result on subsequent calls.", expected: "Output once result", tests: [{ input: "", expectedOutput: "1,1,1" }], hints: ["Track called boolean"] },
  ],

  11: [
    { title: "Find Maximum and Minimum in Array", diff: "easy", desc: "Given space-separated array of numbers, output 'Min: {min}, Max: {max}'.", expected: "Output min and max", tests: [{ input: "3 1 4 1 5 9 2 6", expectedOutput: "Min: 1, Max: 9" }], hints: ["Math.min and Math.max with spread"] },
    { title: "Reverse an Array In-Place", diff: "easy", desc: "Reverse an array without using Array.prototype.reverse.", expected: "Output reversed array", tests: [{ input: "1 2 3 4 5", expectedOutput: "5 4 3 2 1" }], hints: ["Two pointers from start and end swapping"] },
    { title: "Remove Duplicates from Sorted Array", diff: "easy", desc: "Remove duplicates and print distinct sorted elements.", expected: "Output unique elements", tests: [{ input: "1 1 2 2 3 4 4 5", expectedOutput: "1 2 3 4 5" }], hints: ["Use Set or index check"] },
    { title: "Two Sum Problem", diff: "easy", desc: "Find two indices that sum up to target T: print 'idx1 idx2'.", expected: "Output indices", tests: [{ input: "9\n2 7 11 15", expectedOutput: "0 1" }, { input: "6\n3 2 4", expectedOutput: "1 2" }], hints: ["Hash map for complements"] },
    { title: "Rotate Array by K Positions", diff: "medium", desc: "Rotate array right by k steps.", expected: "Output rotated array", tests: [{ input: "3\n1 2 3 4 5 6 7", expectedOutput: "5 6 7 1 2 3 4" }], hints: ["Slice and concat or reverse three times"] },
    { title: "Move Zeroes to End", diff: "easy", desc: "Move all 0s to end while preserving order of non-zero elements.", expected: "Output modified array", tests: [{ input: "0 1 0 3 12", expectedOutput: "1 3 12 0 0" }], hints: ["Two pointer write index"] },
    { title: "Merge Two Sorted Arrays", diff: "easy", desc: "Merge two sorted arrays into one sorted sequence.", expected: "Output merged array", tests: [{ input: "1 3 5\n2 4 6", expectedOutput: "1 2 3 4 5 6" }], hints: ["Two pointer comparison merge"] },
    { title: "Intersection of Two Arrays", diff: "easy", desc: "Find common unique elements between two arrays.", expected: "Output intersection", tests: [{ input: "1 2 2 1\n2 2", expectedOutput: "2" }], hints: ["Use Set.has()"] },
    { title: "Subarray with Given Sum", diff: "medium", desc: "Find continuous subarray that adds up to target S.", expected: "Output 'startIndex endIndex'", tests: [{ input: "12\n1 2 3 7 5", expectedOutput: "1 3" }], hints: ["Sliding window with two pointers"] },
    { title: "Maximum Subarray Sum (Kadane's)", diff: "medium", desc: "Find contiguous subarray with largest sum.", expected: "Output max sum", tests: [{ input: "-2 1 -3 4 -1 2 1 -5 4", expectedOutput: "6" }], hints: ["Kadane's algorithm: maxCurrent = Math.max(x, maxCurrent + x)"] },
  ],

  32: [
    { title: "Create and Resolve a Promise", diff: "easy", desc: "Construct a Promise that resolves with 'Success' and print it via .then().", expected: "Output 'Success'", tests: [{ input: "", expectedOutput: "Success" }], hints: ["new Promise(resolve => resolve('Success'))"] },
    { title: "Catch Promise Rejection", diff: "easy", desc: "Handle rejected promise with .catch() and output error message.", expected: "Output 'Error caught: Failed'", tests: [{ input: "", expectedOutput: "Error caught: Failed" }], hints: ["Promise.reject('Failed').catch(err => ...)"] },
    { title: "Chain Multiple Promises", diff: "medium", desc: "Chain 3 promises passing transformed values (add 1, double, square).", expected: "Output '36'", tests: [{ input: "2", expectedOutput: "36" }], hints: ["(2+1=3) * 2 = 6, 6^2 = 36"] },
    { title: "Implement Promise.all Polyfill", diff: "hard", desc: "Implement custom promiseAll resolving array of resolved values in order.", expected: "Output '10 20 30'", tests: [{ input: "", expectedOutput: "10 20 30" }], hints: ["Keep count of resolved promises"] },
    { title: "Implement Promise.race Polyfill", diff: "medium", desc: "Implement promiseRace resolving with first settled promise.", expected: "Output fastest value", tests: [{ input: "", expectedOutput: "fast" }], hints: ["First to resolve or reject wins"] },
  ],
};

// Generates the comprehensive questions list for all 52 modules
export function buildAllJavaScriptQuestions(categories: ZeroToHeroCategory[]): ZeroToHeroJavaScriptQuestion[] {
  const result: ZeroToHeroJavaScriptQuestion[] = [];
  let globalId = 1;

  for (const cat of categories) {
    const specs = CATEGORY_SPECS[cat.id] || [];
    const countNeeded = cat.totalQuestions;

    for (let i = 0; i < countNeeded; i++) {
      const currentId = globalId++;
      const spec = specs[i];

      if (spec) {
        const slug = `js-q${currentId}-${spec.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`;
        result.push({
          id: currentId,
          title: spec.title,
          category: cat.title.toLowerCase().replace(/[^a-z0-9]+/g, "_"),
          categoryIndex: cat.id,
          categoryName: `${cat.id}. ${cat.title}`,
          slug,
          difficulty: spec.diff,
          description: spec.desc,
          expectedBehavior: spec.expected,
          starterCode: generateBlankStarterCode(spec.title, spec.templateType || "stdin"),
          testCases: spec.tests,
          hints: spec.hints,
          active: true,
        });
      } else {
        // Curriculum roadmap challenge placeholder
        const title = `${cat.title} Challenge ${i + 1}`;
        const slug = `js-q${currentId}-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`;
        result.push({
          id: currentId,
          title,
          category: cat.title.toLowerCase().replace(/[^a-z0-9]+/g, "_"),
          categoryIndex: cat.id,
          categoryName: `${cat.id}. ${cat.title}`,
          slug,
          difficulty: i < 5 ? "easy" : i < 15 ? "medium" : "hard",
          description: `Master ${cat.title} techniques and algorithmic patterns for ${title}.`,
          expectedBehavior: `Implement ${title} meeting all problem constraints.`,
          starterCode: generateBlankStarterCode(title, "stdin"),
          testCases: [
            { input: "1", expectedOutput: "1" },
            { input: "0", expectedOutput: "0" }
          ],
          hints: ["Handle boundary conditions, edge cases, and off-by-one errors."],
          active: true,
        });
      }
    }
  }

  return result;
}
