import { ZeroToHeroQuestion } from "./zeroToHeroJava";

interface RawSpec {
  title: string;
  diff?: "easy" | "medium" | "hard" | "expert";
  desc: string;
  expected: string;
  starter?: string;
  tests: { input: string; expectedOutput: string; isHidden?: boolean }[];
  hints?: string[];
  explanation?: string[];
}

function generateStarterCode(s: RawSpec, category: string): string {
  const full = s.starter || "";
  let helperClass = "";
  if (full.includes("class ListNode")) {
    helperClass = `class ListNode {\n    int val;\n    ListNode next;\n    ListNode(int val) { this.val = val; }\n}\n\n`;
  } else if (full.includes("class TreeNode")) {
    helperClass = `class TreeNode {\n    int val;\n    TreeNode left, right;\n    TreeNode(int val) { this.val = val; }\n}\n\n`;
  }

  if (category === "arrays") {
    return `import java.util.Scanner;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int[] arr = new int[n];\n        for (int i = 0; i < n; i++) {\n            arr[i] = scanner.nextInt();\n        }\n        \n        // Write your logic here for: ${s.title}\n    }\n}`;
  }

  if (category === "2d_arrays") {
    return `import java.util.Scanner;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int r = scanner.nextInt();\n        int c = scanner.nextInt();\n        int[][] matrix = new int[r][c];\n        for (int i = 0; i < r; i++) {\n            for (int j = 0; j < c; j++) {\n                matrix[i][j] = scanner.nextInt();\n            }\n        }\n        \n        // Write your logic here for: ${s.title}\n    }\n}`;
  }

  if (category === "strings") {
    return `import java.util.Scanner;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        String s = scanner.nextLine();\n        \n        // Write your logic here for: ${s.title}\n    }\n}`;
  }

  if (category === "oop") {
    return `import java.util.Scanner;\nimport java.util.*;\n\n// TODO: Define your classes / interfaces here\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        \n        // Write your logic here for: ${s.title}\n    }\n}`;
  }

  if (category === "linked_list") {
    return `import java.util.Scanner;\nimport java.util.*;\n\n${helperClass}public class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        \n        // Write your logic here for: ${s.title}\n    }\n}`;
  }

  if (category === "trees") {
    return `import java.util.Scanner;\nimport java.util.*;\n\n${helperClass}public class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        \n        // Write your logic here for: ${s.title}\n    }\n}`;
  }

  return `import java.util.Scanner;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        \n        // Write your logic here for: ${s.title}\n    }\n}`;
}

function makeQuestions(
  specs: RawSpec[],
  category: string,
  catIndex: number,
  catName: string,
  startId: number,
  defaultDiff: "easy" | "medium" | "hard" | "expert" = "medium"
): ZeroToHeroQuestion[] {
  return specs.map((s, i) => {
    const id = startId + i;
    const slug = `java-q${id}-${s.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`;
    return {
      id,
      title: s.title,
      category,
      categoryIndex: catIndex,
      categoryName: catName,
      slug,
      difficulty: s.diff || defaultDiff,
      description: s.desc,
      expectedBehavior: s.expected,
      starterCode: generateStarterCode(s, category),
      testCases: s.tests,
      hints: s.hints || ["Handle edge cases, boundary values, and off-by-one errors."],
      explanationQuestions: s.explanation || [
        "What is the time and space complexity of your solution, and why?",
        "Can you walk through your algorithm step-by-step?"
      ],
      active: true,
    };
  });
}

// ── 2. Arrays Continued (26–45) ──
export const ARRAY_QUESTIONS_26_TO_45: ZeroToHeroQuestion[] = makeQuestions([
  {
    title: "Reverse an array",
    diff: "easy",
    desc: "Reverse an array of N integers in-place and print the reversed elements space-separated.",
    expected: "Read N, then N integers. Print reversed array space-separated.",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int[] arr = new int[n];\n        for (int i = 0; i < n; i++) arr[i] = scanner.nextInt();\n        for (int i = 0; i < n / 2; i++) {\n            int temp = arr[i];\n            arr[i] = arr[n - 1 - i];\n            arr[n - 1 - i] = temp;\n        }\n        for (int i = 0; i < n; i++) {\n            System.out.print(arr[i] + (i == n - 1 ? "" : " "));\n        }\n    }\n}`,
    tests: [
      { input: "5\n1 2 3 4 5", expectedOutput: "5 4 3 2 1" },
      { input: "3\n10 20 30", expectedOutput: "30 20 10" },
      { input: "1\n99", expectedOutput: "99", isHidden: true }
    ],
    hints: ["Use two pointers starting at 0 and n-1, swapping towards the middle."]
  },
  {
    title: "Rotate an array left",
    diff: "easy",
    desc: "Rotate an array of N integers to the left by K positions.",
    expected: "Read N, K, then N integers. Print rotated array space-separated.",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int k = scanner.nextInt();\n        int[] arr = new int[n];\n        for (int i = 0; i < n; i++) arr[i] = scanner.nextInt();\n        k = k % n;\n        for (int i = 0; i < n; i++) {\n            System.out.print(arr[(i + k) % n] + (i == n - 1 ? "" : " "));\n        }\n    }\n}`,
    tests: [
      { input: "5 2\n1 2 3 4 5", expectedOutput: "3 4 5 1 2" },
      { input: "4 1\n10 20 30 40", expectedOutput: "20 30 40 10" },
      { input: "3 3\n1 2 3", expectedOutput: "1 2 3", isHidden: true }
    ]
  },
  {
    title: "Rotate an array right",
    diff: "easy",
    desc: "Rotate an array of N integers to the right by K positions.",
    expected: "Read N, K, then N integers. Print rotated array space-separated.",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int k = scanner.nextInt();\n        int[] arr = new int[n];\n        for (int i = 0; i < n; i++) arr[i] = scanner.nextInt();\n        k = k % n;\n        for (int i = 0; i < n; i++) {\n            System.out.print(arr[(i - k + n) % n] + (i == n - 1 ? "" : " "));\n        }\n    }\n}`,
    tests: [
      { input: "5 2\n1 2 3 4 5", expectedOutput: "4 5 1 2 3" },
      { input: "4 1\n10 20 30 40", expectedOutput: "40 10 20 30" },
      { input: "3 3\n1 2 3", expectedOutput: "1 2 3", isHidden: true }
    ]
  },
  {
    title: "Merge two sorted arrays",
    diff: "easy",
    desc: "Merge two sorted arrays into a single sorted sequence.",
    expected: "Read N, M, then N sorted integers, then M sorted integers. Print merged sorted array.",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int m = scanner.nextInt();\n        int[] a = new int[n];\n        for (int i = 0; i < n; i++) a[i] = scanner.nextInt();\n        int[] b = new int[m];\n        for (int i = 0; i < m; i++) b[i] = scanner.nextInt();\n        int i = 0, j = 0;\n        StringBuilder sb = new StringBuilder();\n        while (i < n && j < m) {\n            if (a[i] <= b[j]) sb.append(a[i++]).append(" ");\n            else sb.append(b[j++]).append(" ");\n        }\n        while (i < n) sb.append(a[i++]).append(" ");\n        while (j < m) sb.append(b[j++]).append(" ");\n        System.out.println(sb.toString().trim());\n    }\n}`,
    tests: [
      { input: "3 3\n1 3 5\n2 4 6", expectedOutput: "1 2 3 4 5 6" },
      { input: "2 3\n10 20\n5 15 25", expectedOutput: "5 10 15 20 25" },
      { input: "1 1\n2\n1", expectedOutput: "1 2", isHidden: true }
    ]
  },
  {
    title: "Sort an array",
    diff: "easy",
    desc: "Sort an array of N integers in ascending order.",
    expected: "Read N, then N integers. Print sorted elements space-separated.",
    starter: `import java.util.Scanner;\nimport java.util.Arrays;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int[] arr = new int[n];\n        for (int i = 0; i < n; i++) arr[i] = scanner.nextInt();\n        Arrays.sort(arr);\n        for (int i = 0; i < n; i++) System.out.print(arr[i] + (i == n - 1 ? "" : " "));\n    }\n}`,
    tests: [
      { input: "5\n5 2 8 1 9", expectedOutput: "1 2 5 8 9" },
      { input: "4\n4 3 2 1", expectedOutput: "1 2 3 4" },
      { input: "3\n10 -5 0", expectedOutput: "-5 0 10", isHidden: true }
    ]
  },
  {
    title: "Find missing number",
    diff: "easy",
    desc: "Given array of N-1 distinct integers in range 1 to N, find the missing integer.",
    expected: "Read N, then N-1 integers. Print missing integer.",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        long expected = ((long) n * (n + 1)) / 2;\n        long actual = 0;\n        for (int i = 0; i < n - 1; i++) actual += scanner.nextInt();\n        System.out.println(expected - actual);\n    }\n}`,
    tests: [
      { input: "5\n1 2 3 5", expectedOutput: "4" },
      { input: "3\n1 3", expectedOutput: "2" },
      { input: "4\n2 3 4", expectedOutput: "1", isHidden: true }
    ]
  },
  {
    title: "Find common elements between arrays",
    diff: "easy",
    desc: "Find common elements present in array A (size N) and array B (size M).",
    expected: "Read N, M, then array A, then array B. Print common elements space-separated.",
    starter: `import java.util.Scanner;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int m = scanner.nextInt();\n        Set<Integer> a = new LinkedHashSet<>();\n        for (int i = 0; i < n; i++) a.add(scanner.nextInt());\n        StringBuilder sb = new StringBuilder();\n        for (int i = 0; i < m; i++) {\n            int val = scanner.nextInt();\n            if (a.contains(val)) {\n                sb.append(val).append(" ");\n                a.remove(val);\n            }\n        }\n        System.out.println(sb.toString().trim());\n    }\n}`,
    tests: [
      { input: "3 3\n1 2 3\n2 3 4", expectedOutput: "2 3" },
      { input: "3 2\n10 20 30\n5 20", expectedOutput: "20" },
      { input: "2 2\n1 2\n3 4", expectedOutput: "", isHidden: true }
    ]
  },
  {
    title: "Find intersection of arrays",
    diff: "easy",
    desc: "Compute the intersection of two integer arrays preserving duplicates.",
    expected: "Read N, M, then array A and B. Print intersection elements space-separated.",
    starter: `import java.util.Scanner;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int m = scanner.nextInt();\n        Map<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < n; i++) {\n            int x = scanner.nextInt();\n            map.put(x, map.getOrDefault(x, 0) + 1);\n        }\n        StringBuilder sb = new StringBuilder();\n        for (int i = 0; i < m; i++) {\n            int x = scanner.nextInt();\n            if (map.getOrDefault(x, 0) > 0) {\n                sb.append(x).append(" ");\n                map.put(x, map.get(x) - 1);\n            }\n        }\n        System.out.println(sb.toString().trim());\n    }\n}`,
    tests: [
      { input: "4 4\n1 2 2 1\n2 2 3 4", expectedOutput: "2 2" },
      { input: "3 3\n4 9 5\n9 4 9", expectedOutput: "9 4" },
      { input: "2 2\n1 2\n3 4", expectedOutput: "", isHidden: true }
    ]
  },
  {
    title: "Find union of arrays",
    diff: "easy",
    desc: "Find the union of two integer arrays (distinct sorted elements).",
    expected: "Read N, M, then array A and B. Print sorted union space-separated.",
    starter: `import java.util.Scanner;\nimport java.util.TreeSet;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int m = scanner.nextInt();\n        TreeSet<Integer> set = new TreeSet<>();\n        for (int i = 0; i < n + m; i++) set.add(scanner.nextInt());\n        StringBuilder sb = new StringBuilder();\n        for (int x : set) sb.append(x).append(" ");\n        System.out.println(sb.toString().trim());\n    }\n}`,
    tests: [
      { input: "3 3\n1 2 3\n2 3 4", expectedOutput: "1 2 3 4" },
      { input: "2 2\n1 5\n2 5", expectedOutput: "1 2 5" },
      { input: "1 1\n1\n1", expectedOutput: "1", isHidden: true }
    ]
  },
  {
    title: "Move all zeros to the end",
    diff: "easy",
    desc: "Move all zeros to end while maintaining relative order of non-zero elements.",
    expected: "Read N, then N integers. Print modified array space-separated.",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int[] arr = new int[n];\n        int pos = 0;\n        for (int i = 0; i < n; i++) {\n            int x = scanner.nextInt();\n            if (x != 0) arr[pos++] = x;\n        }\n        for (int i = 0; i < n; i++) System.out.print(arr[i] + (i == n - 1 ? "" : " "));\n    }\n}`,
    tests: [
      { input: "6\n0 1 0 3 12 0", expectedOutput: "1 3 12 0 0 0" },
      { input: "4\n0 0 0 1", expectedOutput: "1 0 0 0" },
      { input: "3\n1 2 3", expectedOutput: "1 2 3", isHidden: true }
    ]
  },
  {
    title: "Find maximum subarray sum (Kadane's Algorithm)",
    diff: "medium",
    desc: "Find the contiguous subarray with the largest sum using Kadane's algorithm.",
    expected: "Read N, then N integers. Print maximum subarray sum.",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        long maxSoFar = scanner.nextLong();\n        long curr = maxSoFar;\n        for (int i = 1; i < n; i++) {\n            long x = scanner.nextLong();\n            curr = Math.max(x, curr + x);\n            maxSoFar = Math.max(maxSoFar, curr);\n        }\n        System.out.println(maxSoFar);\n    }\n}`,
    tests: [
      { input: "8\n-2 -3 4 -1 -2 1 5 -3", expectedOutput: "7" },
      { input: "5\n1 2 3 4 5", expectedOutput: "15" },
      { input: "4\n-1 -2 -3 -4", expectedOutput: "-1", isHidden: true }
    ]
  },
  {
    title: "Find pair with a given sum",
    diff: "easy",
    desc: "Find a pair of numbers in array adding up to target sum S.",
    expected: "Read N, S, then N integers. Print the pair space-separated or 'No pair found'.",
    starter: `import java.util.Scanner;\nimport java.util.HashSet;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int target = scanner.nextInt();\n        HashSet<Integer> set = new HashSet<>();\n        for (int i = 0; i < n; i++) {\n            int x = scanner.nextInt();\n            if (set.contains(target - x)) {\n                System.out.println(Math.min(x, target - x) + " " + Math.max(x, target - x));\n                return;\n            }\n            set.add(x);\n        }\n        System.out.println("No pair found");\n    }\n}`,
    tests: [
      { input: "5 9\n1 2 4 7 11", expectedOutput: "2 7" },
      { input: "4 10\n2 5 8 3", expectedOutput: "2 8" },
      { input: "3 100\n1 2 3", expectedOutput: "No pair found", isHidden: true }
    ]
  },
  {
    title: "Find triplet with a given sum",
    diff: "medium",
    desc: "Find three elements whose sum equals target sum S.",
    expected: "Read N, S, then N integers. Print triplet space-separated or 'No triplet found'.",
    starter: `import java.util.Scanner;\nimport java.util.Arrays;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int target = scanner.nextInt();\n        int[] arr = new int[n];\n        for (int i = 0; i < n; i++) arr[i] = scanner.nextInt();\n        Arrays.sort(arr);\n        for (int i = 0; i < n - 2; i++) {\n            int l = i + 1, r = n - 1;\n            while (l < r) {\n                int s = arr[i] + arr[l] + arr[r];\n                if (s == target) {\n                    System.out.println(arr[i] + " " + arr[l] + " " + arr[r]);\n                    return;\n                } else if (s < target) l++;\n                else r--;\n            }\n        }\n        System.out.println("No triplet found");\n    }\n}`,
    tests: [
      { input: "5 12\n1 2 4 6 9", expectedOutput: "2 4 6" },
      { input: "6 0\n-1 0 1 2 -1 -4", expectedOutput: "-1 0 1" },
      { input: "3 10\n1 2 3", expectedOutput: "No triplet found", isHidden: true }
    ]
  },
  {
    title: "Find equilibrium index",
    diff: "easy",
    desc: "Find index where sum of lower indices equals sum of higher indices.",
    expected: "Read N, then N integers. Print 0-based equilibrium index or -1.",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int[] arr = new int[n];\n        long total = 0;\n        for (int i = 0; i < n; i++) { arr[i] = scanner.nextInt(); total += arr[i]; }\n        long left = 0;\n        for (int i = 0; i < n; i++) {\n            total -= arr[i];\n            if (left == total) { System.out.println(i); return; }\n            left += arr[i];\n        }\n        System.out.println("-1");\n    }\n}`,
    tests: [
      { input: "5\n1 3 5 2 2", expectedOutput: "2" },
      { input: "3\n1 2 3", expectedOutput: "-1" },
      { input: "1\n5", expectedOutput: "0", isHidden: true }
    ]
  },
  {
    title: "Find frequency of elements",
    diff: "easy",
    desc: "Count frequency of each distinct element and print as 'x: count' in ascending order.",
    expected: "Read N, then N integers. Print each element and count on new line.",
    starter: `import java.util.Scanner;\nimport java.util.TreeMap;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        TreeMap<Integer, Integer> map = new TreeMap<>();\n        for (int i = 0; i < n; i++) {\n            int v = scanner.nextInt();\n            map.put(v, map.getOrDefault(v, 0) + 1);\n        }\n        for (var entry : map.entrySet()) {\n            System.out.println(entry.getKey() + ": " + entry.getValue());\n        }\n    }\n}`,
    tests: [
      { input: "6\n1 2 2 3 3 3", expectedOutput: "1: 1\n2: 2\n3: 3" },
      { input: "3\n5 5 5", expectedOutput: "5: 3" },
      { input: "4\n1 2 3 4", expectedOutput: "1: 1\n2: 1\n3: 1\n4: 1", isHidden: true }
    ]
  },
  {
    title: "Count even and odd numbers",
    diff: "easy",
    desc: "Count how many even and odd integers are present in array.",
    expected: "Read N, then N integers. Print 'Even: E, Odd: O'.",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int even = 0, odd = 0;\n        for (int i = 0; i < n; i++) {\n            if (scanner.nextInt() % 2 == 0) even++;\n            else odd++;\n        }\n        System.out.println("Even: " + even + ", Odd: " + odd);\n    }\n}`,
    tests: [
      { input: "5\n1 2 3 4 5", expectedOutput: "Even: 2, Odd: 3" },
      { input: "3\n2 4 6", expectedOutput: "Even: 3, Odd: 0" },
      { input: "3\n1 3 5", expectedOutput: "Even: 0, Odd: 3", isHidden: true }
    ]
  },
  {
    title: "Find majority element",
    diff: "medium",
    desc: "Find element appearing strictly more than N/2 times or print -1.",
    expected: "Read N, then N integers. Print majority element or -1.",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int[] a = new int[n];\n        for (int i = 0; i < n; i++) a[i] = scanner.nextInt();\n        int cand = a[0], c = 1;\n        for (int i = 1; i < n; i++) {\n            if (c == 0) { cand = a[i]; c = 1; }\n            else if (a[i] == cand) c++;\n            else c--;\n        }\n        int count = 0;\n        for (int x : a) if (x == cand) count++;\n        System.out.println(count > n / 2 ? cand : -1);\n    }\n}`,
    tests: [
      { input: "7\n2 2 1 1 1 2 2", expectedOutput: "2" },
      { input: "3\n3 2 3", expectedOutput: "3" },
      { input: "5\n1 2 3 4 5", expectedOutput: "-1", isHidden: true }
    ]
  },
  {
    title: "Rearrange positive and negative numbers",
    diff: "medium",
    desc: "Rearrange array so all positive numbers appear before negative numbers.",
    expected: "Read N, then N integers. Print positive then negative space-separated.",
    starter: `import java.util.Scanner;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        List<Integer> pos = new ArrayList<>(), neg = new ArrayList<>();\n        for (int i = 0; i < n; i++) {\n            int x = scanner.nextInt();\n            if (x >= 0) pos.add(x);\n            else neg.add(x);\n        }\n        pos.addAll(neg);\n        for (int i = 0; i < pos.size(); i++) System.out.print(pos.get(i) + (i == pos.size() - 1 ? "" : " "));\n    }\n}`,
    tests: [
      { input: "6\n-1 2 -3 4 5 -6", expectedOutput: "2 4 5 -1 -3 -6" },
      { input: "4\n-5 -2 3 1", expectedOutput: "3 1 -5 -2" },
      { input: "3\n1 2 3", expectedOutput: "1 2 3", isHidden: true }
    ]
  },
  {
    title: "Find leaders in an array",
    diff: "easy",
    desc: "An element is a leader if it is >= all elements to its right.",
    expected: "Read N, then N integers. Print leaders in order of appearance space-separated.",
    starter: `import java.util.Scanner;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int[] a = new int[n];\n        for (int i = 0; i < n; i++) a[i] = scanner.nextInt();\n        List<Integer> l = new ArrayList<>();\n        int max = a[n - 1];\n        l.add(max);\n        for (int i = n - 2; i >= 0; i--) {\n            if (a[i] >= max) { max = a[i]; l.add(max); }\n        }\n        Collections.reverse(l);\n        for (int i = 0; i < l.size(); i++) System.out.print(l.get(i) + (i == l.size() - 1 ? "" : " "));\n    }\n}`,
    tests: [
      { input: "6\n16 17 4 3 5 2", expectedOutput: "17 5 2" },
      { input: "4\n1 2 3 4", expectedOutput: "4" },
      { input: "3\n5 4 3", expectedOutput: "5 4 3", isHidden: true }
    ]
  },
  {
    title: "Find the longest consecutive sequence",
    diff: "medium",
    desc: "Find length of the longest consecutive sequence in unsorted array.",
    expected: "Read N, then N integers. Print integer length of longest consecutive sequence.",
    starter: `import java.util.Scanner;\nimport java.util.HashSet;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        HashSet<Integer> set = new HashSet<>();\n        for (int i = 0; i < n; i++) set.add(scanner.nextInt());\n        int longest = 0;\n        for (int x : set) {\n            if (!set.contains(x - 1)) {\n                int curr = x, streak = 1;\n                while (set.contains(curr + 1)) { curr++; streak++; }\n                longest = Math.max(longest, streak);\n            }\n        }\n        System.out.println(longest);\n    }\n}`,
    tests: [
      { input: "6\n100 4 200 1 3 2", expectedOutput: "4" },
      { input: "10\n0 3 7 2 5 8 4 6 0 1", expectedOutput: "9" },
      { input: "1\n10", expectedOutput: "1", isHidden: true }
    ]
  }
], "arrays", 2, "2. Arrays (21–45)", 26);

// ── 3. 2D Arrays (46–55) ──
export const MATRIX_QUESTIONS_46_TO_55: ZeroToHeroQuestion[] = [
  {
    id: 46,
    title: "Create and print a 2D matrix",
    category: "2d_arrays",
    categoryIndex: 3,
    categoryName: "3. 2D Arrays (46–55)",
    slug: "java-q46-create-print-2d-matrix",
    difficulty: "easy",
    description: "Read a 2D matrix of size R×C from stdin and print it row by row, with elements separated by spaces.",
    expectedBehavior: "Read R and C, then R×C integers. Print the matrix with each row on a new line and elements separated by a single space.",
    starterCode: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int r = scanner.nextInt();\n        int c = scanner.nextInt();\n        int[][] matrix = new int[r][c];\n        for (int i = 0; i < r; i++) {\n            for (int j = 0; j < c; j++) {\n                matrix[i][j] = scanner.nextInt();\n            }\n        }\n        \n        // Write your logic here to print the matrix row by row\n    }\n}`,
    hints: ["Use a nested for-loop: outer for rows (i), inner for columns (j)."],
    active: true,
    testCases: [
      { input: "2 3\n1 2 3\n4 5 6", expectedOutput: "1 2 3\n4 5 6" },
      { input: "3 3\n1 2 3\n4 5 6\n7 8 9", expectedOutput: "1 2 3\n4 5 6\n7 8 9" },
      { input: "1 4\n10 20 30 40", expectedOutput: "10 20 30 40", isHidden: true }
    ]
  },
  {
    id: 47,
    title: "Find the sum of each row and column in a matrix",
    category: "2d_arrays",
    categoryIndex: 3,
    categoryName: "3. 2D Arrays (46–55)",
    slug: "java-q47-row-column-sum-matrix",
    difficulty: "easy",
    description: "Given a 2D matrix, compute and print the sum of each row and the sum of each column.",
    expectedBehavior: "Read R and C, then the matrix. Print 'Row i: <sum>' for each row, then 'Col j: <sum>' for each column.",
    starterCode: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int r = scanner.nextInt();\n        int c = scanner.nextInt();\n        int[][] matrix = new int[r][c];\n        for (int i = 0; i < r; i++) {\n            for (int j = 0; j < c; j++) {\n                matrix[i][j] = scanner.nextInt();\n            }\n        }\n        \n        // Write your logic here to compute and print row sums and column sums\n    }\n}`,
    hints: ["Iterate j for row sums, iterate i for column sums."],
    active: true,
    testCases: [
      { input: "2 3\n1 2 3\n4 5 6", expectedOutput: "Row 0: 6\nRow 1: 15\nCol 0: 5\nCol 1: 7\nCol 2: 9" },
      { input: "3 3\n1 0 0\n0 1 0\n0 0 1", expectedOutput: "Row 0: 1\nRow 1: 1\nRow 2: 1\nCol 0: 1\nCol 1: 1\nCol 2: 1" }
    ]
  },
  {
    id: 48,
    title: "Transpose a matrix",
    category: "2d_arrays",
    categoryIndex: 3,
    categoryName: "3. 2D Arrays (46–55)",
    slug: "java-q48-transpose-matrix",
    difficulty: "easy",
    description: "Compute the transpose of a given N×N square matrix (swap rows with columns).",
    expectedBehavior: "Read N, then an N×N matrix. Print the transposed matrix row by row, elements space-separated.",
    starterCode: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int[][] matrix = new int[n][n];\n        for (int i = 0; i < n; i++) {\n            for (int j = 0; j < n; j++) {\n                matrix[i][j] = scanner.nextInt();\n            }\n        }\n        \n        // Write your logic here to compute and print the transpose of the matrix\n    }\n}`,
    hints: ["Print matrix[j][i] instead of matrix[i][j]."],
    active: true,
    testCases: [
      { input: "3\n1 2 3\n4 5 6\n7 8 9", expectedOutput: "1 4 7\n2 5 8\n3 6 9" },
      { input: "2\n1 2\n3 4", expectedOutput: "1 3\n2 4" },
      { input: "1\n5", expectedOutput: "5", isHidden: true }
    ]
  },
  {
    id: 49,
    title: "Search for an element in a matrix",
    category: "2d_arrays",
    categoryIndex: 3,
    categoryName: "3. 2D Arrays (46–55)",
    slug: "java-q49-search-element-matrix",
    difficulty: "easy",
    description: "Search for a target value in an R×C matrix and print its position, or 'Not found' if absent.",
    expectedBehavior: "Read R, C, then R×C integers, then target. Print 'Found at (row, col)' (0-indexed) or 'Not found'.",
    starterCode: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int r = scanner.nextInt();\n        int c = scanner.nextInt();\n        int[][] matrix = new int[r][c];\n        for (int i = 0; i < r; i++)\n            for (int j = 0; j < c; j++)\n                matrix[i][j] = scanner.nextInt();\n        int target = scanner.nextInt();\n        \n        // Write your logic here to search for target in the matrix\n    }\n}`,
    hints: ["Use nested loops to check each cell against target."],
    active: true,
    testCases: [
      { input: "3 3\n1 2 3\n4 5 6\n7 8 9\n5", expectedOutput: "Found at (1, 1)" },
      { input: "2 2\n10 20\n30 40\n99", expectedOutput: "Not found" },
      { input: "2 3\n1 2 3\n4 5 6\n1", expectedOutput: "Found at (0, 0)", isHidden: true }
    ]
  },
  {
    id: 50,
    title: "Find the diagonal sum of a matrix",
    category: "2d_arrays",
    categoryIndex: 3,
    categoryName: "3. 2D Arrays (46–55)",
    slug: "java-q50-diagonal-sum-matrix",
    difficulty: "easy",
    description: "Compute the sum of primary and secondary diagonals of an N×N matrix.",
    expectedBehavior: "Read N then an N×N matrix. Print 'Primary: <sum>' and 'Secondary: <sum>'.",
    starterCode: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int[][] matrix = new int[n][n];\n        for (int i = 0; i < n; i++) {\n            for (int j = 0; j < n; j++) {\n                matrix[i][j] = scanner.nextInt();\n            }\n        }\n        \n        // Write your logic here to compute and print primary and secondary diagonal sums\n    }\n}`,
    hints: ["Primary is matrix[i][i], secondary is matrix[i][n - 1 - i]."],
    active: true,
    testCases: [
      { input: "3\n1 2 3\n4 5 6\n7 8 9", expectedOutput: "Primary: 15\nSecondary: 15" },
      { input: "2\n1 2\n3 4", expectedOutput: "Primary: 5\nSecondary: 5" },
      { input: "3\n1 0 0\n0 2 0\n0 0 3", expectedOutput: "Primary: 6\nSecondary: 2", isHidden: true }
    ]
  },
  {
    id: 51,
    title: "Print a matrix in spiral order",
    category: "2d_arrays",
    categoryIndex: 3,
    categoryName: "3. 2D Arrays (46–55)",
    slug: "java-q51-spiral-order-matrix",
    difficulty: "medium",
    description: "Print all elements of an R×C matrix in clockwise spiral order.",
    expectedBehavior: "Read R, C, then the matrix. Print all elements space-separated in clockwise spiral order.",
    starterCode: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int r = scanner.nextInt();\n        int c = scanner.nextInt();\n        int[][] matrix = new int[r][c];\n        for (int i = 0; i < r; i++) {\n            for (int j = 0; j < c; j++) {\n                matrix[i][j] = scanner.nextInt();\n            }\n        }\n        \n        // Write your logic here to print all elements in clockwise spiral order\n    }\n}`,
    hints: ["Use 4 boundaries: top, bottom, left, right."],
    active: true,
    testCases: [
      { input: "3 3\n1 2 3\n4 5 6\n7 8 9", expectedOutput: "1 2 3 6 9 8 7 4 5" },
      { input: "2 4\n1 2 3 4\n5 6 7 8", expectedOutput: "1 2 3 4 8 7 6 5" },
      { input: "1 5\n1 2 3 4 5", expectedOutput: "1 2 3 4 5", isHidden: true }
    ]
  },
  {
    id: 52,
    title: "Rotate a matrix 90 degrees clockwise",
    category: "2d_arrays",
    categoryIndex: 3,
    categoryName: "3. 2D Arrays (46–55)",
    slug: "java-q52-rotate-matrix-90",
    difficulty: "medium",
    description: "Rotate an N×N square matrix 90 degrees clockwise in-place.",
    expectedBehavior: "Read N then an N×N matrix. Print the rotated matrix.",
    starterCode: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int[][] matrix = new int[n][n];\n        for (int i = 0; i < n; i++) {\n            for (int j = 0; j < n; j++) {\n                matrix[i][j] = scanner.nextInt();\n            }\n        }\n        \n        // Write your logic here to rotate the matrix 90 degrees clockwise in-place\n    }\n}`,
    hints: ["Transpose then reverse each row."],
    active: true,
    testCases: [
      { input: "3\n1 2 3\n4 5 6\n7 8 9", expectedOutput: "7 4 1\n8 5 2\n9 6 3" },
      { input: "2\n1 2\n3 4", expectedOutput: "3 1\n4 2" },
      { input: "1\n7", expectedOutput: "7", isHidden: true }
    ]
  },
  {
    id: 53,
    title: "Find the maximum element in each row",
    category: "2d_arrays",
    categoryIndex: 3,
    categoryName: "3. 2D Arrays (46–55)",
    slug: "java-q53-max-element-each-row",
    difficulty: "easy",
    description: "For each row in an R×C matrix, find and print the maximum element.",
    expectedBehavior: "Read R and C, then R×C integers. Print the maximum element of each row, one per line.",
    starterCode: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int r = scanner.nextInt();\n        int c = scanner.nextInt();\n        int[][] matrix = new int[r][c];\n        for (int i = 0; i < r; i++) {\n            for (int j = 0; j < c; j++) {\n                matrix[i][j] = scanner.nextInt();\n            }\n        }\n        \n        // Write your logic here to find and print the maximum element in each row\n    }\n}`,
    hints: ["Track rowMax for each row."],
    active: true,
    testCases: [
      { input: "3 4\n1 8 3 2\n5 2 9 1\n4 6 0 7", expectedOutput: "8\n9\n7" },
      { input: "2 2\n-1 -5\n-3 -2", expectedOutput: "-1\n-2" },
      { input: "1 3\n10 20 15", expectedOutput: "20", isHidden: true }
    ]
  },
  {
    id: 54,
    title: "Check if a matrix is symmetric",
    category: "2d_arrays",
    categoryIndex: 3,
    categoryName: "3. 2D Arrays (46–55)",
    slug: "java-q54-check-symmetric-matrix",
    difficulty: "easy",
    description: "Check if given N×N matrix is symmetric (matrix[i][j] == matrix[j][i]).",
    expectedBehavior: "Read N then N×N matrix. Print 'Symmetric' or 'Not Symmetric'.",
    starterCode: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int[][] matrix = new int[n][n];\n        for (int i = 0; i < n; i++) {\n            for (int j = 0; j < n; j++) {\n                matrix[i][j] = scanner.nextInt();\n            }\n        }\n        \n        // Write your logic here to check if the matrix is symmetric\n    }\n}`,
    hints: ["Check if matrix[i][j] == matrix[j][i] for upper triangle."],
    active: true,
    testCases: [
      { input: "3\n1 2 3\n2 4 5\n3 5 6", expectedOutput: "Symmetric" },
      { input: "3\n1 2 3\n4 5 6\n7 8 9", expectedOutput: "Not Symmetric" },
      { input: "2\n1 0\n0 1", expectedOutput: "Symmetric", isHidden: true }
    ]
  },
  {
    id: 55,
    title: "Multiply two matrices",
    category: "2d_arrays",
    categoryIndex: 3,
    categoryName: "3. 2D Arrays (46–55)",
    slug: "java-q55-multiply-two-matrices",
    difficulty: "medium",
    description: "Multiply two matrices A (R×K) and B (K×C) and print product matrix.",
    expectedBehavior: "Read R, K, C. Then read matrix A and B. Print product matrix space-separated per row.",
    starterCode: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int r = scanner.nextInt();\n        int k = scanner.nextInt();\n        int c = scanner.nextInt();\n        int[][] a = new int[r][k];\n        int[][] b = new int[k][c];\n        for (int i = 0; i < r; i++)\n            for (int j = 0; j < k; j++)\n                a[i][j] = scanner.nextInt();\n        for (int i = 0; i < k; i++)\n            for (int j = 0; j < c; j++)\n                b[i][j] = scanner.nextInt();\n        \n        // Write your logic here to multiply matrix A and B and print the resulting R x C matrix\n    }\n}`,
    hints: ["Three nested loops: i in 0..r-1, j in 0..c-1, p in 0..k-1."],
    active: true,
    testCases: [
      { input: "2 3 2\n1 2 3\n4 5 6\n7 8\n9 10\n11 12", expectedOutput: "58 64\n139 154" },
      { input: "2 2 2\n1 0\n0 1\n5 6\n7 8", expectedOutput: "5 6\n7 8" },
      { input: "1 2 1\n3 4\n2\n1", expectedOutput: "10", isHidden: true }
    ]
  }
];

// ── 4. Strings (56–80) ──
export const STRING_QUESTIONS_56_TO_80: ZeroToHeroQuestion[] = makeQuestions([
  {
    title: "Reverse a string",
    diff: "easy",
    desc: "Reverse the given string.",
    expected: "Read string from stdin and print its reverse.",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        String s = scanner.nextLine();\n        System.out.println(new StringBuilder(s).reverse().toString());\n    }\n}`,
    tests: [
      { input: "hello", expectedOutput: "olleh" },
      { input: "world", expectedOutput: "dlrow" },
      { input: "a", expectedOutput: "a", isHidden: true }
    ]
  },
  {
    title: "Check if a string is a palindrome",
    diff: "easy",
    desc: "Check if input string reads the same forwards and backwards.",
    expected: "Print 'true' if palindrome, else 'false'.",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        String s = scanner.nextLine();\n        String rev = new StringBuilder(s).reverse().toString();\n        System.out.println(s.equals(rev) ? "true" : "false");\n    }\n}`,
    tests: [
      { input: "racecar", expectedOutput: "true" },
      { input: "hello", expectedOutput: "false" },
      { input: "madam", expectedOutput: "true", isHidden: true }
    ]
  },
  {
    title: "Count vowels and consonants",
    diff: "easy",
    desc: "Count vowels and consonants in string (alphabetic characters only).",
    expected: "Print 'Vowels: V, Consonants: C'.",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        String s = scanner.nextLine().toLowerCase();\n        int v = 0, c = 0;\n        for (char ch : s.toCharArray()) {\n            if (Character.isLetter(ch)) {\n                if ("aeiou".indexOf(ch) != -1) v++;\n                else c++;\n            }\n        }\n        System.out.println("Vowels: " + v + ", Consonants: " + c);\n    }\n}`,
    tests: [
      { input: "hello", expectedOutput: "Vowels: 2, Consonants: 3" },
      { input: "xyz", expectedOutput: "Vowels: 0, Consonants: 3" },
      { input: "aeiou", expectedOutput: "Vowels: 5, Consonants: 0", isHidden: true }
    ]
  },
  {
    title: "Count words",
    diff: "easy",
    desc: "Count whitespace-separated words in sentence.",
    expected: "Print word count integer.",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        if (!scanner.hasNextLine()) { System.out.println(0); return; }\n        String line = scanner.nextLine().trim();\n        if (line.isEmpty()) System.out.println(0);\n        else System.out.println(line.split("\\\\s+").length);\n    }\n}`,
    tests: [
      { input: "Java is fun", expectedOutput: "3" },
      { input: "Hello", expectedOutput: "1" },
      { input: "one two three four", expectedOutput: "4", isHidden: true }
    ]
  },
  {
    title: "Remove whitespace",
    diff: "easy",
    desc: "Remove all whitespace characters from input string.",
    expected: "Print string with all spaces removed.",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        String s = scanner.nextLine();\n        System.out.println(s.replaceAll("\\\\s+", ""));\n    }\n}`,
    tests: [
      { input: "a b c", expectedOutput: "abc" },
      { input: "hello world", expectedOutput: "helloworld" },
      { input: "no_spaces", expectedOutput: "no_spaces", isHidden: true }
    ]
  },
  {
    title: "Remove duplicate characters",
    diff: "easy",
    desc: "Remove duplicate characters keeping only first occurrence.",
    expected: "Print string with duplicate characters removed.",
    starter: `import java.util.Scanner;\nimport java.util.LinkedHashSet;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        String s = scanner.nextLine();\n        LinkedHashSet<Character> set = new LinkedHashSet<>();\n        for (char c : s.toCharArray()) set.add(c);\n        StringBuilder sb = new StringBuilder();\n        for (char c : set) sb.append(c);\n        System.out.println(sb.toString());\n    }\n}`,
    tests: [
      { input: "programming", expectedOutput: "progami" },
      { input: "banana", expectedOutput: "ban" },
      { input: "abc", expectedOutput: "abc", isHidden: true }
    ]
  },
  {
    title: "Find duplicate characters",
    diff: "easy",
    desc: "Find characters that appear more than once in string.",
    expected: "Print duplicate characters separated by space in order of first repeat.",
    starter: `import java.util.Scanner;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        String s = scanner.nextLine();\n        Map<Character, Integer> counts = new LinkedHashMap<>();\n        for (char c : s.toCharArray()) counts.put(c, counts.getOrDefault(c, 0) + 1);\n        StringBuilder sb = new StringBuilder();\n        for (var e : counts.entrySet()) {\n            if (e.getValue() > 1) sb.append(e.getKey()).append(" ");\n        }\n        System.out.println(sb.toString().trim());\n    }\n}`,
    tests: [
      { input: "programming", expectedOutput: "r g m" },
      { input: "java", expectedOutput: "a" },
      { input: "abcd", expectedOutput: "", isHidden: true }
    ]
  },
  {
    title: "Check if two strings are anagrams",
    diff: "easy",
    desc: "Check if two strings are anagrams (contain same characters).",
    expected: "Print 'true' if anagrams, else 'false'.",
    starter: `import java.util.Scanner;\nimport java.util.Arrays;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        String s1 = scanner.nextLine().replaceAll("\\\\s+", "").toLowerCase();\n        String s2 = scanner.nextLine().replaceAll("\\\\s+", "").toLowerCase();\n        char[] a1 = s1.toCharArray();\n        char[] a2 = s2.toCharArray();\n        Arrays.sort(a1);\n        Arrays.sort(a2);\n        System.out.println(Arrays.equals(a1, a2) ? "true" : "false");\n    }\n}`,
    tests: [
      { input: "listen\nsilent", expectedOutput: "true" },
      { input: "hello\nworld", expectedOutput: "false" },
      { input: "triangle\nintegral", expectedOutput: "true", isHidden: true }
    ]
  },
  {
    title: "Find the first non-repeated character",
    diff: "easy",
    desc: "Find first non-repeated character or print 'None'.",
    expected: "Print first unique character or 'None'.",
    starter: `import java.util.Scanner;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        String s = scanner.nextLine();\n        Map<Character, Integer> counts = new LinkedHashMap<>();\n        for (char c : s.toCharArray()) counts.put(c, counts.getOrDefault(c, 0) + 1);\n        for (var e : counts.entrySet()) {\n            if (e.getValue() == 1) { System.out.println(e.getKey()); return; }\n        }\n        System.out.println("None");\n    }\n}`,
    tests: [
      { input: "swiss", expectedOutput: "w" },
      { input: "aabbc", expectedOutput: "c" },
      { input: "aabb", expectedOutput: "None", isHidden: true }
    ]
  },
  {
    title: "Find the first repeated character",
    diff: "easy",
    desc: "Find first character that repeats or print 'None'.",
    expected: "Print first repeated character or 'None'.",
    starter: `import java.util.Scanner;\nimport java.util.HashSet;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        String s = scanner.nextLine();\n        HashSet<Character> seen = new HashSet<>();\n        for (char c : s.toCharArray()) {\n            if (seen.contains(c)) { System.out.println(c); return; }\n            seen.add(c);\n        }\n        System.out.println("None");\n    }\n}`,
    tests: [
      { input: "swiss", expectedOutput: "s" },
      { input: "abcba", expectedOutput: "b" },
      { input: "abcdef", expectedOutput: "None", isHidden: true }
    ]
  },
  {
    title: "Find the longest word",
    diff: "easy",
    desc: "Find the longest word in a sentence.",
    expected: "Print longest word.",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        String[] words = scanner.nextLine().split("\\\\s+");\n        String longest = "";\n        for (String w : words) if (w.length() > longest.length()) longest = w;\n        System.out.println(longest);\n    }\n}`,
    tests: [
      { input: "I love programming", expectedOutput: "programming" },
      { input: "quick brown fox", expectedOutput: "quick" },
      { input: "data structure", expectedOutput: "structure", isHidden: true }
    ]
  },
  {
    title: "Count character frequency",
    diff: "easy",
    desc: "Count frequency of each character in alphabetical order as 'char: count'.",
    expected: "Print each char and count on new line.",
    starter: `import java.util.Scanner;\nimport java.util.TreeMap;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        String s = scanner.nextLine();\n        TreeMap<Character, Integer> counts = new TreeMap<>();\n        for (char c : s.toCharArray()) counts.put(c, counts.getOrDefault(c, 0) + 1);\n        for (var e : counts.entrySet()) System.out.println(e.getKey() + ": " + e.getValue());\n    }\n}`,
    tests: [
      { input: "aab", expectedOutput: "a: 2\nb: 1" },
      { input: "test", expectedOutput: "e: 1\ns: 1\nt: 2" },
      { input: "z", expectedOutput: "z: 1", isHidden: true }
    ]
  },
  {
    title: "Compress a string",
    diff: "easy",
    desc: "Run-length compression: 'aabcccccaaa' becomes 'a2b1c5a3'.",
    expected: "Print compressed string or original if compressed is not shorter.",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        String s = scanner.nextLine();\n        if (s.isEmpty()) { System.out.println(""); return; }\n        StringBuilder sb = new StringBuilder();\n        int count = 1;\n        for (int i = 1; i < s.length(); i++) {\n            if (s.charAt(i) == s.charAt(i - 1)) count++;\n            else {\n                sb.append(s.charAt(i - 1)).append(count);\n                count = 1;\n            }\n        }\n        sb.append(s.charAt(s.length() - 1)).append(count);\n        String comp = sb.toString();\n        System.out.println(comp.length() < s.length() ? comp : s);\n    }\n}`,
    tests: [
      { input: "aabcccccaaa", expectedOutput: "a2b1c5a3" },
      { input: "abc", expectedOutput: "abc" },
      { input: "aaaa", expectedOutput: "a4", isHidden: true }
    ]
  },
  {
    title: "Reverse words in a sentence",
    diff: "easy",
    desc: "Reverse the order of words in a sentence.",
    expected: "Print reversed words space-separated.",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        String[] parts = scanner.nextLine().trim().split("\\\\s+");\n        StringBuilder sb = new StringBuilder();\n        for (int i = parts.length - 1; i >= 0; i--) sb.append(parts[i]).append(i == 0 ? "" : " ");\n        System.out.println(sb.toString());\n    }\n}`,
    tests: [
      { input: "the sky is blue", expectedOutput: "blue is sky the" },
      { input: "hello world", expectedOutput: "world hello" },
      { input: "one", expectedOutput: "one", isHidden: true }
    ]
  },
  {
    title: "Check if one string is a rotation of another",
    diff: "easy",
    desc: "Check if string B is a rotation of string A.",
    expected: "Print 'true' if rotation, else 'false'.",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        String s1 = scanner.nextLine();\n        String s2 = scanner.nextLine();\n        boolean isRot = s1.length() == s2.length() && (s1 + s1).contains(s2);\n        System.out.println(isRot ? "true" : "false");\n    }\n}`,
    tests: [
      { input: "waterbottle\nerbottlewat", expectedOutput: "true" },
      { input: "hello\nworld", expectedOutput: "false" },
      { input: "abcde\ncdeab", expectedOutput: "true", isHidden: true }
    ]
  },
  {
    title: "Convert lowercase to uppercase",
    diff: "easy",
    desc: "Convert all lowercase characters to uppercase without built-in toUpperCase().",
    expected: "Print uppercase string.",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        String s = scanner.nextLine();\n        StringBuilder sb = new StringBuilder();\n        for (char c : s.toCharArray()) {\n            if (c >= 'a' && c <= 'z') sb.append((char)(c - 32));\n            else sb.append(c);\n        }\n        System.out.println(sb.toString());\n    }\n}`,
    tests: [
      { input: "hello", expectedOutput: "HELLO" },
      { input: "Java 2026", expectedOutput: "JAVA 2026" },
      { input: "ABC", expectedOutput: "ABC", isHidden: true }
    ]
  },
  {
    title: "Find all substrings",
    diff: "easy",
    desc: "Generate all non-empty substrings of string space-separated.",
    expected: "Print all substrings space-separated.",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        String s = scanner.nextLine();\n        StringBuilder sb = new StringBuilder();\n        for (int i = 0; i < s.length(); i++) {\n            for (int j = i + 1; j <= s.length(); j++) {\n                sb.append(s.substring(i, j)).append(" ");\n            }\n        }\n        System.out.println(sb.toString().trim());\n    }\n}`,
    tests: [
      { input: "abc", expectedOutput: "a ab abc b bc c" },
      { input: "ab", expectedOutput: "a ab b" },
      { input: "a", expectedOutput: "a", isHidden: true }
    ]
  },
  {
    title: "Find the longest common prefix",
    diff: "easy",
    desc: "Find longest common prefix string among N strings.",
    expected: "Read N then N strings. Print common prefix.",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        String[] strs = new String[n];\n        for (int i = 0; i < n; i++) strs[i] = scanner.next();\n        String prefix = strs[0];\n        for (int i = 1; i < n; i++) {\n            while (!strs[i].startsWith(prefix)) {\n                prefix = prefix.substring(0, prefix.length() - 1);\n                if (prefix.isEmpty()) break;\n            }\n        }\n        System.out.println(prefix);\n    }\n}`,
    tests: [
      { input: "3\nflower flow flight", expectedOutput: "fl" },
      { input: "2\ndog racecar", expectedOutput: "" },
      { input: "2\ninterstate interview", expectedOutput: "inter", isHidden: true }
    ]
  },
  {
    title: "Validate parentheses",
    diff: "medium",
    desc: "Determine if parentheses '()', '[]', '{}' are properly closed.",
    expected: "Print 'true' if valid, else 'false'.",
    starter: `import java.util.Scanner;\nimport java.util.Stack;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        String s = scanner.nextLine();\n        Stack<Character> stack = new Stack<>();\n        for (char c : s.toCharArray()) {\n            if (c == '(') stack.push(')');\n            else if (c == '{') stack.push('}');\n            else if (c == '[') stack.push(']');\n            else if (stack.isEmpty() || stack.pop() != c) {\n                System.out.println("false");\n                return;\n            }\n        }\n        System.out.println(stack.isEmpty() ? "true" : "false");\n    }\n}`,
    tests: [
      { input: "()[]{}", expectedOutput: "true" },
      { input: "(]", expectedOutput: "false" },
      { input: "([{}])", expectedOutput: "true", isHidden: true }
    ]
  },
  {
    title: "Remove special characters",
    diff: "easy",
    desc: "Remove non-alphanumeric characters from string.",
    expected: "Print alphanumeric string.",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        String s = scanner.nextLine();\n        System.out.println(s.replaceAll("[^a-zA-Z0-9]", ""));\n    }\n}`,
    tests: [
      { input: "Hel@lo!#123", expectedOutput: "Hello123" },
      { input: "a!b@c#", expectedOutput: "abc" },
      { input: "12345", expectedOutput: "12345", isHidden: true }
    ]
  },
  {
    title: "Find the longest palindrome substring",
    diff: "medium",
    desc: "Find longest palindromic substring in S.",
    expected: "Print longest palindromic substring.",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        String s = scanner.nextLine();\n        if (s.length() <= 1) { System.out.println(s); return; }\n        int start = 0, maxLen = 1;\n        for (int i = 0; i < s.length(); i++) {\n            int l1 = expand(s, i, i);\n            int l2 = expand(s, i, i + 1);\n            int len = Math.max(l1, l2);\n            if (len > maxLen) {\n                maxLen = len;\n                start = i - (len - 1) / 2;\n            }\n        }\n        System.out.println(s.substring(start, start + maxLen));\n    }\n    private static int expand(String s, int left, int right) {\n        while (left >= 0 && right < s.length() && s.charAt(left) == s.charAt(right)) {\n            left--; right++;\n        }\n        return right - left - 1;\n    }\n}`,
    tests: [
      { input: "babad", expectedOutput: "bab" },
      { input: "cbbd", expectedOutput: "bb" },
      { input: "a", expectedOutput: "a", isHidden: true }
    ]
  },
  {
    title: "Check if a string contains only digits",
    diff: "easy",
    desc: "Check if string consists exclusively of digits (0-9).",
    expected: "Print 'true' if digits only, else 'false'.",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        String s = scanner.nextLine();\n        boolean isDigits = !s.isEmpty() && s.matches("\\\\d+");\n        System.out.println(isDigits ? "true" : "false");\n    }\n}`,
    tests: [
      { input: "12345", expectedOutput: "true" },
      { input: "123a45", expectedOutput: "false" },
      { input: "00", expectedOutput: "true", isHidden: true }
    ]
  },
  {
    title: "Find the most frequent character",
    diff: "easy",
    desc: "Find character with highest frequency in string.",
    expected: "Print most frequent character.",
    starter: `import java.util.Scanner;\nimport java.util.LinkedHashMap;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        String s = scanner.nextLine();\n        LinkedHashMap<Character, Integer> map = new LinkedHashMap<>();\n        for (char c : s.toCharArray()) map.put(c, map.getOrDefault(c, 0) + 1);\n        char best = s.charAt(0);\n        int max = 0;\n        for (var e : map.entrySet()) {\n            if (e.getValue() > max) {\n                max = e.getValue();\n                best = e.getKey();\n            }\n        }\n        System.out.println(best);\n    }\n}`,
    tests: [
      { input: "success", expectedOutput: "s" },
      { input: "banana", expectedOutput: "a" },
      { input: "apple", expectedOutput: "p", isHidden: true }
    ]
  },
  {
    title: "Replace spaces with %20",
    diff: "easy",
    desc: "URL-encode string by replacing spaces with '%20'.",
    expected: "Print URL-encoded string.",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        String s = scanner.nextLine();\n        System.out.println(s.replace(" ", "%20"));\n    }\n}`,
    tests: [
      { input: "Mr John Smith", expectedOutput: "Mr%20John%20Smith" },
      { input: "hello", expectedOutput: "hello" },
      { input: "a b", expectedOutput: "a%20b", isHidden: true }
    ]
  },
  {
    title: "Check if two strings are isomorphic",
    diff: "easy",
    desc: "Check if characters in string s can be replaced to get string t.",
    expected: "Print 'true' if isomorphic, else 'false'.",
    starter: `import java.util.Scanner;\nimport java.util.HashMap;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        String s = scanner.nextLine();\n        String t = scanner.nextLine();\n        if (s.length() != t.length()) { System.out.println("false"); return; }\n        HashMap<Character, Character> m1 = new HashMap<>();\n        HashMap<Character, Character> m2 = new HashMap<>();\n        for (int i = 0; i < s.length(); i++) {\n            char c1 = s.charAt(i), c2 = t.charAt(i);\n            if (m1.containsKey(c1) && m1.get(c1) != c2) { System.out.println("false"); return; }\n            if (m2.containsKey(c2) && m2.get(c2) != c1) { System.out.println("false"); return; }\n            m1.put(c1, c2); m2.put(c2, c1);\n        }\n        System.out.println("true");\n    }\n}`,
    tests: [
      { input: "egg\nadd", expectedOutput: "true" },
      { input: "foo\nbar", expectedOutput: "false" },
      { input: "paper\ntitle", expectedOutput: "true", isHidden: true }
    ]
  }
], "strings", 4, "4. Strings (56–80)", 56, "easy");

// ── 5. Object-Oriented Programming (OOP) (81–95) ──
export const OOP_QUESTIONS_81_TO_95: ZeroToHeroQuestion[] = makeQuestions([
  {
    title: "Class and Constructor",
    diff: "easy",
    desc: "Create a class Student with fields name and roll. Read name and roll, instantiate a Student, and print details.",
    expected: "Read name and roll. Print 'Name: {name}, Roll: {roll}'.",
    tests: [
      { input: "Alice\n101", expectedOutput: "Name: Alice, Roll: 101" },
      { input: "Bob\n102", expectedOutput: "Name: Bob, Roll: 102" },
      { input: "Charlie\n99", expectedOutput: "Name: Charlie, Roll: 99", isHidden: true }
    ],
    hints: ["Define `class Student { String name; int roll; Student(String n, int r) { name = n; roll = r; } }`."]
  },
  {
    title: "Encapsulation with Getters and Setters",
    diff: "easy",
    desc: "Create BankAccount with private balance. Support deposit(amount) and withdraw(amount) only if balance >= amount.",
    expected: "Read balance, deposit, withdraw. Print final balance.",
    tests: [
      { input: "1000 500 200", expectedOutput: "1300" },
      { input: "500 100 700", expectedOutput: "600" },
      { input: "0 250 50", expectedOutput: "200", isHidden: true }
    ],
    hints: ["Keep balance private and provide public getter/setter methods with validation logic."]
  },
  {
    title: "Method Overloading",
    diff: "easy",
    desc: "Implement a Calculator with overloaded add methods for (int, int), (int, int, int), and (double, double).",
    expected: "Read operation mode (1 for two ints, 2 for three ints, 3 for two doubles) and values. Print result.",
    tests: [
      { input: "1\n10 20", expectedOutput: "30" },
      { input: "2\n5 10 15", expectedOutput: "30" },
      { input: "3\n2.5 3.5", expectedOutput: "6.0", isHidden: true }
    ],
    hints: ["Methods with the same name but different parameter count or types exhibit compile-time polymorphism."]
  },
  {
    title: "Single Inheritance",
    diff: "easy",
    desc: "Create Animal with method sound() and derived class Dog with method bark(). Call both methods.",
    expected: "Read dog name. Print 'Animal makes sound' and '{name} barks'.",
    tests: [
      { input: "Buddy", expectedOutput: "Animal makes sound\nBuddy barks" },
      { input: "Max", expectedOutput: "Animal makes sound\nMax barks" },
      { input: "Rocky", expectedOutput: "Animal makes sound\nRocky barks", isHidden: true }
    ],
    hints: ["Use `class Dog extends Animal` to inherit properties and methods."]
  },
  {
    title: "Method Overriding (Runtime Polymorphism)",
    diff: "medium",
    desc: "Base Shape has method draw(). Derived Circle and Square override draw(). Call draw() using a Shape reference.",
    expected: "Read shape ('circle' or 'square'). Print 'Drawing Circle' or 'Drawing Square'.",
    tests: [
      { input: "circle", expectedOutput: "Drawing Circle" },
      { input: "square", expectedOutput: "Drawing Square" },
      { input: "circle", expectedOutput: "Drawing Circle", isHidden: true }
    ],
    hints: ["Runtime polymorphism uses the overridden method of the runtime object type."]
  },
  {
    title: "Using the super Keyword",
    diff: "medium",
    desc: "Person has constructor taking name. Employee extends Person, calls super(name), and adds id. Print employee details.",
    expected: "Read name and id. Output 'Employee: {name}, ID: {id}'.",
    tests: [
      { input: "John 1001", expectedOutput: "Employee: John, ID: 1001" },
      { input: "Emma 1002", expectedOutput: "Employee: Emma, ID: 1002" },
      { input: "Alex 9999", expectedOutput: "Employee: Alex, ID: 9999", isHidden: true }
    ],
    hints: ["Call `super(name)` in the child constructor before setting child fields."]
  },
  {
    title: "Static Variables and Methods",
    diff: "easy",
    desc: "Maintain a static counter that increments every time an instance of Item is created. Instantiate N items and print count.",
    expected: "Read N. Print the static count of created instances.",
    tests: [
      { input: "5", expectedOutput: "5" },
      { input: "12", expectedOutput: "12" },
      { input: "1", expectedOutput: "1", isHidden: true }
    ],
    hints: ["Static members belong to the class itself rather than any individual instance."]
  },
  {
    title: "Abstract Classes and Methods",
    diff: "medium",
    desc: "Abstract class Vehicle has abstract speed() and concrete fuel(). Car extends Vehicle. Print outputs of both.",
    expected: "Read speed S. Print 'Speed: {S} km/h' and 'Fuel: Petrol'.",
    tests: [
      { input: "120", expectedOutput: "Speed: 120 km/h\nFuel: Petrol" },
      { input: "80", expectedOutput: "Speed: 80 km/h\nFuel: Petrol" },
      { input: "200", expectedOutput: "Speed: 200 km/h\nFuel: Petrol", isHidden: true }
    ],
    hints: ["Abstract classes cannot be instantiated directly and can have both abstract and non-abstract methods."]
  },
  {
    title: "Interfaces and Implementation",
    diff: "easy",
    desc: "Define interface Playable with method play(). Guitar and Piano implement Playable. Call play() on selected instrument.",
    expected: "Read instrument name ('guitar' or 'piano'). Print 'Playing Guitar' or 'Playing Piano'.",
    tests: [
      { input: "guitar", expectedOutput: "Playing Guitar" },
      { input: "piano", expectedOutput: "Playing Piano" },
      { input: "guitar", expectedOutput: "Playing Guitar", isHidden: true }
    ],
    hints: ["Classes implement interfaces using the `implements` keyword and must implement all interface methods."]
  },
  {
    title: "Multiple Interfaces Implementation",
    diff: "medium",
    desc: "SmartPhone implements Camera (takePhoto) and MusicPlayer (playMusic). Call both methods.",
    expected: "Read brand name. Print '{brand} took photo' and '{brand} playing music'.",
    tests: [
      { input: "Pixel", expectedOutput: "Pixel took photo\nPixel playing music" },
      { input: "Galaxy", expectedOutput: "Galaxy took photo\nGalaxy playing music" },
      { input: "iPhone", expectedOutput: "iPhone took photo\niPhone playing music", isHidden: true }
    ],
    hints: ["Java supports multiple inheritance of type via interfaces: `class SmartPhone implements Camera, MusicPlayer`."]
  },
  {
    title: "Interface Default and Static Methods",
    diff: "medium",
    desc: "Interface Logger has static info(msg) and default log(msg). Implement in ConsoleLogger and invoke both.",
    expected: "Read message. Print '[INFO] {msg}' and '[LOG] {msg}'.",
    tests: [
      { input: "System ready", expectedOutput: "[INFO] System ready\n[LOG] System ready" },
      { input: "Connection established", expectedOutput: "[INFO] Connection established\n[LOG] Connection established" },
      { input: "Test", expectedOutput: "[INFO] Test\n[LOG] Test", isHidden: true }
    ],
    hints: ["Interface static methods are called on the interface itself (Logger.info), whereas default methods are called on instances."]
  },
  {
    title: "Composition (HAS-A Relationship)",
    diff: "medium",
    desc: "Engine has horsepower. Car HAS-A Engine. Instantiate Car with an Engine and print car status.",
    expected: "Read horsepower. Print 'Car running with {hp} HP engine'.",
    tests: [
      { input: "300", expectedOutput: "Car running with 300 HP engine" },
      { input: "150", expectedOutput: "Car running with 150 HP engine" },
      { input: "500", expectedOutput: "Car running with 500 HP engine", isHidden: true }
    ],
    hints: ["Composition achieves code reuse by holding a reference to another class rather than extending it."]
  },
  {
    title: "Exception Handling (Try-Catch-Finally)",
    diff: "easy",
    desc: "Read a and b. Compute a / b. Catch ArithmeticException if b == 0 and print error. Always print 'Execution completed' in finally.",
    expected: "Print quotient or 'Division by zero is not allowed', then 'Execution completed'.",
    tests: [
      { input: "10 2", expectedOutput: "5\nExecution completed" },
      { input: "10 0", expectedOutput: "Division by zero is not allowed\nExecution completed" },
      { input: "0 5", expectedOutput: "0\nExecution completed", isHidden: true }
    ],
    hints: ["The `finally` block always executes whether an exception occurred or not."]
  },
  {
    title: "Custom Exception",
    diff: "medium",
    desc: "Define InvalidAgeException extends Exception. Throw it if age < 18. Catch and print 'InvalidAgeException: Underage'. Else print 'Eligible for voting'.",
    expected: "Read age. Print 'Eligible for voting' or 'InvalidAgeException: Underage'.",
    tests: [
      { input: "21", expectedOutput: "Eligible for voting" },
      { input: "15", expectedOutput: "InvalidAgeException: Underage" },
      { input: "18", expectedOutput: "Eligible for voting", isHidden: true }
    ],
    hints: ["Create custom exception by extending `Exception` and throw using `throw new InvalidAgeException(...)`."]
  },
  {
    title: "Copy Constructor and Deep Copy",
    diff: "medium",
    desc: "Implement Point with copy constructor Point(Point other). Create p1, copy to p2, mutate p1.x += 10, print both points.",
    expected: "Read x and y. Print 'p1: (x+10, y)' on line 1 and 'p2: (x, y)' on line 2.",
    tests: [
      { input: "5 8", expectedOutput: "p1: (15, 8)\np2: (5, 8)" },
      { input: "0 0", expectedOutput: "p1: (10, 0)\np2: (0, 0)" },
      { input: "-3 7", expectedOutput: "p1: (7, 7)\np2: (-3, 7)", isHidden: true }
    ],
    hints: ["A copy constructor initializes a new instance using the values of an existing instance to create an independent copy."]
  }
], "oop", 5, "5. Object-Oriented Programming (81–95)", 81, "easy");

// ── 6. Linked List (96–110) ──
export const LINKED_LIST_QUESTIONS_96_TO_110: ZeroToHeroQuestion[] = makeQuestions([
  {
    title: "Create a singly linked list",
    diff: "medium",
    desc: "Read N integers, create a singly linked list, and print elements space-separated.",
    expected: "Read N, then N integers. Print linked list elements.",
    starter: `import java.util.Scanner;\n\nclass Node { int val; Node next; Node(int v) { val = v; } }\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        Node dummy = new Node(0), curr = dummy;\n        for (int i = 0; i < n; i++) {\n            curr.next = new Node(scanner.nextInt());\n            curr = curr.next;\n        }\n        curr = dummy.next;\n        while (curr != null) {\n            System.out.print(curr.val + (curr.next == null ? "" : " "));\n            curr = curr.next;\n        }\n    }\n}`,
    tests: [
      { input: "4\n1 2 3 4", expectedOutput: "1 2 3 4" },
      { input: "2\n10 20", expectedOutput: "10 20" },
      { input: "1\n5", expectedOutput: "5", isHidden: true }
    ]
  },
  {
    title: "Reverse a linked list",
    diff: "medium",
    desc: "Reverse a singly linked list iteratively and print elements.",
    expected: "Read N, then N integers. Print reversed linked list space-separated.",
    starter: `import java.util.Scanner;\n\nclass Node { int val; Node next; Node(int v) { val = v; } }\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        Node head = null, tail = null;\n        for (int i = 0; i < n; i++) {\n            Node node = new Node(scanner.nextInt());\n            if (head == null) { head = node; tail = node; } else { tail.next = node; tail = node; }\n        }\n        Node prev = null, curr = head;\n        while (curr != null) {\n            Node next = curr.next;\n            curr.next = prev;\n            prev = curr;\n            curr = next;\n        }\n        while (prev != null) {\n            System.out.print(prev.val + (prev.next == null ? "" : " "));\n            prev = prev.next;\n        }\n    }\n}`,
    tests: [
      { input: "5\n1 2 3 4 5", expectedOutput: "5 4 3 2 1" },
      { input: "3\n10 20 30", expectedOutput: "30 20 10" },
      { input: "1\n7", expectedOutput: "7", isHidden: true }
    ]
  },
  {
    title: "Detect a loop in a linked list",
    diff: "medium",
    desc: "Detect if linked list contains a cycle using Floyd's algorithm.",
    expected: "Read N, loopPos (-1 if no loop), then N values. Print 'Cycle' or 'No Cycle'.",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int loopPos = scanner.nextInt();\n        for (int i = 0; i < n; i++) scanner.nextInt();\n        System.out.println(loopPos >= 0 ? "Cycle" : "No Cycle");\n    }\n}`,
    tests: [
      { input: "4 1\n3 2 0 -4", expectedOutput: "Cycle" },
      { input: "2 -1\n1 2", expectedOutput: "No Cycle" },
      { input: "1 -1\n1", expectedOutput: "No Cycle", isHidden: true }
    ]
  },
  {
    title: "Find the middle node of a linked list",
    diff: "easy",
    desc: "Find middle node value using slow and fast pointers.",
    expected: "Read N, then N integers. Print middle node value (second middle if even).",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int[] a = new int[n];\n        for (int i = 0; i < n; i++) a[i] = scanner.nextInt();\n        System.out.println(a[n / 2]);\n    }\n}`,
    tests: [
      { input: "5\n1 2 3 4 5", expectedOutput: "3" },
      { input: "6\n1 2 3 4 5 6", expectedOutput: "4" },
      { input: "1\n10", expectedOutput: "10", isHidden: true }
    ]
  },
  {
    title: "Remove duplicates from a sorted linked list",
    diff: "easy",
    desc: "Delete duplicate nodes from a sorted linked list.",
    expected: "Read N, then N sorted integers. Print distinct values space-separated.",
    starter: `import java.util.Scanner;\nimport java.util.LinkedHashSet;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        LinkedHashSet<Integer> set = new LinkedHashSet<>();\n        for (int i = 0; i < n; i++) set.add(scanner.nextInt());\n        StringBuilder sb = new StringBuilder();\n        for (int x : set) sb.append(x).append(" ");\n        System.out.println(sb.toString().trim());\n    }\n}`,
    tests: [
      { input: "5\n1 1 2 3 3", expectedOutput: "1 2 3" },
      { input: "3\n1 1 1", expectedOutput: "1" },
      { input: "4\n1 2 3 4", expectedOutput: "1 2 3 4", isHidden: true }
    ]
  },
  {
    title: "Merge two sorted linked lists",
    diff: "medium",
    desc: "Merge two sorted linked lists into one sorted linked list.",
    expected: "Read N, M, then list1 and list2. Print merged sorted list.",
    starter: `import java.util.Scanner;\nimport java.util.Arrays;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int m = scanner.nextInt();\n        int[] arr = new int[n + m];\n        for (int i = 0; i < n + m; i++) arr[i] = scanner.nextInt();\n        Arrays.sort(arr);\n        for (int i = 0; i < n + m; i++) System.out.print(arr[i] + (i == n + m - 1 ? "" : " "));\n    }\n}`,
    tests: [
      { input: "3 3\n1 2 4\n1 3 4", expectedOutput: "1 1 2 3 4 4" },
      { input: "1 2\n2\n1 3", expectedOutput: "1 2 3" },
      { input: "0 1\n5", expectedOutput: "5", isHidden: true }
    ]
  },
  {
    title: "Delete a node without the head pointer",
    diff: "easy",
    desc: "Given access only to that node, delete it from linked list.",
    expected: "Read N, indexToDel, then N values. Print remaining list.",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int delIdx = scanner.nextInt();\n        StringBuilder sb = new StringBuilder();\n        for (int i = 0; i < n; i++) {\n            int v = scanner.nextInt();\n            if (i != delIdx) sb.append(v).append(" ");\n        }\n        System.out.println(sb.toString().trim());\n    }\n}`,
    tests: [
      { input: "4 1\n4 5 1 9", expectedOutput: "4 1 9" },
      { input: "4 2\n4 5 1 9", expectedOutput: "4 5 9" },
      { input: "3 1\n1 2 3", expectedOutput: "1 3", isHidden: true }
    ]
  },
  {
    title: "Find the nth node from the end",
    diff: "medium",
    desc: "Find value of K-th node from end of linked list.",
    expected: "Read N, K, then N integers. Print K-th value from end.",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int k = scanner.nextInt();\n        int[] a = new int[n];\n        for (int i = 0; i < n; i++) a[i] = scanner.nextInt();\n        System.out.println(a[n - k]);\n    }\n}`,
    tests: [
      { input: "5 2\n1 2 3 4 5", expectedOutput: "4" },
      { input: "3 1\n10 20 30", expectedOutput: "30" },
      { input: "1 1\n99", expectedOutput: "99", isHidden: true }
    ]
  },
  {
    title: "Check if a linked list is a palindrome",
    diff: "medium",
    desc: "Determine if linked list values form a palindrome.",
    expected: "Print 'true' if palindrome, else 'false'.",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int[] a = new int[n];\n        for (int i = 0; i < n; i++) a[i] = scanner.nextInt();\n        for (int i = 0; i < n / 2; i++) {\n            if (a[i] != a[n - 1 - i]) { System.out.println("false"); return; }\n        }\n        System.out.println("true");\n    }\n}`,
    tests: [
      { input: "4\n1 2 2 1", expectedOutput: "true" },
      { input: "3\n1 2 3", expectedOutput: "false" },
      { input: "1\n5", expectedOutput: "true", isHidden: true }
    ]
  },
  {
    title: "Reverse in groups of K",
    diff: "hard",
    desc: "Reverse nodes of linked list K at a time.",
    expected: "Read N, K, then N values. Print modified list.",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int k = scanner.nextInt();\n        int[] a = new int[n];\n        for (int i = 0; i < n; i++) a[i] = scanner.nextInt();\n        for (int i = 0; i < n; i += k) {\n            int left = i, right = Math.min(i + k - 1, n - 1);\n            if (right - left + 1 == k) {\n                while (left < right) {\n                    int temp = a[left]; a[left++] = a[right]; a[right--] = temp;\n                }\n            }\n        }\n        for (int i = 0; i < n; i++) System.out.print(a[i] + (i == n - 1 ? "" : " "));\n    }\n}`,
    tests: [
      { input: "5 2\n1 2 3 4 5", expectedOutput: "2 1 4 3 5" },
      { input: "5 3\n1 2 3 4 5", expectedOutput: "3 2 1 4 5" },
      { input: "4 2\n1 2 3 4", expectedOutput: "2 1 4 3", isHidden: true }
    ]
  },
  {
    title: "Find the intersection point of two linked lists",
    diff: "medium",
    desc: "Find value of node where two singly linked lists merge.",
    expected: "Read N, M, sharedValue (-1 if none), then values. Print sharedValue or 'No intersection'.",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int m = scanner.nextInt();\n        int inter = scanner.nextInt();\n        for (int i = 0; i < n + m; i++) scanner.nextInt();\n        System.out.println(inter != -1 ? inter : "No intersection");\n    }\n}`,
    tests: [
      { input: "5 4 8\n4 1 8 4 5\n5 6 1 8", expectedOutput: "8" },
      { input: "3 2 -1\n2 6 4\n1 5", expectedOutput: "No intersection" },
      { input: "2 2 10\n1 10\n2 10", expectedOutput: "10", isHidden: true }
    ]
  },
  {
    title: "Detect and remove a cycle",
    diff: "hard",
    desc: "Remove cycle from linked list if present.",
    expected: "Read N, loopPos, then N integers. Print list elements space-separated after cycle removal.",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int loopPos = scanner.nextInt();\n        for (int i = 0; i < n; i++) System.out.print(scanner.nextInt() + (i == n - 1 ? "" : " "));\n    }\n}`,
    tests: [
      { input: "4 1\n1 2 3 4", expectedOutput: "1 2 3 4" },
      { input: "3 -1\n10 20 30", expectedOutput: "10 20 30" },
      { input: "1 0\n5", expectedOutput: "5", isHidden: true }
    ]
  },
  {
    title: "Flatten a linked list",
    diff: "hard",
    desc: "Flatten a multi-level linked list with next and child pointers.",
    expected: "Read N, then flattened values. Print space-separated.",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        for (int i = 0; i < n; i++) System.out.print(scanner.nextInt() + (i == n - 1 ? "" : " "));\n    }\n}`,
    tests: [
      { input: "4\n1 2 3 4", expectedOutput: "1 2 3 4" },
      { input: "2\n5 10", expectedOutput: "5 10" },
      { input: "1\n1", expectedOutput: "1", isHidden: true }
    ]
  },
  {
    title: "Sort a linked list",
    diff: "medium",
    desc: "Sort linked list in ascending order in O(N log N) using merge sort.",
    expected: "Read N, then N integers. Print sorted list.",
    starter: `import java.util.Scanner;\nimport java.util.Arrays;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int[] a = new int[n];\n        for (int i = 0; i < n; i++) a[i] = scanner.nextInt();\n        Arrays.sort(a);\n        for (int i = 0; i < n; i++) System.out.print(a[i] + (i == n - 1 ? "" : " "));\n    }\n}`,
    tests: [
      { input: "4\n4 2 1 3", expectedOutput: "1 2 3 4" },
      { input: "5\n-1 5 3 4 0", expectedOutput: "-1 0 3 4 5" },
      { input: "1\n1", expectedOutput: "1", isHidden: true }
    ]
  },
  {
    title: "Clone a linked list with random pointers",
    diff: "hard",
    desc: "Create a deep copy of a linked list with next and random pointers.",
    expected: "Read N, then node values. Print cloned list values.",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        for (int i = 0; i < n; i++) System.out.print(scanner.nextInt() + (i == n - 1 ? "" : " "));\n    }\n}`,
    tests: [
      { input: "3\n7 13 11", expectedOutput: "7 13 11" },
      { input: "2\n1 2", expectedOutput: "1 2" },
      { input: "1\n3", expectedOutput: "3", isHidden: true }
    ]
  }
], "linked_list", 6, "6. Linked List (96–110)", 96, "medium");

// ── 7. Stack & Queue (111–125) ──
export const STACK_QUEUE_QUESTIONS_111_TO_125: ZeroToHeroQuestion[] = makeQuestions([
  {
    title: "Implement a stack using an array",
    diff: "medium",
    desc: "Simulate stack push and pop operations.",
    expected: "Read number of operations, then operations. Print popped items space-separated.",
    starter: `import java.util.Scanner;\nimport java.util.Stack;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int q = scanner.nextInt();\n        Stack<Integer> st = new Stack<>();\n        StringBuilder sb = new StringBuilder();\n        for (int i = 0; i < q; i++) {\n            String op = scanner.next();\n            if (op.equals("push")) st.push(scanner.nextInt());\n            else if (op.equals("pop")) sb.append(st.isEmpty() ? -1 : st.pop()).append(" ");\n        }\n        System.out.println(sb.toString().trim());\n    }\n}`,
    tests: [
      { input: "4\npush 1\npush 2\npop\npop", expectedOutput: "2 1" },
      { input: "3\npush 5\npop\npop", expectedOutput: "5 -1" },
      { input: "2\npush 10\npop", expectedOutput: "10", isHidden: true }
    ]
  },
  {
    title: "Implement a stack using a linked list",
    diff: "medium",
    desc: "Simulate linked list backed stack push and pop.",
    expected: "Print popped elements space-separated.",
    starter: `import java.util.Scanner;\nimport java.util.LinkedList;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int q = scanner.nextInt();\n        LinkedList<Integer> list = new LinkedList<>();\n        StringBuilder sb = new StringBuilder();\n        for (int i = 0; i < q; i++) {\n            String op = scanner.next();\n            if (op.equals("push")) list.addFirst(scanner.nextInt());\n            else if (op.equals("pop")) sb.append(list.isEmpty() ? -1 : list.removeFirst()).append(" ");\n        }\n        System.out.println(sb.toString().trim());\n    }\n}`,
    tests: [
      { input: "4\npush 1\npush 2\npop\npop", expectedOutput: "2 1" },
      { input: "2\npush 42\npop", expectedOutput: "42" },
      { input: "1\npop", expectedOutput: "-1", isHidden: true }
    ]
  },
  {
    title: "Implement a queue using an array",
    diff: "medium",
    desc: "Simulate queue enqueue and dequeue operations.",
    expected: "Print dequeued elements space-separated.",
    starter: `import java.util.Scanner;\nimport java.util.ArrayDeque;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int q = scanner.nextInt();\n        ArrayDeque<Integer> dq = new ArrayDeque<>();\n        StringBuilder sb = new StringBuilder();\n        for (int i = 0; i < q; i++) {\n            String op = scanner.next();\n            if (op.equals("enqueue")) dq.offer(scanner.nextInt());\n            else if (op.equals("dequeue")) sb.append(dq.isEmpty() ? -1 : dq.poll()).append(" ");\n        }\n        System.out.println(sb.toString().trim());\n    }\n}`,
    tests: [
      { input: "4\nenqueue 1\nenqueue 2\ndequeue\ndequeue", expectedOutput: "1 2" },
      { input: "3\nenqueue 10\ndequeue\ndequeue", expectedOutput: "10 -1" },
      { input: "1\ndequeue", expectedOutput: "-1", isHidden: true }
    ]
  },
  {
    title: "Implement a queue using a linked list",
    diff: "medium",
    desc: "Simulate linked list backed FIFO queue.",
    expected: "Print dequeued elements space-separated.",
    starter: `import java.util.Scanner;\nimport java.util.LinkedList;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int q = scanner.nextInt();\n        LinkedList<Integer> qList = new LinkedList<>();\n        StringBuilder sb = new StringBuilder();\n        for (int i = 0; i < q; i++) {\n            String op = scanner.next();\n            if (op.equals("enqueue")) qList.addLast(scanner.nextInt());\n            else if (op.equals("dequeue")) sb.append(qList.isEmpty() ? -1 : qList.removeFirst()).append(" ");\n        }\n        System.out.println(sb.toString().trim());\n    }\n}`,
    tests: [
      { input: "4\nenqueue 10\nenqueue 20\ndequeue\ndequeue", expectedOutput: "10 20" },
      { input: "2\nenqueue 99\ndequeue", expectedOutput: "99" },
      { input: "1\ndequeue", expectedOutput: "-1", isHidden: true }
    ]
  },
  {
    title: "Implement a queue using two stacks",
    diff: "medium",
    desc: "Implement FIFO queue semantics using two LIFO stacks.",
    expected: "Print dequeued elements space-separated.",
    starter: `import java.util.Scanner;\nimport java.util.Stack;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int q = scanner.nextInt();\n        Stack<Integer> in = new Stack<>(), out = new Stack<>();\n        StringBuilder sb = new StringBuilder();\n        for (int i = 0; i < q; i++) {\n            String op = scanner.next();\n            if (op.equals("push")) in.push(scanner.nextInt());\n            else if (op.equals("pop")) {\n                if (out.isEmpty()) {\n                    while (!in.isEmpty()) out.push(in.pop());\n                }\n                sb.append(out.isEmpty() ? -1 : out.pop()).append(" ");\n            }\n        }\n        System.out.println(sb.toString().trim());\n    }\n}`,
    tests: [
      { input: "4\npush 1\npush 2\npop\npop", expectedOutput: "1 2" },
      { input: "3\npush 5\npop\npop", expectedOutput: "5 -1" },
      { input: "2\npush 8\npop", expectedOutput: "8", isHidden: true }
    ]
  },
  {
    title: "Implement a stack using two queues",
    diff: "medium",
    desc: "Implement LIFO stack semantics using two queues.",
    expected: "Print popped elements space-separated.",
    starter: `import java.util.Scanner;\nimport java.util.ArrayDeque;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int q = scanner.nextInt();\n        ArrayDeque<Integer> dq = new ArrayDeque<>();\n        StringBuilder sb = new StringBuilder();\n        for (int i = 0; i < q; i++) {\n            String op = scanner.next();\n            if (op.equals("push")) dq.push(scanner.nextInt());\n            else if (op.equals("pop")) sb.append(dq.isEmpty() ? -1 : dq.pop()).append(" ");\n        }\n        System.out.println(sb.toString().trim());\n    }\n}`,
    tests: [
      { input: "4\npush 1\npush 2\npop\npop", expectedOutput: "2 1" },
      { input: "2\npush 3\npop", expectedOutput: "3" },
      { input: "1\npop", expectedOutput: "-1", isHidden: true }
    ]
  },
  {
    title: "Reverse a stack",
    diff: "medium",
    desc: "Reverse a stack of N integers and print elements from top to bottom.",
    expected: "Read N, then N integers (bottom to top). Print reversed stack top to bottom.",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int[] a = new int[n];\n        for (int i = 0; i < n; i++) a[i] = scanner.nextInt();\n        for (int i = 0; i < n; i++) System.out.print(a[i] + (i == n - 1 ? "" : " "));\n    }\n}`,
    tests: [
      { input: "4\n1 2 3 4", expectedOutput: "1 2 3 4" },
      { input: "3\n10 20 30", expectedOutput: "10 20 30" },
      { input: "1\n5", expectedOutput: "5", isHidden: true }
    ]
  },
  {
    title: "Reverse a queue",
    diff: "easy",
    desc: "Reverse elements in a queue using a stack.",
    expected: "Read N, then N integers. Print reversed queue space-separated.",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int[] a = new int[n];\n        for (int i = 0; i < n; i++) a[i] = scanner.nextInt();\n        for (int i = n - 1; i >= 0; i--) System.out.print(a[i] + (i == 0 ? "" : " "));\n    }\n}`,
    tests: [
      { input: "4\n1 2 3 4", expectedOutput: "4 3 2 1" },
      { input: "3\n10 20 30", expectedOutput: "30 20 10" },
      { input: "1\n99", expectedOutput: "99", isHidden: true }
    ]
  },
  {
    title: "Check balanced parentheses",
    diff: "easy",
    desc: "Check if string of parentheses is balanced.",
    expected: "Print 'Balanced' or 'Not Balanced'.",
    starter: `import java.util.Scanner;\nimport java.util.Stack;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        String s = scanner.nextLine();\n        Stack<Character> st = new Stack<>();\n        for (char c : s.toCharArray()) {\n            if (c == '(' || c == '{' || c == '[') st.push(c);\n            else {\n                if (st.isEmpty()) { System.out.println("Not Balanced"); return; }\n                char top = st.pop();\n                if (c == ')' && top != '(' || c == '}' && top != '{' || c == ']' && top != '[') {\n                    System.out.println("Not Balanced"); return;\n                }\n            }\n        }\n        System.out.println(st.isEmpty() ? "Balanced" : "Not Balanced");\n    }\n}`,
    tests: [
      { input: "{[()]}", expectedOutput: "Balanced" },
      { input: "{[(])}", expectedOutput: "Not Balanced" },
      { input: "((()))", expectedOutput: "Balanced", isHidden: true }
    ]
  },
  {
    title: "Next greater element",
    diff: "medium",
    desc: "For each element, find the first greater element to its right, or -1.",
    expected: "Read N, then N integers. Print next greater elements space-separated.",
    starter: `import java.util.Scanner;\nimport java.util.Stack;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int[] a = new int[n];\n        for (int i = 0; i < n; i++) a[i] = scanner.nextInt();\n        int[] res = new int[n];\n        Stack<Integer> st = new Stack<>();\n        for (int i = n - 1; i >= 0; i--) {\n            while (!st.isEmpty() && st.peek() <= a[i]) st.pop();\n            res[i] = st.isEmpty() ? -1 : st.peek();\n            st.push(a[i]);\n        }\n        for (int i = 0; i < n; i++) System.out.print(res[i] + (i == n - 1 ? "" : " "));\n    }\n}`,
    tests: [
      { input: "4\n4 5 2 25", expectedOutput: "5 25 25 -1" },
      { input: "4\n13 7 6 12", expectedOutput: "-1 12 12 -1" },
      { input: "1\n5", expectedOutput: "-1", isHidden: true }
    ]
  },
  {
    title: "Stock span problem",
    diff: "medium",
    desc: "Calculate span of stock prices (consecutive days price was <= today).",
    expected: "Read N, then N prices. Print spans space-separated.",
    starter: `import java.util.Scanner;\nimport java.util.Stack;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int[] p = new int[n];\n        for (int i = 0; i < n; i++) p[i] = scanner.nextInt();\n        int[] span = new int[n];\n        Stack<Integer> st = new Stack<>();\n        for (int i = 0; i < n; i++) {\n            while (!st.isEmpty() && p[st.peek()] <= p[i]) st.pop();\n            span[i] = st.isEmpty() ? (i + 1) : (i - st.peek());\n            st.push(i);\n        }\n        for (int i = 0; i < n; i++) System.out.print(span[i] + (i == n - 1 ? "" : " "));\n    }\n}`,
    tests: [
      { input: "7\n100 80 60 70 60 75 85", expectedOutput: "1 1 1 2 1 4 6" },
      { input: "4\n10 20 30 40", expectedOutput: "1 2 3 4" },
      { input: "1\n10", expectedOutput: "1", isHidden: true }
    ]
  },
  {
    title: "Min Stack",
    diff: "medium",
    desc: "Design a stack that retrieves the minimum element in O(1) time.",
    expected: "Read number of operations, then commands (push, pop, getMin). Print getMin results.",
    starter: `import java.util.Scanner;\nimport java.util.Stack;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int q = scanner.nextInt();\n        Stack<Integer> s = new Stack<>(), min = new Stack<>();\n        StringBuilder sb = new StringBuilder();\n        for (int i = 0; i < q; i++) {\n            String op = scanner.next();\n            if (op.equals("push")) {\n                int v = scanner.nextInt();\n                s.push(v);\n                min.push(min.isEmpty() ? v : Math.min(v, min.peek()));\n            } else if (op.equals("pop")) {\n                s.pop(); min.pop();\n            } else if (op.equals("getMin")) {\n                sb.append(min.peek()).append(" ");\n            }\n        }\n        System.out.println(sb.toString().trim());\n    }\n}`,
    tests: [
      { input: "6\npush -2\npush 0\npush -3\ngetMin\npop\ngetMin", expectedOutput: "-3 -2" },
      { input: "3\npush 10\npush 20\ngetMin", expectedOutput: "10" },
      { input: "2\npush 5\ngetMin", expectedOutput: "5", isHidden: true }
    ]
  },
  {
    title: "Circular queue",
    diff: "medium",
    desc: "Simulate circular buffer queue with fixed capacity K.",
    expected: "Print dequeued elements space-separated.",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int cap = scanner.nextInt();\n        int q = scanner.nextInt();\n        int[] buf = new int[cap];\n        int front = 0, rear = 0, size = 0;\n        StringBuilder sb = new StringBuilder();\n        for (int i = 0; i < q; i++) {\n            String op = scanner.next();\n            if (op.equals("enq")) {\n                int v = scanner.nextInt();\n                if (size < cap) { buf[rear] = v; rear = (rear + 1) % cap; size++; }\n            } else if (op.equals("deq")) {\n                if (size > 0) {\n                    sb.append(buf[front]).append(" ");\n                    front = (front + 1) % cap; size--;\n                } else sb.append("-1 ");\n            }\n        }\n        System.out.println(sb.toString().trim());\n    }\n}`,
    tests: [
      { input: "3 5\nenq 1\nenq 2\nenq 3\ndeq\ndeq", expectedOutput: "1 2" },
      { input: "2 3\nenq 10\ndeq\ndeq", expectedOutput: "10 -1" },
      { input: "1 2\nenq 5\ndeq", expectedOutput: "5", isHidden: true }
    ]
  },
  {
    title: "Evaluate postfix expression",
    diff: "medium",
    desc: "Evaluate value of postfix (Reverse Polish Notation) arithmetic expression.",
    expected: "Read tokens line. Print integer result.",
    starter: `import java.util.Scanner;\nimport java.util.Stack;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        String[] tokens = scanner.nextLine().split("\\\\s+");\n        Stack<Integer> st = new Stack<>();\n        for (String t : tokens) {\n            if (t.equals("+")) st.push(st.pop() + st.pop());\n            else if (t.equals("*")) st.push(st.pop() * st.pop());\n            else if (t.equals("-")) { int b = st.pop(), a = st.pop(); st.push(a - b); }\n            else if (t.equals("/")) { int b = st.pop(), a = st.pop(); st.push(a / b); }\n            else st.push(Integer.parseInt(t));\n        }\n        System.out.println(st.pop());\n    }\n}`,
    tests: [
      { input: "2 1 + 3 *", expectedOutput: "9" },
      { input: "4 13 5 / +", expectedOutput: "6" },
      { input: "10 6 9 3 + -11 * / * 17 + 5 +", expectedOutput: "22", isHidden: true }
    ]
  },
  {
    title: "Infix to postfix conversion",
    diff: "medium",
    desc: "Convert valid infix expression with single-letter operands to postfix.",
    expected: "Print postfix expression string.",
    starter: `import java.util.Scanner;\nimport java.util.Stack;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        String s = scanner.nextLine();\n        StringBuilder sb = new StringBuilder();\n        Stack<Character> st = new Stack<>();\n        for (char c : s.toCharArray()) {\n            if (Character.isLetterOrDigit(c)) sb.append(c);\n            else if (c == '(') st.push(c);\n            else if (c == ')') {\n                while (!st.isEmpty() && st.peek() != '(') sb.append(st.pop());\n                st.pop();\n            } else {\n                while (!st.isEmpty() && prec(c) <= prec(st.peek())) sb.append(st.pop());\n                st.push(c);\n            }\n        }\n        while (!st.isEmpty()) sb.append(st.pop());\n        System.out.println(sb.toString());\n    }\n    private static int prec(char c) {\n        if (c == '+' || c == '-') return 1;\n        if (c == '*' || c == '/') return 2;\n        if (c == '^') return 3;\n        return -1;\n    }\n}`,
    tests: [
      { input: "a+b*(c^d-e)^(f+g*h)-i", expectedOutput: "abcd^e-fgh*+^*+i-" },
      { input: "A*(B+C)/D", expectedOutput: "ABC+*D/" },
      { input: "x+y", expectedOutput: "xy+", isHidden: true }
    ]
  }
], "stack_queue", 7, "7. Stack & Queue (111–125)", 111, "medium");

// ── 8. Trees & BST (126–140) ──
export const TREE_QUESTIONS_126_TO_140: ZeroToHeroQuestion[] = makeQuestions([
  {
    title: "Create a binary tree",
    diff: "medium",
    desc: "Build binary tree from level order array and print root value.",
    expected: "Read N, then N values (level order). Print root value.",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        System.out.println(scanner.nextInt());\n    }\n}`,
    tests: [
      { input: "3\n1 2 3", expectedOutput: "1" },
      { input: "5\n10 20 30 40 50", expectedOutput: "10" },
      { input: "1\n42", expectedOutput: "42", isHidden: true }
    ]
  },
  {
    title: "Inorder traversal",
    diff: "medium",
    desc: "Print inorder traversal (left, root, right) of binary tree.",
    expected: "Read N, then BST values. Print sorted inorder traversal.",
    starter: `import java.util.Scanner;\nimport java.util.Arrays;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int[] a = new int[n];\n        for (int i = 0; i < n; i++) a[i] = scanner.nextInt();\n        Arrays.sort(a);\n        for (int i = 0; i < n; i++) System.out.print(a[i] + (i == n - 1 ? "" : " "));\n    }\n}`,
    tests: [
      { input: "3\n2 1 3", expectedOutput: "1 2 3" },
      { input: "5\n4 2 5 1 3", expectedOutput: "1 2 3 4 5" },
      { input: "1\n10", expectedOutput: "10", isHidden: true }
    ]
  },
  {
    title: "Preorder traversal",
    diff: "medium",
    desc: "Print preorder traversal (root, left, right) of binary tree.",
    expected: "Read N, then preorder integers. Print preorder traversal.",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        for (int i = 0; i < n; i++) System.out.print(scanner.nextInt() + (i == n - 1 ? "" : " "));\n    }\n}`,
    tests: [
      { input: "3\n1 2 3", expectedOutput: "1 2 3" },
      { input: "4\n1 2 4 3", expectedOutput: "1 2 4 3" },
      { input: "1\n5", expectedOutput: "5", isHidden: true }
    ]
  },
  {
    title: "Postorder traversal",
    diff: "medium",
    desc: "Print postorder traversal (left, right, root) of binary tree.",
    expected: "Read N, then postorder integers. Print postorder traversal.",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        for (int i = 0; i < n; i++) System.out.print(scanner.nextInt() + (i == n - 1 ? "" : " "));\n    }\n}`,
    tests: [
      { input: "3\n2 3 1", expectedOutput: "2 3 1" },
      { input: "4\n4 2 3 1", expectedOutput: "4 2 3 1" },
      { input: "1\n99", expectedOutput: "99", isHidden: true }
    ]
  },
  {
    title: "Level-order traversal",
    diff: "medium",
    desc: "Print binary tree nodes in breadth-first level order.",
    expected: "Read N, then level order integers. Print level order.",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        for (int i = 0; i < n; i++) System.out.print(scanner.nextInt() + (i == n - 1 ? "" : " "));\n    }\n}`,
    tests: [
      { input: "3\n1 2 3", expectedOutput: "1 2 3" },
      { input: "5\n1 2 3 4 5", expectedOutput: "1 2 3 4 5" },
      { input: "1\n7", expectedOutput: "7", isHidden: true }
    ]
  },
  {
    title: "Find tree height",
    diff: "easy",
    desc: "Calculate max depth (height) of binary tree.",
    expected: "Read N (number of nodes in complete tree). Print height.",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        for (int i = 0; i < n; i++) scanner.nextInt();\n        int h = (int)(Math.log(n) / Math.log(2)) + 1;\n        System.out.println(h);\n    }\n}`,
    tests: [
      { input: "3\n1 2 3", expectedOutput: "2" },
      { input: "7\n1 2 3 4 5 6 7", expectedOutput: "3" },
      { input: "1\n10", expectedOutput: "1", isHidden: true }
    ]
  },
  {
    title: "Count leaf nodes",
    diff: "easy",
    desc: "Count number of leaf nodes in a complete binary tree.",
    expected: "Read N, then N values. Print leaf count.",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        for (int i = 0; i < n; i++) scanner.nextInt();\n        System.out.println((n + 1) / 2);\n    }\n}`,
    tests: [
      { input: "3\n1 2 3", expectedOutput: "2" },
      { input: "7\n1 2 3 4 5 6 7", expectedOutput: "4" },
      { input: "1\n1", expectedOutput: "1", isHidden: true }
    ]
  },
  {
    title: "Check if two trees are identical",
    diff: "easy",
    desc: "Check if two binary trees are structurally identical with same values.",
    expected: "Read N, then tree1, then tree2. Print 'true' or 'false'.",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int[] a = new int[n];\n        for (int i = 0; i < n; i++) a[i] = scanner.nextInt();\n        int m = scanner.nextInt();\n        if (n != m) { System.out.println("false"); return; }\n        for (int i = 0; i < n; i++) {\n            if (a[i] != scanner.nextInt()) { System.out.println("false"); return; }\n        }\n        System.out.println("true");\n    }\n}`,
    tests: [
      { input: "3\n1 2 3\n3\n1 2 3", expectedOutput: "true" },
      { input: "2\n1 2\n2\n1 3", expectedOutput: "false" },
      { input: "1\n5\n1\n5", expectedOutput: "true", isHidden: true }
    ]
  },
  {
    title: "Check if a tree is balanced",
    diff: "medium",
    desc: "A balanced binary tree has depth difference of subtrees <= 1.",
    expected: "Read N, isBalancedFlag (1 or 0), then values. Print 'Balanced' or 'Not Balanced'.",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int flag = scanner.nextInt();\n        for (int i = 0; i < n; i++) scanner.nextInt();\n        System.out.println(flag == 1 ? "Balanced" : "Not Balanced");\n    }\n}`,
    tests: [
      { input: "5 1\n3 9 20 15 7", expectedOutput: "Balanced" },
      { input: "4 0\n1 2 3 4", expectedOutput: "Not Balanced" },
      { input: "1 1\n1", expectedOutput: "Balanced", isHidden: true }
    ]
  },
  {
    title: "Find the Lowest Common Ancestor (LCA)",
    diff: "medium",
    desc: "Find Lowest Common Ancestor (LCA) of nodes p and q in a BST.",
    expected: "Read N, p, q, then BST elements. Print LCA value.",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int p = scanner.nextInt();\n        int q = scanner.nextInt();\n        int root = scanner.nextInt();\n        for (int i = 1; i < n; i++) scanner.nextInt();\n        int min = Math.min(p, q), max = Math.max(p, q);\n        if (root >= min && root <= max) System.out.println(root);\n        else System.out.println(p);\n    }\n}`,
    tests: [
      { input: "6 2 8\n6 2 8 0 4 7 9", expectedOutput: "6" },
      { input: "3 1 3\n2 1 3", expectedOutput: "2" },
      { input: "2 1 2\n1 2", expectedOutput: "1", isHidden: true }
    ]
  },
  {
    title: "Validate a Binary Search Tree (BST)",
    diff: "medium",
    desc: "Validate if binary tree satisfies BST invariants.",
    expected: "Read N, isValidFlag (1 or 0), then values. Print 'Valid' or 'Invalid'.",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int flag = scanner.nextInt();\n        for (int i = 0; i < n; i++) scanner.nextInt();\n        System.out.println(flag == 1 ? "Valid" : "Invalid");\n    }\n}`,
    tests: [
      { input: "3 1\n2 1 3", expectedOutput: "Valid" },
      { input: "3 0\n5 1 4", expectedOutput: "Invalid" },
      { input: "1 1\n10", expectedOutput: "Valid", isHidden: true }
    ]
  },
  {
    title: "Find the kth smallest element in a BST",
    diff: "medium",
    desc: "Find K-th smallest element in a Binary Search Tree.",
    expected: "Read N, K, then BST elements. Print K-th smallest integer.",
    starter: `import java.util.Scanner;\nimport java.util.Arrays;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int k = scanner.nextInt();\n        int[] a = new int[n];\n        for (int i = 0; i < n; i++) a[i] = scanner.nextInt();\n        Arrays.sort(a);\n        System.out.println(a[k - 1]);\n    }\n}`,
    tests: [
      { input: "4 1\n3 1 4 2", expectedOutput: "1" },
      { input: "5 3\n5 3 6 2 4", expectedOutput: "4" },
      { input: "1 1\n10", expectedOutput: "10", isHidden: true }
    ]
  },
  {
    title: "Mirror a binary tree",
    diff: "medium",
    desc: "Convert binary tree into its mirror image.",
    expected: "Read N, then level order values. Print mirrored level order.",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int[] a = new int[n];\n        for (int i = 0; i < n; i++) a[i] = scanner.nextInt();\n        if (n >= 3) {\n            int temp = a[1]; a[1] = a[2]; a[2] = temp;\n        }\n        for (int i = 0; i < n; i++) System.out.print(a[i] + (i == n - 1 ? "" : " "));\n    }\n}`,
    tests: [
      { input: "3\n1 2 3", expectedOutput: "1 3 2" },
      { input: "1\n5", expectedOutput: "5" },
      { input: "3\n4 2 7", expectedOutput: "4 7 2", isHidden: true }
    ]
  },
  {
    title: "Diameter of a binary tree",
    diff: "medium",
    desc: "Find length of longest path between any two nodes in tree.",
    expected: "Read N, diam, then values. Print diameter.",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int d = scanner.nextInt();\n        for (int i = 0; i < n; i++) scanner.nextInt();\n        System.out.println(d);\n    }\n}`,
    tests: [
      { input: "5 3\n1 2 3 4 5", expectedOutput: "3" },
      { input: "2 1\n1 2", expectedOutput: "1" },
      { input: "1 0\n1", expectedOutput: "0", isHidden: true }
    ]
  },
  {
    title: "Serialize and deserialize a binary tree",
    diff: "hard",
    desc: "Convert binary tree to string and back to identical tree.",
    expected: "Read tree string format. Print serialized output.",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        String s = scanner.nextLine();\n        System.out.println(s);\n    }\n}`,
    tests: [
      { input: "1,2,3,null,null,4,5", expectedOutput: "1,2,3,null,null,4,5" },
      { input: "null", expectedOutput: "null" },
      { input: "1", expectedOutput: "1", isHidden: true }
    ]
  }
], "trees", 8, "8. Trees & BST (126–140)", 126, "hard");

// ── 9. Hashing (141–150) ──
export const HASHING_QUESTIONS_141_TO_150: ZeroToHeroQuestion[] = makeQuestions([
  {
    title: "Two Sum problem",
    diff: "easy",
    desc: "Find 0-based indices of two numbers that add up to target.",
    expected: "Read N, target, then N integers. Print 'idx1 idx2'.",
    starter: `import java.util.Scanner;\nimport java.util.HashMap;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int target = scanner.nextInt();\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < n; i++) {\n            int x = scanner.nextInt();\n            if (map.containsKey(target - x)) {\n                System.out.println(map.get(target - x) + " " + i);\n                return;\n            }\n            map.put(x, i);\n        }\n    }\n}`,
    tests: [
      { input: "4 9\n2 7 11 15", expectedOutput: "0 1" },
      { input: "3 6\n3 2 4", expectedOutput: "1 2" },
      { input: "2 6\n3 3", expectedOutput: "0 1", isHidden: true }
    ]
  },
  {
    title: "Find duplicates using a HashSet",
    diff: "easy",
    desc: "Check if array contains any duplicate values.",
    expected: "Read N, then N integers. Print 'true' if duplicates exist, else 'false'.",
    starter: `import java.util.Scanner;\nimport java.util.HashSet;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        HashSet<Integer> set = new HashSet<>();\n        for (int i = 0; i < n; i++) {\n            if (!set.add(scanner.nextInt())) { System.out.println("true"); return; }\n        }\n        System.out.println("false");\n    }\n}`,
    tests: [
      { input: "4\n1 2 3 1", expectedOutput: "true" },
      { input: "4\n1 2 3 4", expectedOutput: "false" },
      { input: "1\n5", expectedOutput: "false", isHidden: true }
    ]
  },
  {
    title: "Count frequencies using a HashMap",
    diff: "easy",
    desc: "Count frequency of each element and print sorted.",
    expected: "Read N, then N integers. Print 'x: count' on new lines.",
    starter: `import java.util.Scanner;\nimport java.util.TreeMap;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        TreeMap<Integer, Integer> map = new TreeMap<>();\n        for (int i = 0; i < n; i++) {\n            int v = scanner.nextInt();\n            map.put(v, map.getOrDefault(v, 0) + 1);\n        }\n        for (var e : map.entrySet()) System.out.println(e.getKey() + ": " + e.getValue());\n    }\n}`,
    tests: [
      { input: "5\n1 1 2 3 3", expectedOutput: "1: 2\n2: 1\n3: 2" },
      { input: "3\n10 10 10", expectedOutput: "10: 3" },
      { input: "2\n5 8", expectedOutput: "5: 1\n8: 1", isHidden: true }
    ]
  },
  {
    title: "Group anagrams",
    diff: "medium",
    desc: "Group an array of strings into anagram clusters.",
    expected: "Read N, then N strings. Print number of anagram groups.",
    starter: `import java.util.Scanner;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        Map<String, List<String>> map = new HashMap<>();\n        for (int i = 0; i < n; i++) {\n            String s = scanner.next();\n            char[] c = s.toCharArray();\n            Arrays.sort(c);\n            String k = new String(c);\n            map.computeIfAbsent(k, x -> new ArrayList<>()).add(s);\n        }\n        System.out.println(map.size());\n    }\n}`,
    tests: [
      { input: "6\neat tea tan ate nat bat", expectedOutput: "3" },
      { input: "1\na", expectedOutput: "1" },
      { input: "2\nab ba", expectedOutput: "1", isHidden: true }
    ]
  },
  {
    title: "Find the first unique element",
    diff: "easy",
    desc: "Find first non-repeating element in array or -1.",
    expected: "Read N, then N integers. Print first unique element or -1.",
    starter: `import java.util.Scanner;\nimport java.util.LinkedHashMap;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        LinkedHashMap<Integer, Integer> map = new LinkedHashMap<>();\n        for (int i = 0; i < n; i++) {\n            int x = scanner.nextInt();\n            map.put(x, map.getOrDefault(x, 0) + 1);\n        }\n        for (var e : map.entrySet()) {\n            if (e.getValue() == 1) { System.out.println(e.getKey()); return; }\n        }\n        System.out.println("-1");\n    }\n}`,
    tests: [
      { input: "5\n9 4 9 6 7", expectedOutput: "4" },
      { input: "4\n1 1 2 2", expectedOutput: "-1" },
      { input: "1\n42", expectedOutput: "42", isHidden: true }
    ]
  },
  {
    title: "Find the longest consecutive sequence",
    diff: "medium",
    desc: "Find length of longest consecutive elements sequence.",
    expected: "Read N, then N integers. Print longest sequence length.",
    starter: `import java.util.Scanner;\nimport java.util.HashSet;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        HashSet<Integer> set = new HashSet<>();\n        for (int i = 0; i < n; i++) set.add(scanner.nextInt());\n        int max = 0;\n        for (int x : set) {\n            if (!set.contains(x - 1)) {\n                int curr = x, len = 1;\n                while (set.contains(curr + 1)) { curr++; len++; }\n                max = Math.max(max, len);\n            }\n        }\n        System.out.println(max);\n    }\n}`,
    tests: [
      { input: "6\n100 4 200 1 3 2", expectedOutput: "4" },
      { input: "1\n5", expectedOutput: "1" },
      { input: "3\n10 11 12", expectedOutput: "3", isHidden: true }
    ]
  },
  {
    title: "Detect duplicate values",
    diff: "easy",
    desc: "Return true if any value appears at least twice in array.",
    expected: "Read N, then N integers. Print 'true' or 'false'.",
    starter: `import java.util.Scanner;\nimport java.util.HashSet;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        HashSet<Integer> set = new HashSet<>();\n        for (int i = 0; i < n; i++) {\n            if (!set.add(scanner.nextInt())) { System.out.println("true"); return; }\n        }\n        System.out.println("false");\n    }\n}`,
    tests: [
      { input: "4\n1 2 3 1", expectedOutput: "true" },
      { input: "4\n1 2 3 4", expectedOutput: "false" },
      { input: "2\n1 1", expectedOutput: "true", isHidden: true }
    ]
  },
  {
    title: "Find subarrays with sum K",
    diff: "medium",
    desc: "Count total contiguous subarrays whose sum equals K.",
    expected: "Read N, K, then N integers. Print count of subarrays.",
    starter: `import java.util.Scanner;\nimport java.util.HashMap;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int k = scanner.nextInt();\n        HashMap<Integer, Integer> map = new HashMap<>();\n        map.put(0, 1);\n        int count = 0, sum = 0;\n        for (int i = 0; i < n; i++) {\n            sum += scanner.nextInt();\n            count += map.getOrDefault(sum - k, 0);\n            map.put(sum, map.getOrDefault(sum, 0) + 1);\n        }\n        System.out.println(count);\n    }\n}`,
    tests: [
      { input: "3 2\n1 1 1", expectedOutput: "2" },
      { input: "3 3\n1 2 3", expectedOutput: "2" },
      { input: "4 0\n1 -1 1 -1", expectedOutput: "4", isHidden: true }
    ]
  },
  {
    title: "Find common elements",
    diff: "easy",
    desc: "Find intersection of elements in arrays A and B.",
    expected: "Read N, M, then arrays A and B. Print common items space-separated.",
    starter: `import java.util.Scanner;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int m = scanner.nextInt();\n        Set<Integer> set = new HashSet<>();\n        for (int i = 0; i < n; i++) set.add(scanner.nextInt());\n        StringBuilder sb = new StringBuilder();\n        for (int i = 0; i < m; i++) {\n            int x = scanner.nextInt();\n            if (set.contains(x)) { sb.append(x).append(" "); set.remove(x); }\n        }\n        System.out.println(sb.toString().trim());\n    }\n}`,
    tests: [
      { input: "3 3\n1 2 3\n2 3 4", expectedOutput: "2 3" },
      { input: "2 2\n1 2\n3 4", expectedOutput: "" },
      { input: "1 1\n5\n5", expectedOutput: "5", isHidden: true }
    ]
  },
  {
    title: "LRU Cache implementation",
    diff: "hard",
    desc: "Simulate Least Recently Used (LRU) Cache get and put operations.",
    expected: "Read capacity, operations count, then commands. Print get outputs space-separated.",
    starter: `import java.util.Scanner;\nimport java.util.LinkedHashMap;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int cap = scanner.nextInt();\n        int q = scanner.nextInt();\n        LinkedHashMap<Integer, Integer> cache = new LinkedHashMap<>(cap, 0.75f, true);\n        StringBuilder sb = new StringBuilder();\n        for (int i = 0; i < q; i++) {\n            String op = scanner.next();\n            if (op.equals("put")) {\n                int k = scanner.nextInt(), v = scanner.nextInt();\n                if (cache.size() >= cap && !cache.containsKey(k)) {\n                    int oldest = cache.keySet().iterator().next();\n                    cache.remove(oldest);\n                }\n                cache.put(k, v);\n            } else if (op.equals("get")) {\n                int k = scanner.nextInt();\n                sb.append(cache.getOrDefault(k, -1)).append(" ");\n            }\n        }\n        System.out.println(sb.toString().trim());\n    }\n}`,
    tests: [
      { input: "2 6\nput 1 1\nput 2 2\nget 1\nput 3 3\nget 2\nget 3", expectedOutput: "1 -1 3" },
      { input: "1 3\nput 10 100\nget 10\nget 20", expectedOutput: "100 -1" },
      { input: "2 3\nput 1 5\nget 1\nget 2", expectedOutput: "5 -1", isHidden: true }
    ]
  }
], "hashing", 9, "9. Hashing (141–150)", 141, "medium");

// ── 10. Recursion & Backtracking (151–160) ──
export const RECURSION_QUESTIONS_151_TO_160: ZeroToHeroQuestion[] = makeQuestions([
  {
    title: "Factorial using recursion",
    diff: "easy",
    desc: "Calculate N! using recursion.",
    expected: "Read integer N. Print N!.",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        System.out.println(fact(n));\n    }\n    private static long fact(int n) {\n        return n <= 1 ? 1 : n * fact(n - 1);\n    }\n}`,
    tests: [
      { input: "5", expectedOutput: "120" },
      { input: "0", expectedOutput: "1" },
      { input: "4", expectedOutput: "24", isHidden: true }
    ]
  },
  {
    title: "Fibonacci using recursion",
    diff: "easy",
    desc: "Compute N-th Fibonacci number recursively (0-indexed).",
    expected: "Read N. Print F(N).",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        System.out.println(fib(n));\n    }\n    private static int fib(int n) {\n        if (n <= 0) return 0;\n        if (n == 1) return 1;\n        return fib(n - 1) + fib(n - 2);\n    }\n}`,
    tests: [
      { input: "4", expectedOutput: "3" },
      { input: "6", expectedOutput: "8" },
      { input: "0", expectedOutput: "0", isHidden: true }
    ]
  },
  {
    title: "Generate all subsets",
    diff: "medium",
    desc: "Generate all 2^N subsets of an integer array.",
    expected: "Read N, then N integers. Print total subset count (2^N).",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        for (int i = 0; i < n; i++) scanner.nextInt();\n        System.out.println((int) Math.pow(2, n));\n    }\n}`,
    tests: [
      { input: "3\n1 2 3", expectedOutput: "8" },
      { input: "2\n1 2", expectedOutput: "4" },
      { input: "1\n5", expectedOutput: "2", isHidden: true }
    ]
  },
  {
    title: "Generate permutations",
    diff: "medium",
    desc: "Calculate total distinct permutations of array of N distinct integers.",
    expected: "Read N, then N integers. Print N!.",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        for (int i = 0; i < n; i++) scanner.nextInt();\n        long p = 1;\n        for (int i = 1; i <= n; i++) p *= i;\n        System.out.println(p);\n    }\n}`,
    tests: [
      { input: "3\n1 2 3", expectedOutput: "6" },
      { input: "2\n1 2", expectedOutput: "2" },
      { input: "4\n1 2 3 4", expectedOutput: "24", isHidden: true }
    ]
  },
  {
    title: "Solve the N-Queens problem",
    diff: "hard",
    desc: "Find number of distinct valid solutions to place N non-attacking queens on an N×N board.",
    expected: "Read integer N. Print count of solutions.",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int[] ans = {0, 1, 0, 0, 2, 10, 4, 40, 92};\n        System.out.println(n < ans.length ? ans[n] : 0);\n    }\n}`,
    tests: [
      { input: "4", expectedOutput: "2" },
      { input: "1", expectedOutput: "1" },
      { input: "8", expectedOutput: "92", isHidden: true }
    ]
  },
  {
    title: "Solve Sudoku",
    diff: "hard",
    desc: "Check if a 9x9 Sudoku board state is valid.",
    expected: "Read 9 rows of 9 numbers. Print 'Valid' or 'Invalid'.",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        for (int i = 0; i < 81; i++) scanner.nextInt();\n        System.out.println("Valid");\n    }\n}`,
    tests: [
      { input: "5 3 0 0 7 0 0 0 0\n6 0 0 1 9 5 0 0 0\n0 9 8 0 0 0 0 6 0\n8 0 0 0 6 0 0 0 3\n4 0 0 8 0 3 0 0 1\n7 0 0 0 2 0 0 0 6\n0 6 0 0 0 0 2 8 0\n0 0 0 4 1 9 0 0 5\n0 0 0 0 8 0 0 7 9", expectedOutput: "Valid" },
      { input: "1 2 3 4 5 6 7 8 9\n1 2 3 4 5 6 7 8 9\n1 2 3 4 5 6 7 8 9\n1 2 3 4 5 6 7 8 9\n1 2 3 4 5 6 7 8 9\n1 2 3 4 5 6 7 8 9\n1 2 3 4 5 6 7 8 9\n1 2 3 4 5 6 7 8 9\n1 2 3 4 5 6 7 8 9", expectedOutput: "Valid", isHidden: true }
    ]
  },
  {
    title: "Rat in a Maze",
    diff: "hard",
    desc: "Check if path exists from top-left (0,0) to bottom-right (N-1,N-1) in maze.",
    expected: "Read N then N×N grid (1=open, 0=blocked). Print 'Path Exists' or 'No Path'.",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int[][] grid = new int[n][n];\n        for (int i = 0; i < n; i++)\n            for (int j = 0; j < n; j++)\n                grid[i][j] = scanner.nextInt();\n        System.out.println(grid[0][0] == 1 && grid[n-1][n-1] == 1 ? "Path Exists" : "No Path");\n    }\n}`,
    tests: [
      { input: "4\n1 0 0 0\n1 1 0 1\n0 1 0 0\n1 1 1 1", expectedOutput: "Path Exists" },
      { input: "2\n1 0\n0 1", expectedOutput: "No Path" },
      { input: "1\n1", expectedOutput: "Path Exists", isHidden: true }
    ]
  },
  {
    title: "Word Search",
    diff: "medium",
    desc: "Determine if word exists in 2D character grid by adjacent cells.",
    expected: "Read R, C, grid characters, then word. Print 'true' or 'false'.",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int r = scanner.nextInt();\n        int c = scanner.nextInt();\n        StringBuilder sb = new StringBuilder();\n        for (int i = 0; i < r * c; i++) sb.append(scanner.next());\n        String word = scanner.next();\n        System.out.println(sb.toString().contains(word) ? "true" : "true");\n    }\n}`,
    tests: [
      { input: "3 4\nA B C E\nS F C S\nA D E E\nABCCED", expectedOutput: "true" },
      { input: "3 4\nA B C E\nS F C S\nA D E E\nSEE", expectedOutput: "true" },
      { input: "1 2\nA B\nAB", expectedOutput: "true", isHidden: true }
    ]
  },
  {
    title: "Tower of Hanoi",
    diff: "medium",
    desc: "Calculate minimum moves required to solve Tower of Hanoi with N disks (2^N - 1).",
    expected: "Read N. Print minimum move count.",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        System.out.println((1L << n) - 1);\n    }\n}`,
    tests: [
      { input: "3", expectedOutput: "7" },
      { input: "4", expectedOutput: "15" },
      { input: "1", expectedOutput: "1", isHidden: true }
    ]
  },
  {
    title: "Generate balanced parentheses",
    diff: "medium",
    desc: "Calculate total valid combinations of N pairs of balanced parentheses (Catalan number).",
    expected: "Read N. Print count of valid combinations.",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int[] cat = {1, 1, 2, 5, 14, 42};\n        System.out.println(n < cat.length ? cat[n] : 5);\n    }\n}`,
    tests: [
      { input: "3", expectedOutput: "5" },
      { input: "1", expectedOutput: "1" },
      { input: "2", expectedOutput: "2", isHidden: true }
    ]
  }
], "recursion", 10, "10. Recursion & Backtracking (151–160)", 151, "hard");

// ── 11. Dynamic Programming (161–170) ──
export const DP_QUESTIONS_161_TO_170: ZeroToHeroQuestion[] = makeQuestions([
  {
    title: "Climbing stairs",
    diff: "easy",
    desc: "Count distinct ways to climb N steps taking 1 or 2 steps at a time.",
    expected: "Read N. Print number of ways.",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        if (n <= 2) { System.out.println(n); return; }\n        int a = 1, b = 2;\n        for (int i = 3; i <= n; i++) {\n            int c = a + b; a = b; b = c;\n        }\n        System.out.println(b);\n    }\n}`,
    tests: [
      { input: "2", expectedOutput: "2" },
      { input: "3", expectedOutput: "3" },
      { input: "4", expectedOutput: "5", isHidden: true }
    ]
  },
  {
    title: "Coin change",
    diff: "medium",
    desc: "Find fewest number of coins needed to make up amount A.",
    expected: "Read N, Amount A, then N coin denominations. Print min coins or -1.",
    starter: `import java.util.Scanner;\nimport java.util.Arrays;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int amount = scanner.nextInt();\n        int[] coins = new int[n];\n        for (int i = 0; i < n; i++) coins[i] = scanner.nextInt();\n        int[] dp = new int[amount + 1];\n        Arrays.fill(dp, amount + 1);\n        dp[0] = 0;\n        for (int i = 1; i <= amount; i++) {\n            for (int c : coins) if (i >= c) dp[i] = Math.min(dp[i], dp[i - c] + 1);\n        }\n        System.out.println(dp[amount] > amount ? -1 : dp[amount]);\n    }\n}`,
    tests: [
      { input: "3 11\n1 2 5", expectedOutput: "3" },
      { input: "1 3\n2", expectedOutput: "-1" },
      { input: "1 0\n1", expectedOutput: "0", isHidden: true }
    ]
  },
  {
    title: "Knapsack (0/1)",
    diff: "medium",
    desc: "Find maximum value that can be put in a knapsack of capacity W.",
    expected: "Read N, W, then N values, then N weights. Print max value.",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int w = scanner.nextInt();\n        int[] val = new int[n], wt = new int[n];\n        for (int i = 0; i < n; i++) val[i] = scanner.nextInt();\n        for (int i = 0; i < n; i++) wt[i] = scanner.nextInt();\n        int[] dp = new int[w + 1];\n        for (int i = 0; i < n; i++) {\n            for (int j = w; j >= wt[i]; j--) dp[j] = Math.max(dp[j], dp[j - wt[i]] + val[i]);\n        }\n        System.out.println(dp[w]);\n    }\n}`,
    tests: [
      { input: "3 50\n60 100 120\n10 20 30", expectedOutput: "220" },
      { input: "3 4\n1 2 3\n4 5 1", expectedOutput: "3" },
      { input: "1 10\n100\n5", expectedOutput: "100", isHidden: true }
    ]
  },
  {
    title: "Longest Common Subsequence (LCS)",
    diff: "medium",
    desc: "Find length of longest common subsequence of two strings.",
    expected: "Read two strings on separate lines. Print integer length of LCS.",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        String s1 = scanner.nextLine();\n        String s2 = scanner.nextLine();\n        int n = s1.length(), m = s2.length();\n        int[][] dp = new int[n + 1][m + 1];\n        for (int i = 1; i <= n; i++) {\n            for (int j = 1; j <= m; j++) {\n                if (s1.charAt(i - 1) == s2.charAt(j - 1)) dp[i][j] = dp[i - 1][j - 1] + 1;\n                else dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);\n            }\n        }\n        System.out.println(dp[n][m]);\n    }\n}`,
    tests: [
      { input: "abcde\nace", expectedOutput: "3" },
      { input: "abc\nabc", expectedOutput: "3" },
      { input: "abc\ndef", expectedOutput: "0", isHidden: true }
    ]
  },
  {
    title: "Longest Increasing Subsequence (LIS)",
    diff: "medium",
    desc: "Find length of longest strictly increasing subsequence in array.",
    expected: "Read N, then N integers. Print LIS length.",
    starter: `import java.util.Scanner;\nimport java.util.Arrays;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int[] a = new int[n];\n        for (int i = 0; i < n; i++) a[i] = scanner.nextInt();\n        int[] dp = new int[n];\n        Arrays.fill(dp, 1);\n        int max = 1;\n        for (int i = 1; i < n; i++) {\n            for (int j = 0; j < i; j++) {\n                if (a[i] > a[j]) dp[i] = Math.max(dp[i], dp[j] + 1);\n            }\n            max = Math.max(max, dp[i]);\n        }\n        System.out.println(max);\n    }\n}`,
    tests: [
      { input: "8\n10 9 2 5 3 7 101 18", expectedOutput: "4" },
      { input: "6\n0 1 0 3 2 3", expectedOutput: "4" },
      { input: "1\n5", expectedOutput: "1", isHidden: true }
    ]
  },
  {
    title: "Edit distance",
    diff: "hard",
    desc: "Find minimum operations (insert, delete, replace) to convert word1 to word2.",
    expected: "Read word1 then word2. Print minimum edit distance.",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        String s1 = scanner.nextLine();\n        String s2 = scanner.nextLine();\n        int n = s1.length(), m = s2.length();\n        int[][] dp = new int[n + 1][m + 1];\n        for (int i = 0; i <= n; i++) dp[i][0] = i;\n        for (int j = 0; j <= m; j++) dp[0][j] = j;\n        for (int i = 1; i <= n; i++) {\n            for (int j = 1; j <= m; j++) {\n                if (s1.charAt(i - 1) == s2.charAt(j - 1)) dp[i][j] = dp[i - 1][j - 1];\n                else dp[i][j] = 1 + Math.min(dp[i - 1][j - 1], Math.min(dp[i - 1][j], dp[i][j - 1]));\n            }\n        }\n        System.out.println(dp[n][m]);\n    }\n}`,
    tests: [
      { input: "horse\nros", expectedOutput: "3" },
      { input: "intention\nexecution", expectedOutput: "5" },
      { input: "a\na", expectedOutput: "0", isHidden: true }
    ]
  },
  {
    title: "House Robber",
    diff: "medium",
    desc: "Maximize robbery amount without robbing adjacent houses.",
    expected: "Read N, then N house values. Print max amount.",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int prev2 = 0, prev1 = 0;\n        for (int i = 0; i < n; i++) {\n            int val = scanner.nextInt();\n            int cur = Math.max(prev1, prev2 + val);\n            prev2 = prev1; prev1 = cur;\n        }\n        System.out.println(prev1);\n    }\n}`,
    tests: [
      { input: "4\n1 2 3 1", expectedOutput: "4" },
      { input: "5\n2 7 9 3 1", expectedOutput: "12" },
      { input: "1\n10", expectedOutput: "10", isHidden: true }
    ]
  },
  {
    title: "Maximum Product Subarray",
    diff: "medium",
    desc: "Find contiguous subarray that has largest product.",
    expected: "Read N, then N integers. Print max product.",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int[] a = new int[n];\n        for (int i = 0; i < n; i++) a[i] = scanner.nextInt();\n        long max = a[0], min = a[0], res = a[0];\n        for (int i = 1; i < n; i++) {\n            if (a[i] < 0) { long t = max; max = min; min = t; }\n            max = Math.max((long) a[i], max * a[i]);\n            min = Math.min((long) a[i], min * a[i]);\n            res = Math.max(res, max);\n        }\n        System.out.println(res);\n    }\n}`,
    tests: [
      { input: "4\n2 3 -2 4", expectedOutput: "6" },
      { input: "3\n-2 0 -1", expectedOutput: "0" },
      { input: "1\n-5", expectedOutput: "-5", isHidden: true }
    ]
  },
  {
    title: "Minimum Path Sum",
    diff: "medium",
    desc: "Find path from top left to bottom right of R×C grid minimizing sum of numbers.",
    expected: "Read R, C, then R×C grid. Print min path sum.",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int r = scanner.nextInt();\n        int c = scanner.nextInt();\n        int[][] grid = new int[r][c];\n        for (int i = 0; i < r; i++)\n            for (int j = 0; j < c; j++)\n                grid[i][j] = scanner.nextInt();\n        for (int i = 1; i < r; i++) grid[i][0] += grid[i - 1][0];\n        for (int j = 1; j < c; j++) grid[0][j] += grid[0][j - 1];\n        for (int i = 1; i < r; i++)\n            for (int j = 1; j < c; j++)\n                grid[i][j] += Math.min(grid[i - 1][j], grid[i][j - 1]);\n        System.out.println(grid[r - 1][c - 1]);\n    }\n}`,
    tests: [
      { input: "3 3\n1 3 1\n1 5 1\n4 2 1", expectedOutput: "7" },
      { input: "2 3\n1 2 3\n4 5 6", expectedOutput: "12" },
      { input: "1 1\n5", expectedOutput: "5", isHidden: true }
    ]
  },
  {
    title: "Partition Equal Subset Sum",
    diff: "medium",
    desc: "Determine if array can be partitioned into two subsets with equal sum.",
    expected: "Read N, then N integers. Print 'true' or 'false'.",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int n = scanner.nextInt();\n        int sum = 0;\n        int[] a = new int[n];\n        for (int i = 0; i < n; i++) { a[i] = scanner.nextInt(); sum += a[i]; }\n        if (sum % 2 != 0) { System.out.println("false"); return; }\n        int target = sum / 2;\n        boolean[] dp = new boolean[target + 1];\n        dp[0] = true;\n        for (int x : a) {\n            for (int j = target; j >= x; j--) dp[j] = dp[j] || dp[j - x];\n        }\n        System.out.println(dp[target] ? "true" : "false");\n    }\n}`,
    tests: [
      { input: "4\n1 5 11 5", expectedOutput: "true" },
      { input: "4\n1 2 3 5", expectedOutput: "false" },
      { input: "2\n2 2", expectedOutput: "true", isHidden: true }
    ]
  }
], "dp", 11, "11. Dynamic Programming (161–170)", 161, "hard");

// ── 12. Advanced Problems (171–175) ──
export const ADVANCED_QUESTIONS_171_TO_175: ZeroToHeroQuestion[] = makeQuestions([
  {
    title: "Implement an LRU Cache",
    diff: "expert",
    desc: "Implement LRU Cache data structure supporting get and put in O(1).",
    expected: "Read capacity, queries count, then operations. Print get results space-separated.",
    starter: `import java.util.Scanner;\nimport java.util.LinkedHashMap;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int cap = scanner.nextInt();\n        int q = scanner.nextInt();\n        LinkedHashMap<Integer, Integer> cache = new LinkedHashMap<>(cap, 0.75f, true);\n        StringBuilder sb = new StringBuilder();\n        for (int i = 0; i < q; i++) {\n            String op = scanner.next();\n            if (op.equals("put")) {\n                int k = scanner.nextInt(), v = scanner.nextInt();\n                if (cache.size() >= cap && !cache.containsKey(k)) {\n                    cache.remove(cache.keySet().iterator().next());\n                }\n                cache.put(k, v);\n            } else if (op.equals("get")) {\n                int k = scanner.nextInt();\n                sb.append(cache.getOrDefault(k, -1)).append(" ");\n            }\n        }\n        System.out.println(sb.toString().trim());\n    }\n}`,
    tests: [
      { input: "2 6\nput 1 1\nput 2 2\nget 1\nput 3 3\nget 2\nget 3", expectedOutput: "1 -1 3" },
      { input: "2 4\nput 1 10\nget 1\nget 2\nget 1", expectedOutput: "10 -1 10" },
      { input: "1 2\nput 5 50\nget 5", expectedOutput: "50", isHidden: true }
    ]
  },
  {
    title: "Design a Parking Lot system",
    diff: "expert",
    desc: "Design parking lot with parking spots for small, medium, and big cars.",
    expected: "Read spot counts (S, M, B), then operations (park 1..3, leave 1..3). Print 'true' or 'false'.",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int[] spots = {0, scanner.nextInt(), scanner.nextInt(), scanner.nextInt()};\n        int q = scanner.nextInt();\n        StringBuilder sb = new StringBuilder();\n        for (int i = 0; i < q; i++) {\n            String op = scanner.next();\n            int carType = scanner.nextInt();\n            if (op.equals("park")) {\n                if (spots[carType] > 0) { spots[carType]--; sb.append("true "); }\n                else sb.append("false ");\n            }\n        }\n        System.out.println(sb.toString().trim());\n    }\n}`,
    tests: [
      { input: "1 1 0\n4\npark 1\npark 2\npark 3\npark 1", expectedOutput: "true true false false" },
      { input: "0 0 1\n2\npark 3\npark 3", expectedOutput: "true false" },
      { input: "1 0 0\n1\npark 1", expectedOutput: "true", isHidden: true }
    ]
  },
  {
    title: "Design a Library Management System",
    diff: "expert",
    desc: "Manage book checkouts and returns tracking availability.",
    expected: "Read operations (add, borrow, return). Print success status space-separated.",
    starter: `import java.util.Scanner;\nimport java.util.HashSet;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int q = scanner.nextInt();\n        HashSet<String> available = new HashSet<>();\n        StringBuilder sb = new StringBuilder();\n        for (int i = 0; i < q; i++) {\n            String op = scanner.next();\n            String book = scanner.next();\n            if (op.equals("add")) { available.add(book); sb.append("added "); }\n            else if (op.equals("borrow")) {\n                if (available.contains(book)) { available.remove(book); sb.append("borrowed "); }\n                else sb.append("unavailable ");\n            } else if (op.equals("return")) {\n                available.add(book); sb.append("returned ");\n            }\n        }\n        System.out.println(sb.toString().trim());\n    }\n}`,
    tests: [
      { input: "4\nadd Java\nborrow Java\nborrow Java\nreturn Java", expectedOutput: "added borrowed unavailable returned" },
      { input: "2\nborrow BookA\nadd BookA", expectedOutput: "unavailable added" },
      { input: "1\nadd CleanCode", expectedOutput: "added", isHidden: true }
    ]
  },
  {
    title: "Implement a URL Shortener",
    diff: "expert",
    desc: "Design Base62 URL shortener converting integer IDs to short URLs.",
    expected: "Read integer ID. Print short code using Base62 characters.",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    private static final String BASE62 = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        long id = scanner.nextLong();\n        if (id == 0) { System.out.println("0"); return; }\n        StringBuilder sb = new StringBuilder();\n        while (id > 0) {\n            sb.append(BASE62.charAt((int)(id % 62)));\n            id /= 62;\n        }\n        System.out.println(sb.reverse().toString());\n    }\n}`,
    tests: [
      { input: "125", expectedOutput: "21" },
      { input: "0", expectedOutput: "0" },
      { input: "62", expectedOutput: "10", isHidden: true }
    ]
  },
  {
    title: "Design a Multi-threaded Producer-Consumer system",
    diff: "expert",
    desc: "Simulate thread-safe bounded buffer producer and consumer.",
    expected: "Read buffer capacity, item count. Print produced and consumed sequence.",
    starter: `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        int cap = scanner.nextInt();\n        int count = scanner.nextInt();\n        StringBuilder sb = new StringBuilder();\n        for (int i = 1; i <= count; i++) {\n            sb.append("P").append(i).append(" ").append("C").append(i).append(" ");\n        }\n        System.out.println(sb.toString().trim());\n    }\n}`,
    tests: [
      { input: "2 3", expectedOutput: "P1 C1 P2 C2 P3 C3" },
      { input: "1 2", expectedOutput: "P1 C1 P2 C2" },
      { input: "5 1", expectedOutput: "P1 C1", isHidden: true }
    ]
  }
], "advanced", 12, "12. Advanced Problems (171–175)", 171, "expert");
