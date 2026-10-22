# Infosys Practise Questions

## 1. EASY - Array Queries
**Problem Statement:**
You're given an array A of n integers and q queries.
- Type 1: `(1, l, r)` - Replace `A[i]` with `(i-l+1)*A[l]` for `l <= i <= r`.
- Type 2: `(2, l, r)` - Calculate the sum of elements in A from `l` to `r`.
Find the sum of answers to all type 2 queries modulo 10^9+7.

**Constraints:**
- 1 <= n, q, A[i] <= 10^5

### Java Setup
```java
import java.util.*;

public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long[] A = new long[n];
        for(int i = 0; i < n; i++) A[i] = sc.nextLong();
        int q = sc.nextInt();
        // Process queries...
    }
}
```

### Python Setup
```python
import sys

def solve():
    input = sys.stdin.read
    data = input().split()
    n = int(data[0])
    A = [int(x) for x in data[1:n+1]]
    q = int(data[n+1])
    # Process queries...

if __name__ == '__main__':
    solve()
```

### C Setup
```c
#include <stdio.h>
#include <stdlib.h>

int main() {
    int n;
    scanf("%d", &n);
    long long *A = (long long *)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &A[i]);
    int q;
    scanf("%d", &q);
    // Process queries...
    free(A);
    return 0;
}
```
---

## 2. EASY - Good Subarray
**Problem Statement:**
Given an array A of length N and an integer k. A subarray is considered good if the number of distinct elements doesn't exceed k. An empty subarray is good and its sum is 0. Find the maximum sum of a good subarray.

**Constraints:**
- 1 <= N <= 10^5, 1 <= k <= N
- -10^5 <= A[i] <= 10^5

### Java Setup
```java
import java.util.*;

public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int k = sc.nextInt();
        int[] A = new int[n];
        for(int i = 0; i < n; i++) A[i] = sc.nextInt();
        // Solve...
    }
}
```

### Python Setup
```python
def solve():
    n = int(input())
    k = int(input())
    A = [int(input()) for _ in range(n)]
    # Solve...

if __name__ == '__main__':
    solve()
```

### C Setup
```c
#include <stdio.h>
#include <stdlib.h>

int main() {
    int n, k;
    scanf("%d\n%d", &n, &k);
    int *A = (int *)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &A[i]);
    // Solve...
    free(A);
    return 0;
}
```
---

## 3. EASY - Oil Tank
**Problem Statement:**
Tank capacity C, N people. `A[i]=1` means sell 1L, `A[i]=-1` means buy 1L. Tank overflow or underflow causes disturbance. Minimize disturbances by choosing the optimal initial oil amount X.

**Constraints:**
- 1 <= N, C <= 10^5
- -1 <= A[i] <= 1

### Java Setup
```java
import java.util.*;

public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int c = sc.nextInt();
        int[] A = new int[n];
        for(int i = 0; i < n; i++) A[i] = sc.nextInt();
        // Solve...
    }
}
```

### Python Setup
```python
def solve():
    n = int(input())
    c = int(input())
    A = [int(input()) for _ in range(n)]
    # Solve...

if __name__ == '__main__':
    solve()
```

### C Setup
```c
#include <stdio.h>
#include <stdlib.h>

int main() {
    int n, c;
    scanf("%d\n%d", &n, &c);
    int *A = (int *)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &A[i]);
    // Solve...
    free(A);
    return 0;
}
```
---

## 4. EASY - General Ali
**Problem Statement:**
Reduce N soldiers to 1 in minimum moves. Moves available:
1. Reduce by 1.
2. Reduce by half (rounding down).
3. Reduce by two-thirds (rounding down).
Resulting soldiers must always be an integer (moves 2 and 3 require integer results from the fraction operations).

**Constraints:**
- 1 <= N <= 10^9

### Java Setup
```java
import java.util.*;

public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long n = sc.nextLong();
        // Solve...
    }
}
```

### Python Setup
```python
def solve():
    n = int(input())
    # Solve...

if __name__ == '__main__':
    solve()
```

### C Setup
```c
#include <stdio.h>

int main() {
    long long n;
    scanf("%lld", &n);
    // Solve...
    return 0;
}
```
---

## 5. EASY - Enemy Grid
**Problem Statement:**
N x M grid Q. `*` is block, `A` is invaded, `E` is enemy. At each second, `E` adjacent to `A` gets invaded (`A`). Find minimum time to invade all `E`s, or -1 if impossible.

**Constraints:**
- 1 <= N, M <= 10^3

### Java Setup
```java
import java.util.*;

public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int m = sc.nextInt();
        String[] grid = new String[n];
        for(int i = 0; i < n; i++) grid[i] = sc.next();
        // Solve...
    }
}
```

### Python Setup
```python
def solve():
    n = int(input())
    m = int(input())
    grid = [input().strip() for _ in range(n)]
    # Solve...

if __name__ == '__main__':
    solve()
```

### C Setup
```c
#include <stdio.h>
#include <stdlib.h>

int main() {
    int n, m;
    scanf("%d\n%d", &n, &m);
    char **grid = (char **)malloc(n * sizeof(char *));
    for (int i = 0; i < n; i++) {
        grid[i] = (char *)malloc((m + 1) * sizeof(char));
        scanf("%s", grid[i]);
    }
    // Solve...
    return 0;
}
```
---

## 6. MEDIUM - Expert Number
**Problem Statement:**
N employees on floors 0 to N-1, each with skill `A[i]`. Divide them into teams of contiguous floors. The "absent expert value" of a team is the smallest non-negative integer skill NOT present in the team. Find the maximum sum of absent expert values for the division.

**Constraints:**
- 1 <= N <= 10^5, 1 <= A[i] <= 10^3

### Java Setup
```java
import java.util.*;

public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] A = new int[n];
        for(int i = 0; i < n; i++) A[i] = sc.nextInt();
        // Solve...
    }
}
```

### Python Setup
```python
def solve():
    n = int(input())
    A = [int(input()) for _ in range(n)]
    # Solve...

if __name__ == '__main__':
    solve()
```

### C Setup
```c
#include <stdio.h>
#include <stdlib.h>

int main() {
    int n;
    scanf("%d", &n);
    int *A = (int *)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &A[i]);
    // Solve...
    free(A);
    return 0;
}
```
---

## 7. MEDIUM - Covered Ranges
**Problem Statement:**
Graph with n nodes (values 1 to n). Empty initially. 
- Type 1: `(1, i, j)` - Add edge between `i` and `j`.
- Type 2: `(2, u, 0)` - Find the number of covered ranges in connected component of `u`.
Range `[l, r]` is covered in set `S` if all `i` from `l` to `r` appear in `S`. Sum answers for type 2 queries.

**Constraints:**
- 1 <= n, q <= 10^5

### Java Setup
```java
import java.util.*;

public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int q = sc.nextInt();
        int cols = sc.nextInt();
        // Read and process queries...
    }
}
```

### Python Setup
```python
def solve():
    n = int(input())
    q = int(input())
    cols = int(input())
    # Read and process queries...

if __name__ == '__main__':
    solve()
```

### C Setup
```c
#include <stdio.h>
#include <stdlib.h>

int main() {
    int n, q, cols;
    scanf("%d\n%d\n%d", &n, &q, &cols);
    // Read and process queries...
    return 0;
}
```
---

## 8. MEDIUM - Circular Jumps
**Problem Statement:**
N people in circle. Person `i` can jump `A[i]` chairs left or right. Find minimum jumps to get from chair `X` to chair `Y`, or -1 if impossible.

**Constraints:**
- 1 <= N <= 10^5
- 1 <= X, Y <= N
- 1 <= A[i] <= 10^5

### Java Setup
```java
import java.util.*;

public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int x = sc.nextInt();
        int y = sc.nextInt();
        int[] A = new int[n];
        for(int i = 0; i < n; i++) A[i] = sc.nextInt();
        // Solve...
    }
}
```

### Python Setup
```python
def solve():
    n = int(input())
    x = int(input())
    y = int(input())
    A = [int(input()) for _ in range(n)]
    # Solve...

if __name__ == '__main__':
    solve()
```

### C Setup
```c
#include <stdio.h>
#include <stdlib.h>

int main() {
    int n, x, y;
    scanf("%d\n%d\n%d", &n, &x, &y);
    int *A = (int *)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &A[i]);
    // Solve...
    free(A);
    return 0;
}
```
---

## 9. MEDIUM - Great Chain Probabilities
**Problem Statement:**
Two boxes (infinite blue, infinite red). Probabilities B/10^6 and R/10^6. Construct chain of length N. Good chain: at step i, blue balls `B[i] <= R[i] + K`. Great chain: Good chain + reversed chain matches colors. Find probability of a great chain of length N mod 10^9+7.

**Constraints:**
- 1 <= N <= 10^9, 1 <= K <= 100, 1 <= B, R <= 10^6

### Java Setup
```java
import java.util.*;

public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long n = sc.nextLong();
        long k = sc.nextLong();
        long b = sc.nextLong();
        long r = sc.nextLong();
        // Solve...
    }
}
```

### Python Setup
```python
def solve():
    n = int(input())
    k = int(input())
    b = int(input())
    r = int(input())
    # Solve...

if __name__ == '__main__':
    solve()
```

### C Setup
```c
#include <stdio.h>

int main() {
    long long n, k, b, r;
    scanf("%lld\n%lld\n%lld\n%lld", &n, &k, &b, &r);
    // Solve...
    return 0;
}
```
---

## 10. MEDIUM - Array Amazingness
**Problem Statement:**
Partition array `A` into subarrays of length at least `K`. Beauty of a subarray is maximum bitwise XOR of any subset. Amazingness is sum of beauties. Maximize amazingness.

**Constraints:**
- 1 <= N, K, A[i] <= 10^5

### Java Setup
```java
import java.util.*;

public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int k = sc.nextInt();
        int[] A = new int[n];
        for(int i = 0; i < n; i++) A[i] = sc.nextInt();
        // Solve...
    }
}
```

### Python Setup
```python
def solve():
    n = int(input())
    k = int(input())
    A = [int(input()) for _ in range(n)]
    # Solve...

if __name__ == '__main__':
    solve()
```

### C Setup
```c
#include <stdio.h>
#include <stdlib.h>

int main() {
    int n, k;
    scanf("%d\n%d", &n, &k);
    int *A = (int *)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &A[i]);
    // Solve...
    free(A);
    return 0;
}
```
---

## 11. HARD - Longest Path Graph
**Problem Statement:**
Given permutation `p` of length `n`, integer `m`. Edge `i -> j` if `p[i] < p[j]` and `|i - j| <= k`. Find minimum `k` such that the longest path has length >= `m`.

**Constraints:**
- 1 <= n <= 10^5, 1 <= m <= n

### Java Setup
```java
import java.util.*;

public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int m = sc.nextInt();
        int[] p = new int[n];
        for(int i = 0; i < n; i++) p[i] = sc.nextInt();
        // Solve...
    }
}
```

### Python Setup
```python
def solve():
    n = int(input())
    m = int(input())
    p = [int(input()) for _ in range(n)]
    # Solve...

if __name__ == '__main__':
    solve()
```

### C Setup
```c
#include <stdio.h>
#include <stdlib.h>

int main() {
    int n, m;
    scanf("%d\n%d", &n, &m);
    int *p = (int *)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &p[i]);
    // Solve...
    free(p);
    return 0;
}
```
---

## 12. HARD - Chest Game
**Problem Statement:**
`N` soldiers, `N` chests (values `Bonus`). `A[i]` is power. Find total XP over N rounds. Round `i`: find first soldier `R` to right with power a multiple of `A[i]`. If found, Bob picks a chest in `[i, R]` with max bonus. Add to XP.

**Constraints:**
- 1 <= N <= 10^5, 1 <= A[i], Bonus[i] <= 10^5

### Java Setup
```java
import java.util.*;

public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] A = new int[n];
        for(int i = 0; i < n; i++) A[i] = sc.nextInt();
        int[] Bonus = new int[n];
        for(int i = 0; i < n; i++) Bonus[i] = sc.nextInt();
        // Solve...
    }
}
```

### Python Setup
```python
def solve():
    n = int(input())
    A = [int(input()) for _ in range(n)]
    Bonus = [int(input()) for _ in range(n)]
    # Solve...

if __name__ == '__main__':
    solve()
```

### C Setup
```c
#include <stdio.h>
#include <stdlib.h>

int main() {
    int n;
    scanf("%d", &n);
    int *A = (int *)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &A[i]);
    int *Bonus = (int *)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &Bonus[i]);
    // Solve...
    free(A);
    free(Bonus);
    return 0;
}
```
---

## 13. HARD - Array Frequencies
**Problem Statement:**
Array A length N. Find pairs (i, j) where 1 <= i < j <= N that satisfy: 
`freq(1, i, A[i]) + freq(j, N, A[j]) <= floor(distinct(1, i)/2) + floor(distinct(j, N)/2)`

**Constraints:**
- 1 <= N <= 10^5, 1 <= A[i] <= 10^9

### Java Setup
```java
import java.util.*;

public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] A = new int[n];
        for(int i = 0; i < n; i++) A[i] = sc.nextInt();
        // Solve...
    }
}
```

### Python Setup
```python
def solve():
    n = int(input())
    A = [int(input()) for _ in range(n)]
    # Solve...

if __name__ == '__main__':
    solve()
```

### C Setup
```c
#include <stdio.h>
#include <stdlib.h>

int main() {
    int n;
    scanf("%d", &n);
    int *A = (int *)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &A[i]);
    // Solve...
    free(A);
    return 0;
}
```
---

## 14. HARD - Tree Intersection
**Problem Statement:**
Tree N nodes, parent `P[i]`. Two rootings `A` and `B`. Beauty of `(U, V)` = overlap size of subtree `U` (rooted at `A`) and subtree `V` (rooted at `B`). Queries `(U, V)`. `K` is previous answer. Next query `U = (U+K)%N+1`, `V = (V+K)%N+1`. Output sum of queries modulo 10^9+7.

**Constraints:**
- 1 <= N, Q <= 10^5

### Java Setup
```java
import java.util.*;

public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int a = sc.nextInt();
        int b = sc.nextInt();
        int[] p = new int[n];
        for(int i = 0; i < n; i++) p[i] = sc.nextInt();
        int q = sc.nextInt();
        int cols = sc.nextInt();
        // Read and process queries...
    }
}
```

### Python Setup
```python
def solve():
    n = int(input())
    a = int(input())
    b = int(input())
    p = [int(input()) for _ in range(n)]
    q = int(input())
    cols = int(input())
    # Read and process queries...

if __name__ == '__main__':
    solve()
```

### C Setup
```c
#include <stdio.h>
#include <stdlib.h>

int main() {
    int n, a, b;
    scanf("%d\n%d\n%d", &n, &a, &b);
    int *p = (int *)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &p[i]);
    int q, cols;
    scanf("%d\n%d", &q, &cols);
    // Read and process queries...
    free(p);
    return 0;
}
```
