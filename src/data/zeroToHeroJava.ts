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

export interface ZeroToHeroCategory {
  id: number;
  stage?: string;
  title: string;
  range: string;
  description: string;
}

import { JAVA_STAGE_1_QUESTIONS } from "./java/stage1";
import { JAVA_STAGE_2_QUESTIONS } from "./java/stage2";
import { JAVA_STAGE_3_QUESTIONS } from "./java/stage3";
import { JAVA_STAGE_4_QUESTIONS } from "./java/stage4";
import { JAVA_STAGE_5_QUESTIONS } from "./java/stage5";
import { JAVA_STAGE_6A_QUESTIONS } from "./java/stage6a";
import { JAVA_STAGE_6B_QUESTIONS } from "./java/stage6b";

export const JAVA_STAGES = [
  "Stage 1 — Java Fundamentals & Control Flow",
  "Stage 2 — Methods, Arrays & Text Processing",
  "Stage 3 — Object-Oriented Programming & Exceptions",
  "Stage 4 — Collections, Generics & Functional Java",
  "Stage 5 — Date/Time, I/O & Concurrency",
  "Stage 6 — Data Structures, Algorithms & System Design",
] as const;

export const ZERO_TO_HERO_CATEGORIES: ZeroToHeroCategory[] = [
  // Stage 1 — Java Fundamentals & Control Flow
  { id: 1, stage: JAVA_STAGES[0], title: "Java Fundamentals & I/O", range: "1–20", description: "Console I/O, formatting, arithmetic, swapping, and foundational math." },
  { id: 2, stage: JAVA_STAGES[0], title: "Variables, Data Types & Casting", range: "21–36", description: "Primitives, overflow, widening/narrowing casts, wrappers, BigInteger, BigDecimal." },
  { id: 3, stage: JAVA_STAGES[0], title: "Operators & Bitwise Logic", range: "37–54", description: "Ternary, short-circuiting, shifts, bitmasks, and XOR tricks." },
  { id: 4, stage: JAVA_STAGES[0], title: "Conditionals & Switch Expressions", range: "55–72", description: "Branching, progressive slabs, validation, and modern switch expressions." },
  { id: 5, stage: JAVA_STAGES[0], title: "Loops & Number Theory", range: "73–96", description: "Iterations, primes, Sieve of Eratosthenes, GCD/LCM, base conversions, modular power." },
  { id: 6, stage: JAVA_STAGES[0], title: "Pattern Programming", range: "97–114", description: "Pyramids, diamonds, hollow shapes, Pascal's triangle, spirals, and grids." },

  // Stage 2 — Methods, Arrays & Text Processing
  { id: 7, stage: JAVA_STAGES[1], title: "Methods, Overloading & Math", range: "115–130", description: "Modular decomposition, method overloading, varargs, pass-by-value, and Math API." },
  { id: 8, stage: JAVA_STAGES[1], title: "1D Arrays, Searching & Sorting", range: "131–155", description: "Rotations, binary search variants, Merge/Quick Sort, Kadane's, and intervals." },
  { id: 9, stage: JAVA_STAGES[1], title: "2D Arrays & Matrix Algorithms", range: "156–173", description: "Transposes, 90° rotations, spirals, sorted matrix search, and 2D prefix sums." },
  { id: 10, stage: JAVA_STAGES[1], title: "Strings & Character Processing", range: "174–195", description: "Palindromes, anagrams, compression, Roman conversion, KMP, and substrings." },
  { id: 11, stage: JAVA_STAGES[1], title: "StringBuilder, StringBuffer & Regex", range: "196–211", description: "Mutable buffers, string pool interning, Pattern/Matcher, CSV & bracket decoding." },

  // Stage 3 — Object-Oriented Programming & Exceptions
  { id: 12, stage: JAVA_STAGES[2], title: "Classes, Objects & Constructors", range: "212–229", description: "Constructors, this() chaining, static/final, builders, immutability, singletons." },
  { id: 13, stage: JAVA_STAGES[2], title: "Encapsulation, Inheritance & Polymorphism", range: "230–247", description: "super(), overriding, equals/hashCode, instanceof, deep copy, template & strategy." },
  { id: 14, stage: JAVA_STAGES[2], title: "Abstraction, Interfaces & Inner Classes", range: "248–263", description: "Abstract classes, default/static interface methods, nested/inner classes, Iterable." },
  { id: 15, stage: JAVA_STAGES[2], title: "Enums, Records & Modern OOP", range: "264–277", description: "Enums with behavior, EnumSet/EnumMap, Java records, compact constructors." },
  { id: 16, stage: JAVA_STAGES[2], title: "Exception Handling & Validation", range: "278–293", description: "Checked/unchecked custom exceptions, multi-catch, chaining, suppressed exceptions." },

  // Stage 4 — Collections, Generics & Functional Java
  { id: 17, stage: JAVA_STAGES[3], title: "Generics & Bounded Types", range: "294–307", description: "Generic classes/methods, Comparable bounds, PECS wildcards, type tokens." },
  { id: 18, stage: JAVA_STAGES[3], title: "Lists, Sets & Iterators", range: "308–327", description: "ArrayList, LinkedList, HashSet, LinkedHashSet, TreeSet, Iterator & ListIterator." },
  { id: 19, stage: JAVA_STAGES[3], title: "Maps, Queues & Comparators", range: "328–349", description: "HashMap, TreeMap, LinkedHashMap, PriorityQueue, ArrayDeque, Comparator chains." },
  { id: 20, stage: JAVA_STAGES[3], title: "Lambdas, Functional Interfaces & Optional", range: "350–365", description: "Predicate, Function, Supplier, Consumer, method references, Optional pipelines." },
  { id: 21, stage: JAVA_STAGES[3], title: "Streams API & Collectors", range: "366–387", description: "filter, map, flatMap, reduce, groupingBy, partitioningBy, teeing, IntStream." },

  // Stage 5 — Date/Time, I/O & Concurrency
  { id: 22, stage: JAVA_STAGES[4], title: "Date & Time API (java.time)", range: "388–401", description: "LocalDate, LocalTime, ZonedDateTime, Period, Duration, DateTimeFormatter." },
  { id: 23, stage: JAVA_STAGES[4], title: "I/O Streams, Buffers & Parsing", range: "402–415", description: "BufferedReader, ByteArray/Data streams, Serializable, NIO Path, Base64, ByteBuffer." },
  { id: 24, stage: JAVA_STAGES[4], title: "Multithreading & Synchronization", range: "416–431", description: "Thread/Runnable, synchronized, wait/notifyAll, volatile, locks, atomics, CAS." },
  { id: 25, stage: JAVA_STAGES[4], title: "ExecutorService & CompletableFuture", range: "432–445", description: "Thread pools, Callable/Future, CompletableFuture chaining, latches, barriers, Semaphore." },

  // Stage 6 — Data Structures, Algorithms & System Design
  { id: 26, stage: JAVA_STAGES[5], title: "Recursion & Backtracking", range: "446–463", description: "Subsets, permutations, combinations, N-Queens, Sudoku, maze & word search." },
  { id: 27, stage: JAVA_STAGES[5], title: "Two Pointers & Sliding Window", range: "464–481", description: "Container water, rain trapping, 3Sum, variable & fixed sliding windows." },
  { id: 28, stage: JAVA_STAGES[5], title: "Linked Lists", range: "482–499", description: "Reversals, Floyd cycle detection, k-group reversal, merge sort, doubly linked lists." },
  { id: 29, stage: JAVA_STAGES[5], title: "Stacks & Queues", range: "500–517", description: "Monotonic stacks/deques, histogram, postfix/infix, ring buffers, expression calc." },
  { id: 30, stage: JAVA_STAGES[5], title: "Trees, BST & Heaps", range: "518–539", description: "Traversals, LCA, BST delete, tree serialization, custom heaps & Heap Sort." },
  { id: 31, stage: JAVA_STAGES[5], title: "Tries & Graph Algorithms", range: "540–561", description: "Tries, BFS/DFS, topological sort, Dijkstra, Bellman-Ford, MST, Tarjan & SCC." },
  { id: 32, stage: JAVA_STAGES[5], title: "Greedy & Dynamic Programming", range: "562–583", description: "Intervals, knapsack, LIS, LCS, edit distance, interval DP, state-machine DP." },
  { id: 33, stage: JAVA_STAGES[5], title: "Low-Level System Design in Java", range: "584–599", description: "LRU/LFU Cache, rate limiters, TTL KV store, consistent hashing, order book." },
];

export const ALL_JAVA_QUESTIONS: ZeroToHeroQuestion[] = [
  ...JAVA_STAGE_1_QUESTIONS,
  ...JAVA_STAGE_2_QUESTIONS,
  ...JAVA_STAGE_3_QUESTIONS,
  ...JAVA_STAGE_4_QUESTIONS,
  ...JAVA_STAGE_5_QUESTIONS,
  ...JAVA_STAGE_6A_QUESTIONS,
  ...JAVA_STAGE_6B_QUESTIONS,
];
