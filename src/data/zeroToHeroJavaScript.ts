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
  htmlStarter?: string;
  isDom?: boolean;
  domTests?: {
    name: string;
    inputLabel?: string;
    expectedOutput: string;
    testCode: string;
    isHidden?: boolean;
  }[];
  testCases?: { input: string; expectedOutput: string; isHidden?: boolean }[];
  explanationQuestions?: string[];
  hints: string[];
  active: boolean;
};

export type ZeroToHeroJavaScriptQuestion = Challenge;

export interface ZeroToHeroCategory {
  id: number;
  stage: string;
  title: string;
  range: string;
  description: string;
  totalQuestions: number;
}

export const JAVASCRIPT_STAGES = [
  "Stage 1 — JavaScript Fundamentals",
  "Stage 2 — Core JavaScript",
  "Stage 3 — Advanced Core JavaScript",
  "Stage 4 — DOM & Browser Programming",
  "Stage 5 — Asynchronous JavaScript",
  "Stage 6 — JavaScript Libraries & Ecosystem",
  "Stage 7 — Advanced Problem Solving",
] as const;

export const JAVASCRIPT_CATEGORIES: ZeroToHeroCategory[] = [
  // ── Stage 1 — JavaScript Fundamentals (Beginner) ──
  { id: 1, stage: "Stage 1 — JavaScript Fundamentals", title: "Basic Programming", range: "1–20", description: "Hello world, input/output, swapping, math operations, and basic arithmetic.", totalQuestions: 20 },
  { id: 2, stage: "Stage 1 — JavaScript Fundamentals", title: "Variables & Data Types", range: "21–40", description: "var, let, const, primitive vs reference types, typeof, Symbol, BigInt.", totalQuestions: 20 },
  { id: 3, stage: "Stage 1 — JavaScript Fundamentals", title: "Type Conversion & Coercion", range: "41–60", description: "Implicit and explicit coercion, truthy/falsy, String(), Number(), Boolean().", totalQuestions: 20 },
  { id: 4, stage: "Stage 1 — JavaScript Fundamentals", title: "Operators & Expressions", range: "61–85", description: "Arithmetic, assignment, comparison (== vs ===), logical, nullish coalescing (??).", totalQuestions: 25 },
  { id: 5, stage: "Stage 1 — JavaScript Fundamentals", title: "Conditional Statements", range: "86–105", description: "if-else, ternary operator, switch-case, nested conditions.", totalQuestions: 20 },
  { id: 6, stage: "Stage 1 — JavaScript Fundamentals", title: "Loops & Iterations", range: "106–130", description: "for, while, do-while, for...of, for...in, break, continue.", totalQuestions: 25 },
  { id: 7, stage: "Stage 1 — JavaScript Fundamentals", title: "Pattern Programming", range: "131–150", description: "Star patterns, pyramid, diamond, numeric patterns, inverted triangles.", totalQuestions: 20 },

  // ── Stage 2 — Core JavaScript (Beginner → Intermediate) ──
  { id: 8, stage: "Stage 2 — Core JavaScript", title: "Functions", range: "151–175", description: "Declarations, expressions, arrow functions, default params, rest params.", totalQuestions: 25 },
  { id: 9, stage: "Stage 2 — Core JavaScript", title: "Recursion", range: "176–190", description: "Base cases, recursive call stack, tree recursion, tail recursion optimization.", totalQuestions: 15 },
  { id: 10, stage: "Stage 2 — Core JavaScript", title: "Strings", range: "191–215", description: "String methods, slicing, template literals, anagrams, palindromes, substring matching.", totalQuestions: 25 },
  { id: 11, stage: "Stage 2 — Core JavaScript", title: "Arrays", range: "216–250", description: "1D arrays, 2D matrices, traversal, searching, sorting, subarrays, sliding window.", totalQuestions: 35 },
  { id: 12, stage: "Stage 2 — Core JavaScript", title: "Array Methods", range: "251–280", description: "map, filter, reduce, forEach, some, every, find, flat, flatMap.", totalQuestions: 30 },
  { id: 13, stage: "Stage 2 — Core JavaScript", title: "Objects", range: "281–310", description: "Object literals, keys, values, entries, nested objects, shallow vs deep copying.", totalQuestions: 30 },
  { id: 14, stage: "Stage 2 — Core JavaScript", title: "Object Methods & Destructuring", range: "311–330", description: "Object destructuring, rename properties, computed property names, Object.assign.", totalQuestions: 20 },

  // ── Stage 3 — Advanced Core JavaScript (Intermediate → Advanced) ──
  { id: 15, stage: "Stage 3 — Advanced Core JavaScript", title: "Scope, Hoisting & Execution Context", range: "331–355", description: "Global, function, and block scope, Temporal Dead Zone (TDZ), call stack.", totalQuestions: 25 },
  { id: 16, stage: "Stage 3 — Advanced Core JavaScript", title: "Closures & Higher-Order Functions", range: "356–380", description: "Lexical scoping, function factories, memoization, currying, data privacy.", totalQuestions: 25 },
  { id: 17, stage: "Stage 3 — Advanced Core JavaScript", title: "The this Keyword", range: "381–400", description: "Implicit binding, explicit binding, arrow function lexical this, new binding.", totalQuestions: 20 },
  { id: 18, stage: "Stage 3 — Advanced Core JavaScript", title: "Call, Apply & Bind", range: "401–415", description: "Explicit context borrowing, function currying with bind, method borrowing.", totalQuestions: 15 },
  { id: 19, stage: "Stage 3 — Advanced Core JavaScript", title: "Prototypes & Inheritance", range: "416–440", description: "Prototype chain, __proto__, Object.create, prototypal inheritance.", totalQuestions: 25 },
  { id: 20, stage: "Stage 3 — Advanced Core JavaScript", title: "Object-Oriented Programming", range: "441–465", description: "ES6 classes, constructors, super, getters/setters, private fields (#), static methods.", totalQuestions: 25 },
  { id: 21, stage: "Stage 3 — Advanced Core JavaScript", title: "Advanced JavaScript & ES6+", range: "466–495", description: "Optional chaining, nullish coalescing, structuredClone, Symbol, BigInt.", totalQuestions: 30 },

  // ── Stage 4 — DOM & Browser Programming (Intermediate) ──
  { id: 22, stage: "Stage 4 — DOM & Browser Programming", title: "DOM Selection & Traversal", range: "496–515", description: "querySelector, parentElement, children, closest, siblings traversal.", totalQuestions: 20 },
  { id: 23, stage: "Stage 4 — DOM & Browser Programming", title: "DOM Manipulation", range: "516–540", description: "createElement, appendChild, classList, innerHTML vs textContent, dataset.", totalQuestions: 25 },
  { id: 24, stage: "Stage 4 — DOM & Browser Programming", title: "Events & Event Handling", range: "541–565", description: "addEventListener, removeEventListener, event object, keyboard/mouse events.", totalQuestions: 25 },
  { id: 25, stage: "Stage 4 — DOM & Browser Programming", title: "Event Bubbling, Capturing & Delegation", range: "566–580", description: "stopPropagation, stopImmediatePropagation, event delegation patterns.", totalQuestions: 15 },
  { id: 26, stage: "Stage 4 — DOM & Browser Programming", title: "Forms & Validation", range: "581–600", description: "Form events, FormData, custom input validation, regex sanitization.", totalQuestions: 20 },
  { id: 27, stage: "Stage 4 — DOM & Browser Programming", title: "Browser APIs", range: "601–625", description: "Geolocation, IntersectionObserver, ResizeObserver, History API, Clipboard API.", totalQuestions: 25 },
  { id: 28, stage: "Stage 4 — DOM & Browser Programming", title: "Browser Storage & Cookies", range: "626–640", description: "localStorage, sessionStorage, cookie parsing, IndexedDB basics.", totalQuestions: 15 },

  // ── Stage 5 — Asynchronous JavaScript (Advanced) ──
  { id: 29, stage: "Stage 5 — Asynchronous JavaScript", title: "Synchronous vs Asynchronous JavaScript", range: "641–655", description: "Single-threaded model, non-blocking I/O, setTimeout, setInterval, setImmediate.", totalQuestions: 15 },
  { id: 30, stage: "Stage 5 — Asynchronous JavaScript", title: "Callbacks & Callback Hell", range: "656–670", description: "Error-first callback pattern, inversion of control, pyramid of doom.", totalQuestions: 15 },
  { id: 31, stage: "Stage 5 — Asynchronous JavaScript", title: "Event Loop & Execution Order", range: "671–695", description: "Call stack, Macrotask queue, Microtask queue, queueMicrotask, process.nextTick.", totalQuestions: 25 },
  { id: 32, stage: "Stage 5 — Asynchronous JavaScript", title: "Promises", range: "696–720", description: "Promise states, chaining, Promise.all, Promise.race, Promise.allSettled, Promise.any.", totalQuestions: 25 },
  { id: 33, stage: "Stage 5 — Asynchronous JavaScript", title: "Async/Await", range: "721–740", description: "Syntactic sugar over promises, error handling with try/catch, sequential vs parallel.", totalQuestions: 20 },
  { id: 34, stage: "Stage 5 — Asynchronous JavaScript", title: "Fetch API & AJAX", range: "741–765", description: "HTTP GET/POST, headers, query params, response parsing, status codes.", totalQuestions: 25 },
  { id: 35, stage: "Stage 5 — Asynchronous JavaScript", title: "HTTP Requests & REST APIs", range: "766–785", description: "REST conventions, pagination, rate limiting handling, authentication headers.", totalQuestions: 20 },
  { id: 36, stage: "Stage 5 — Asynchronous JavaScript", title: "Advanced Asynchronous Programming", range: "786–800", description: "AbortController, race condition cancellation, retry with exponential backoff.", totalQuestions: 15 },

  // ── Stage 6 — JavaScript Libraries & Ecosystem (Advanced) ──
  { id: 37, stage: "Stage 6 — JavaScript Libraries & Ecosystem", title: "jQuery Fundamentals", range: "801–815", description: "Selectors, chaining, DOM queries, element wraps.", totalQuestions: 15 },
  { id: 38, stage: "Stage 6 — JavaScript Libraries & Ecosystem", title: "jQuery DOM & Events", range: "816–835", description: "on, trigger, css, animate, slideToggle, fadeOut.", totalQuestions: 20 },
  { id: 39, stage: "Stage 6 — JavaScript Libraries & Ecosystem", title: "jQuery AJAX & Effects", range: "836–850", description: "$.ajax, $.get, $.post, load, serialize, promises in jQuery.", totalQuestions: 15 },
  { id: 40, stage: "Stage 6 — JavaScript Libraries & Ecosystem", title: "JavaScript Modules", range: "851–865", description: "CommonJS (require/exports) vs ES Modules (import/export), dynamic imports.", totalQuestions: 15 },
  { id: 41, stage: "Stage 6 — JavaScript Libraries & Ecosystem", title: "npm & JavaScript Tooling", range: "866–880", description: "package.json, semver, lockfiles, npx, bundler concepts.", totalQuestions: 15 },
  { id: 42, stage: "Stage 6 — JavaScript Libraries & Ecosystem", title: "Node.js Fundamentals", range: "881–905", description: "Global objects, process, buffer, stream piping, event emitters.", totalQuestions: 25 },
  { id: 43, stage: "Stage 6 — JavaScript Libraries & Ecosystem", title: "File System & Node.js Modules", range: "906–920", description: "fs.readFile, fs.writeFile, path manipulation, streams, line-by-line parsing.", totalQuestions: 15 },
  { id: 44, stage: "Stage 6 — JavaScript Libraries & Ecosystem", title: "Express.js & Backend JavaScript", range: "921–940", description: "Routing, middleware functions, request validation, error handlers.", totalQuestions: 20 },

  // ── Stage 7 — Advanced Problem Solving (Expert) ──
  { id: 45, stage: "Stage 7 — Advanced Problem Solving", title: "Error Handling & Debugging", range: "941–960", description: "Custom Error classes, try-catch-finally, rethrowing, stack trace analysis.", totalQuestions: 20 },
  { id: 46, stage: "Stage 7 — Advanced Problem Solving", title: "Iterators & Generators", range: "961–975", description: "Symbol.iterator, generator functions (function*), yield, async generators.", totalQuestions: 15 },
  { id: 47, stage: "Stage 7 — Advanced Problem Solving", title: "Map, Set, WeakMap & WeakSet", range: "976–995", description: "Key equality, garbage collection, caching with WeakMap, deduplication with Set.", totalQuestions: 20 },
  { id: 48, stage: "Stage 7 — Advanced Problem Solving", title: "Proxy, Reflect & Symbols", range: "996–1010", description: "Metaprogramming, traps (get, set, apply), Reflect API, well-known symbols.", totalQuestions: 15 },
  { id: 49, stage: "Stage 7 — Advanced Problem Solving", title: "Performance & Optimization", range: "1011–1025", description: "Memory leaks, V8 hidden classes, debouncing, throttling, requestAnimationFrame.", totalQuestions: 15 },
  { id: 50, stage: "Stage 7 — Advanced Problem Solving", title: "JavaScript Security Challenges", range: "1026–1040", description: "Prototype pollution prevention, XSS sanitization, safe JSON parsing, CSRF tokens.", totalQuestions: 15 },
  { id: 51, stage: "Stage 7 — Advanced Problem Solving", title: "Testing & Test Cases", range: "1041–1055", description: "Unit test assertions, mocks, spies, property-based testing principles.", totalQuestions: 15 },
  { id: 52, stage: "Stage 7 — Advanced Problem Solving", title: "Mixed JavaScript Challenges", range: "1056–1085", description: "Comprehensive full-stack coding challenges, architectural refactors, and complex algorithms.", totalQuestions: 30 },
];

import { STAGE_1_QUESTIONS } from "./javascript/stage1";
import { STAGE_2_QUESTIONS } from "./javascript/stage2";
import { STAGE_3_QUESTIONS } from "./javascript/stage3";
import { STAGE_4_QUESTIONS } from "./javascript/stage4";
import { STAGE_5_QUESTIONS } from "./javascript/stage5";
import { STAGE_6_QUESTIONS } from "./javascript/stage6";
import { STAGE_7_QUESTIONS } from "./javascript/stage7";

export const ALL_JAVASCRIPT_QUESTIONS: ZeroToHeroJavaScriptQuestion[] = [
  ...STAGE_1_QUESTIONS,
  ...STAGE_2_QUESTIONS,
  ...STAGE_3_QUESTIONS,
  ...STAGE_4_QUESTIONS,
  ...STAGE_5_QUESTIONS,
  ...STAGE_6_QUESTIONS,
  ...STAGE_7_QUESTIONS,
];
