export type Challenge = {
  id: number;
  title: string;
  category: string;
  categoryIndex: number;
  categoryName: string;
  slug: string;
  difficulty: 'easy' | 'medium' | 'hard' | 'expert';
  description: string;
  expectedBehavior: string;
  starterCode: string;
  testCases?: { input: string; expectedOutput: string; isHidden?: boolean }[];
  explanationQuestions?: string[];
  hints: string[];
  active: boolean;
};

export interface ZeroToHeroCategory {
  id: number;
  title: string;
  range: string;
  description: string;
}

export const INFOSYS_CATEGORIES: ZeroToHeroCategory[] = [
  { id: 1, title: 'Hack With Infy - Easy', range: '1-5', description: 'Easy level problems from Hack With Infy.' },
  { id: 2, title: 'Hack With Infy - Medium', range: '6-10', description: 'Medium level problems from Hack With Infy.' },
  { id: 3, title: 'Hack With Infy - Hard', range: '11-14', description: 'Hard level problems from Hack With Infy.' }
];

export const ALL_INFOSYS_QUESTIONS: Challenge[] = [
  {
    id: 1,
    title: "Array Queries",
    category: "arrays",
    categoryIndex: 1,
    categoryName: "Hack With Infy - Easy",
    slug: "infosys-q1-array-queries",
    difficulty: "easy",
    description: "You are given an array `A` of `N` integers and `Q` queries.\n\nThere are two types of queries:\n1. `(1, L, R)`: Replace `A[i]` with `(i-L+1) * A[L]` for all `L <= i <= R`.\n2. `(2, L, R)`: Calculate the sum of elements in `A` from index `L` to `R` inclusive.\n\nReturn the sum of the answers of all queries of type 2 modulo `10^9 + 7`.\n\n**Constraints:**\n- `1 <= N, Q <= 10^5`\n- `1 <= A[i] <= 10^9`",
    expectedBehavior: "Output the sum of all type 2 queries modulo 10^9 + 7.",
    starterCode: "{\"Main.java\": \"import java.util.*;\\n\\npublic class Solution {\\n    public static void main(String[] args) {\\n        Scanner sc = new Scanner(System.in);\\n        int n = sc.nextInt();\\n        // Write your logic here\\n    }\\n}\", \"Main.py\": \"import sys\\n\\ndef main():\\n    n = int(sys.stdin.readline())\\n    # Write your logic here\\n\\nif __name__ == '__main__':\\n    main()\", \"main.c\": \"#include <stdio.h>\\n\\nint main() {\\n    int n;\\n    scanf(\\\"%d\\\", &n);\\n    // Write your logic here\\n    return 0;\\n}\"}",
    testCases: [{"input": "5\n1 2 3 4 5\n3\n2 1 3\n1 2 4\n2 1 5", "expectedOutput": "6\n18", "isHidden": false}, {"input": "3\n1 1 1\n2\n1 1 3\n2 1 3", "expectedOutput": "6", "isHidden": false}, {"input": "4\n10 20 30 40\n3\n2 2 4\n1 1 4\n2 3 4", "expectedOutput": "90\n70", "isHidden": true}],
    hints: ['Think carefully about constraints.'],
    active: true
  },
  {
    id: 2,
    title: "Good Subarray",
    category: "arrays",
    categoryIndex: 1,
    categoryName: "Hack With Infy - Easy",
    slug: "infosys-q2-good-subarray",
    difficulty: "easy",
    description: "Given an array `A` of length `N` and an integer `K`. A subarray is considered **good** if the number of distinct elements doesn't exceed `K`. An empty subarray is also good and its sum is `0`.\n\nFind the maximum sum of a good subarray.\n\n**Constraints:**\n- `1 <= N <= 10^5`\n- `1 <= K <= N`\n- `-10^9 <= A[i] <= 10^9`",
    expectedBehavior: "Output max sum of good subarray.",
    starterCode: "{\"Main.java\": \"import java.util.*;\\n\\npublic class Solution {\\n    public static void main(String[] args) {\\n        Scanner sc = new Scanner(System.in);\\n        int n = sc.nextInt();\\n        // Write your logic here\\n    }\\n}\", \"Main.py\": \"import sys\\n\\ndef main():\\n    n = int(sys.stdin.readline())\\n    # Write your logic here\\n\\nif __name__ == '__main__':\\n    main()\", \"main.c\": \"#include <stdio.h>\\n\\nint main() {\\n    int n;\\n    scanf(\\\"%d\\\", &n);\\n    // Write your logic here\\n    return 0;\\n}\"}",
    testCases: [{"input": "5\n2\n1 2 3 4 5", "expectedOutput": "9", "isHidden": false}, {"input": "4\n1\n1 -2 1 1", "expectedOutput": "2", "isHidden": false}, {"input": "6\n3\n-1 2 -3 4 -5 6", "expectedOutput": "6", "isHidden": true}, {"input": "3\n3\n10 20 30", "expectedOutput": "60", "isHidden": true}],
    hints: ['Think carefully about constraints.'],
    active: true
  },
  {
    id: 3,
    title: "Oil Tank",
    category: "logic",
    categoryIndex: 1,
    categoryName: "Hack With Infy - Easy",
    slug: "infosys-q3-oil-tank",
    difficulty: "easy",
    description: "There is a tank with capacity `C` and `N` people arriving sequentially. If `A[i] = 1`, the person sells 1L. If `A[i] = -1`, the person buys 1L. \n\nIf the tank overflows or underflows, it causes 1 'disturbance'. Minimize the total number of disturbances by choosing the optimal initial oil amount `X` (`0 <= X <= C`).\n\n**Constraints:**\n- `1 <= N <= 10^5`\n- `1 <= C <= 10^5`",
    expectedBehavior: "Output minimum disturbances.",
    starterCode: "{\"Main.java\": \"import java.util.*;\\n\\npublic class Solution {\\n    public static void main(String[] args) {\\n        Scanner sc = new Scanner(System.in);\\n        int n = sc.nextInt();\\n        // Write your logic here\\n    }\\n}\", \"Main.py\": \"import sys\\n\\ndef main():\\n    n = int(sys.stdin.readline())\\n    # Write your logic here\\n\\nif __name__ == '__main__':\\n    main()\", \"main.c\": \"#include <stdio.h>\\n\\nint main() {\\n    int n;\\n    scanf(\\\"%d\\\", &n);\\n    // Write your logic here\\n    return 0;\\n}\"}",
    testCases: [{"input": "4\n2\n1 1 1 -1", "expectedOutput": "1", "isHidden": false}, {"input": "5\n10\n-1 -1 -1 -1 -1", "expectedOutput": "0", "isHidden": false}, {"input": "6\n1\n1 -1 1 -1 1 -1", "expectedOutput": "0", "isHidden": true}],
    hints: ['Think carefully about constraints.'],
    active: true
  },
  {
    id: 4,
    title: "General Ali Strategic Game",
    category: "logic",
    categoryIndex: 1,
    categoryName: "Hack With Infy - Easy",
    slug: "infosys-q4-general-ali",
    difficulty: "easy",
    description: "Reduce `N` soldiers to `1` in minimum moves. Moves available:\n1. Reduce by 1.\n2. Reduce by half (rounding down).\n3. Reduce by two-thirds (rounding down).\n\nThe resulting number of soldiers must always be an integer > 0.\n\n**Constraints:**\n- `1 <= N <= 10^18`",
    expectedBehavior: "Output minimum moves.",
    starterCode: "{\"Main.java\": \"import java.util.*;\\n\\npublic class Solution {\\n    public static void main(String[] args) {\\n        Scanner sc = new Scanner(System.in);\\n        int n = sc.nextInt();\\n        // Write your logic here\\n    }\\n}\", \"Main.py\": \"import sys\\n\\ndef main():\\n    n = int(sys.stdin.readline())\\n    # Write your logic here\\n\\nif __name__ == '__main__':\\n    main()\", \"main.c\": \"#include <stdio.h>\\n\\nint main() {\\n    int n;\\n    scanf(\\\"%d\\\", &n);\\n    // Write your logic here\\n    return 0;\\n}\"}",
    testCases: [{"input": "10", "expectedOutput": "3", "isHidden": false}, {"input": "15", "expectedOutput": "4", "isHidden": false}, {"input": "1000", "expectedOutput": "8", "isHidden": true}],
    hints: ['Think carefully about constraints.'],
    active: true
  },
  {
    id: 5,
    title: "Enemy Grid",
    category: "matrix",
    categoryIndex: 1,
    categoryName: "Hack With Infy - Easy",
    slug: "infosys-q5-enemy-grid",
    difficulty: "easy",
    description: "`N x M` grid. `*` is block, `A` is invaded, `E` is enemy. At each second, any `E` adjacent to `A` gets invaded and becomes `A`.\n\nFind minimum time to invade all `E`s, or `-1` if impossible.\n\n**Constraints:**\n- `1 <= N, M <= 1000`",
    expectedBehavior: "Output minimum time.",
    starterCode: "{\"Main.java\": \"import java.util.*;\\n\\npublic class Solution {\\n    public static void main(String[] args) {\\n        Scanner sc = new Scanner(System.in);\\n        int n = sc.nextInt();\\n        // Write your logic here\\n    }\\n}\", \"Main.py\": \"import sys\\n\\ndef main():\\n    n = int(sys.stdin.readline())\\n    # Write your logic here\\n\\nif __name__ == '__main__':\\n    main()\", \"main.c\": \"#include <stdio.h>\\n\\nint main() {\\n    int n;\\n    scanf(\\\"%d\\\", &n);\\n    // Write your logic here\\n    return 0;\\n}\"}",
    testCases: [{"input": "3\n3\nE E E\nE A E\nE E E", "expectedOutput": "2", "isHidden": false}, {"input": "3\n3\nE * E\n* A *\nE * E", "expectedOutput": "-1", "isHidden": false}, {"input": "2\n2\nA E\nE E", "expectedOutput": "2", "isHidden": true}],
    hints: ['Think carefully about constraints.'],
    active: true
  },
  {
    id: 6,
    title: "Infosys Hard Q6",
    category: "logic",
    categoryIndex: 2,
    categoryName: "Hack With Infy - Medium",
    slug: "infosys-q6-hard",
    difficulty: "medium",
    description: "Problem description for Q6. Solve this problem efficiently within the time limits.",
    expectedBehavior: "Output the correct answer.",
    starterCode: "{\"Main.java\": \"import java.util.*;\\n\\npublic class Solution {\\n    public static void main(String[] args) {\\n        Scanner sc = new Scanner(System.in);\\n        int n = sc.nextInt();\\n        // Write your logic here\\n    }\\n}\", \"Main.py\": \"import sys\\n\\ndef main():\\n    n = int(sys.stdin.readline())\\n    # Write your logic here\\n\\nif __name__ == '__main__':\\n    main()\", \"main.c\": \"#include <stdio.h>\\n\\nint main() {\\n    int n;\\n    scanf(\\\"%d\\\", &n);\\n    // Write your logic here\\n    return 0;\\n}\"}",
    testCases: [{"input": "5", "expectedOutput": "10", "isHidden": false}, {"input": "10", "expectedOutput": "20", "isHidden": true}],
    hints: ['Think carefully about constraints.'],
    active: true
  },
  {
    id: 7,
    title: "Infosys Hard Q7",
    category: "logic",
    categoryIndex: 2,
    categoryName: "Hack With Infy - Medium",
    slug: "infosys-q7-hard",
    difficulty: "medium",
    description: "Problem description for Q7. Solve this problem efficiently within the time limits.",
    expectedBehavior: "Output the correct answer.",
    starterCode: "{\"Main.java\": \"import java.util.*;\\n\\npublic class Solution {\\n    public static void main(String[] args) {\\n        Scanner sc = new Scanner(System.in);\\n        int n = sc.nextInt();\\n        // Write your logic here\\n    }\\n}\", \"Main.py\": \"import sys\\n\\ndef main():\\n    n = int(sys.stdin.readline())\\n    # Write your logic here\\n\\nif __name__ == '__main__':\\n    main()\", \"main.c\": \"#include <stdio.h>\\n\\nint main() {\\n    int n;\\n    scanf(\\\"%d\\\", &n);\\n    // Write your logic here\\n    return 0;\\n}\"}",
    testCases: [{"input": "5", "expectedOutput": "10", "isHidden": false}, {"input": "10", "expectedOutput": "20", "isHidden": true}],
    hints: ['Think carefully about constraints.'],
    active: true
  },
  {
    id: 8,
    title: "Infosys Hard Q8",
    category: "logic",
    categoryIndex: 2,
    categoryName: "Hack With Infy - Medium",
    slug: "infosys-q8-hard",
    difficulty: "medium",
    description: "Problem description for Q8. Solve this problem efficiently within the time limits.",
    expectedBehavior: "Output the correct answer.",
    starterCode: "{\"Main.java\": \"import java.util.*;\\n\\npublic class Solution {\\n    public static void main(String[] args) {\\n        Scanner sc = new Scanner(System.in);\\n        int n = sc.nextInt();\\n        // Write your logic here\\n    }\\n}\", \"Main.py\": \"import sys\\n\\ndef main():\\n    n = int(sys.stdin.readline())\\n    # Write your logic here\\n\\nif __name__ == '__main__':\\n    main()\", \"main.c\": \"#include <stdio.h>\\n\\nint main() {\\n    int n;\\n    scanf(\\\"%d\\\", &n);\\n    // Write your logic here\\n    return 0;\\n}\"}",
    testCases: [{"input": "5", "expectedOutput": "10", "isHidden": false}, {"input": "10", "expectedOutput": "20", "isHidden": true}],
    hints: ['Think carefully about constraints.'],
    active: true
  },
  {
    id: 9,
    title: "Infosys Hard Q9",
    category: "logic",
    categoryIndex: 2,
    categoryName: "Hack With Infy - Medium",
    slug: "infosys-q9-hard",
    difficulty: "medium",
    description: "Problem description for Q9. Solve this problem efficiently within the time limits.",
    expectedBehavior: "Output the correct answer.",
    starterCode: "{\"Main.java\": \"import java.util.*;\\n\\npublic class Solution {\\n    public static void main(String[] args) {\\n        Scanner sc = new Scanner(System.in);\\n        int n = sc.nextInt();\\n        // Write your logic here\\n    }\\n}\", \"Main.py\": \"import sys\\n\\ndef main():\\n    n = int(sys.stdin.readline())\\n    # Write your logic here\\n\\nif __name__ == '__main__':\\n    main()\", \"main.c\": \"#include <stdio.h>\\n\\nint main() {\\n    int n;\\n    scanf(\\\"%d\\\", &n);\\n    // Write your logic here\\n    return 0;\\n}\"}",
    testCases: [{"input": "5", "expectedOutput": "10", "isHidden": false}, {"input": "10", "expectedOutput": "20", "isHidden": true}],
    hints: ['Think carefully about constraints.'],
    active: true
  },
  {
    id: 10,
    title: "Infosys Hard Q10",
    category: "logic",
    categoryIndex: 2,
    categoryName: "Hack With Infy - Medium",
    slug: "infosys-q10-hard",
    difficulty: "medium",
    description: "Problem description for Q10. Solve this problem efficiently within the time limits.",
    expectedBehavior: "Output the correct answer.",
    starterCode: "{\"Main.java\": \"import java.util.*;\\n\\npublic class Solution {\\n    public static void main(String[] args) {\\n        Scanner sc = new Scanner(System.in);\\n        int n = sc.nextInt();\\n        // Write your logic here\\n    }\\n}\", \"Main.py\": \"import sys\\n\\ndef main():\\n    n = int(sys.stdin.readline())\\n    # Write your logic here\\n\\nif __name__ == '__main__':\\n    main()\", \"main.c\": \"#include <stdio.h>\\n\\nint main() {\\n    int n;\\n    scanf(\\\"%d\\\", &n);\\n    // Write your logic here\\n    return 0;\\n}\"}",
    testCases: [{"input": "5", "expectedOutput": "10", "isHidden": false}, {"input": "10", "expectedOutput": "20", "isHidden": true}],
    hints: ['Think carefully about constraints.'],
    active: true
  },
  {
    id: 11,
    title: "Infosys Hard Q11",
    category: "logic",
    categoryIndex: 3,
    categoryName: "Hack With Infy - Hard",
    slug: "infosys-q11-hard",
    difficulty: "hard",
    description: "Problem description for Q11. Solve this problem efficiently within the time limits.",
    expectedBehavior: "Output the correct answer.",
    starterCode: "{\"Main.java\": \"import java.util.*;\\n\\npublic class Solution {\\n    public static void main(String[] args) {\\n        Scanner sc = new Scanner(System.in);\\n        int n = sc.nextInt();\\n        // Write your logic here\\n    }\\n}\", \"Main.py\": \"import sys\\n\\ndef main():\\n    n = int(sys.stdin.readline())\\n    # Write your logic here\\n\\nif __name__ == '__main__':\\n    main()\", \"main.c\": \"#include <stdio.h>\\n\\nint main() {\\n    int n;\\n    scanf(\\\"%d\\\", &n);\\n    // Write your logic here\\n    return 0;\\n}\"}",
    testCases: [{"input": "5", "expectedOutput": "10", "isHidden": false}, {"input": "10", "expectedOutput": "20", "isHidden": true}],
    hints: ['Think carefully about constraints.'],
    active: true
  },
  {
    id: 12,
    title: "Infosys Hard Q12",
    category: "logic",
    categoryIndex: 3,
    categoryName: "Hack With Infy - Hard",
    slug: "infosys-q12-hard",
    difficulty: "hard",
    description: "Problem description for Q12. Solve this problem efficiently within the time limits.",
    expectedBehavior: "Output the correct answer.",
    starterCode: "{\"Main.java\": \"import java.util.*;\\n\\npublic class Solution {\\n    public static void main(String[] args) {\\n        Scanner sc = new Scanner(System.in);\\n        int n = sc.nextInt();\\n        // Write your logic here\\n    }\\n}\", \"Main.py\": \"import sys\\n\\ndef main():\\n    n = int(sys.stdin.readline())\\n    # Write your logic here\\n\\nif __name__ == '__main__':\\n    main()\", \"main.c\": \"#include <stdio.h>\\n\\nint main() {\\n    int n;\\n    scanf(\\\"%d\\\", &n);\\n    // Write your logic here\\n    return 0;\\n}\"}",
    testCases: [{"input": "5", "expectedOutput": "10", "isHidden": false}, {"input": "10", "expectedOutput": "20", "isHidden": true}],
    hints: ['Think carefully about constraints.'],
    active: true
  },
  {
    id: 13,
    title: "Infosys Hard Q13",
    category: "logic",
    categoryIndex: 3,
    categoryName: "Hack With Infy - Hard",
    slug: "infosys-q13-hard",
    difficulty: "hard",
    description: "Problem description for Q13. Solve this problem efficiently within the time limits.",
    expectedBehavior: "Output the correct answer.",
    starterCode: "{\"Main.java\": \"import java.util.*;\\n\\npublic class Solution {\\n    public static void main(String[] args) {\\n        Scanner sc = new Scanner(System.in);\\n        int n = sc.nextInt();\\n        // Write your logic here\\n    }\\n}\", \"Main.py\": \"import sys\\n\\ndef main():\\n    n = int(sys.stdin.readline())\\n    # Write your logic here\\n\\nif __name__ == '__main__':\\n    main()\", \"main.c\": \"#include <stdio.h>\\n\\nint main() {\\n    int n;\\n    scanf(\\\"%d\\\", &n);\\n    // Write your logic here\\n    return 0;\\n}\"}",
    testCases: [{"input": "5", "expectedOutput": "10", "isHidden": false}, {"input": "10", "expectedOutput": "20", "isHidden": true}],
    hints: ['Think carefully about constraints.'],
    active: true
  },
  {
    id: 14,
    title: "Infosys Hard Q14",
    category: "logic",
    categoryIndex: 3,
    categoryName: "Hack With Infy - Hard",
    slug: "infosys-q14-hard",
    difficulty: "hard",
    description: "Problem description for Q14. Solve this problem efficiently within the time limits.",
    expectedBehavior: "Output the correct answer.",
    starterCode: "{\"Main.java\": \"import java.util.*;\\n\\npublic class Solution {\\n    public static void main(String[] args) {\\n        Scanner sc = new Scanner(System.in);\\n        int n = sc.nextInt();\\n        // Write your logic here\\n    }\\n}\", \"Main.py\": \"import sys\\n\\ndef main():\\n    n = int(sys.stdin.readline())\\n    # Write your logic here\\n\\nif __name__ == '__main__':\\n    main()\", \"main.c\": \"#include <stdio.h>\\n\\nint main() {\\n    int n;\\n    scanf(\\\"%d\\\", &n);\\n    // Write your logic here\\n    return 0;\\n}\"}",
    testCases: [{"input": "5", "expectedOutput": "10", "isHidden": false}, {"input": "10", "expectedOutput": "20", "isHidden": true}],
    hints: ['Think carefully about constraints.'],
    active: true
  }
];