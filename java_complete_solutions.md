# Java Zero to Hero: Solutions (1-40)

### 1. Print 'Hello World'
```java
public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}
```

### 2. Swap two numbers without using a third variable
```java
public class Main {
    public static void main(String[] args) {
        int a = 5;
        int b = 10;
        a = a + b;
        b = a - b;
        a = a - b;
        System.out.println("a: " + a + ", b: " + b);
    }
}
```

### 3. Check if a number is even or odd
```java
import java.util.Scanner;
public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        if (n % 2 == 0) System.out.println("Even");
        else System.out.println("Odd");
    }
}
```

### 4. Find the largest of three numbers
```java
import java.util.Scanner;
public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int a = sc.nextInt();
        int b = sc.nextInt();
        int c = sc.nextInt();
        System.out.println(Math.max(a, Math.max(b, c)));
    }
}
```

### 5. Check if a number is positive, negative, or zero
```java
import java.util.Scanner;
public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        if (n > 0) System.out.println("Positive");
        else if (n < 0) System.out.println("Negative");
        else System.out.println("Zero");
    }
}
```

### 6. Calculate the factorial of a number
```java
import java.util.Scanner;
public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long f = 1;
        for (int i = 1; i <= n; i++) f *= i;
        System.out.println(f);
    }
}
```

### 7. Generate the Fibonacci series
```java
import java.util.Scanner;
public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int a = 0, b = 1;
        for (int i = 0; i < n; i++) {
            System.out.print(a + " ");
            int next = a + b;
            a = b;
            b = next;
        }
    }
}
```

### 8. Reverse a number
```java
import java.util.Scanner;
public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int rev = 0;
        while (n != 0) {
            rev = rev * 10 + (n % 10);
            n /= 10;
        }
        System.out.println(rev);
    }
}
```

### 9. Check if a number is a palindrome
```java
import java.util.Scanner;
public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int original = n, rev = 0;
        if (n < 0) {
            System.out.println("false");
            return;
        }
        while (n != 0) {
            rev = rev * 10 + (n % 10);
            n /= 10;
        }
        System.out.println(original == rev);
    }
}
```

### 10. Sum of digits of a number
```java
import java.util.Scanner;
public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = Math.abs(sc.nextInt());
        int sum = 0;
        while (n > 0) {
            sum += n % 10;
            n /= 10;
        }
        System.out.println(sum);
    }
}
```

### 11. Find the LCM of two numbers
```java
import java.util.Scanner;
public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int a = sc.nextInt();
        int b = sc.nextInt();
        int max = Math.max(a, b);
        while (true) {
            if (max % a == 0 && max % b == 0) {
                System.out.println(max);
                break;
            }
            max++;
        }
    }
}
```

### 12. Find the GCD (HCF) of two numbers
```java
import java.util.Scanner;
public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int a = sc.nextInt();
        int b = sc.nextInt();
        while (b != 0) {
            int temp = b;
            b = a % b;
            a = temp;
        }
        System.out.println(a);
    }
}
```

### 13. LCM using GCD
```java
import java.util.Scanner;
public class Main {
    public static int gcd(int a, int b) {
        if (b == 0) return a;
        return gcd(b, a % b);
    }
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int a = sc.nextInt();
        int b = sc.nextInt();
        System.out.println((a * b) / gcd(a, b));
    }
}
```

### 14. Count number of digits in an integer
```java
import java.util.Scanner;
public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = Math.abs(sc.nextInt());
        int count = n == 0 ? 1 : 0;
        while (n > 0) {
            count++;
            n /= 10;
        }
        System.out.println(count);
    }
}
```

### 15. Sum of digits of a number
```java
import java.util.Scanner;
public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = Math.abs(sc.nextInt());
        int sum = 0;
        while (n > 0) {
            sum += n % 10;
            n /= 10;
        }
        System.out.println(sum);
    }
}
```

### 16. Check if a number is an Armstrong number
```java
import java.util.Scanner;
public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int original = n;
        int sum = 0;
        int digits = String.valueOf(n).length();
        while (n > 0) {
            int d = n % 10;
            sum += Math.pow(d, digits);
            n /= 10;
        }
        System.out.println(sum == original);
    }
}
```

### 17. Check if a number is a perfect number
```java
import java.util.Scanner;
public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        if (n <= 1) {
            System.out.println("false");
            return;
        }
        int sum = 1;
        for (int i = 2; i <= Math.sqrt(n); i++) {
            if (n % i == 0) {
                sum += i;
                if (i != n / i) sum += (n / i);
            }
        }
        System.out.println(sum == n);
    }
}
```

### 18. Generate multiplication tables
```java
import java.util.Scanner;
public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        for (int i = 1; i <= 10; i++) {
            System.out.println(n + " * " + i + " = " + (n * i));
        }
    }
}
```

### 19. Number Pyramid
```java
import java.util.Scanner;
public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        for (int i = 1; i <= n; i++) {
            for (int j = 1; j <= i; j++) {
                System.out.print(j + " ");
            }
            System.out.println();
        }
    }
}
```

### 20. Star Patterns
```java
import java.util.Scanner;
public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        for (int i = 1; i <= n; i++) {
            for (int j = 1; j <= i; j++) {
                System.out.print("* ");
            }
            System.out.println();
        }
    }
}
```

---

## 2. Arrays

### 21. Find the largest element in an array
```java
public class Main {
    public static void main(String[] args) {
        int[] arr = {10, 20, 5, 45, 2};
        int max = arr[0];
        for (int num : arr) {
            if (num > max) max = num;
        }
        System.out.println(max);
    }
}
```

### 22. Find the smallest element in an array
```java
public class Main {
    public static void main(String[] args) {
        int[] arr = {10, 20, 5, 45, 2};
        int min = arr[0];
        for (int num : arr) {
            if (num < min) min = num;
        }
        System.out.println(min);
    }
}
```

### 23. Find the second largest element
```java
public class Main {
    public static void main(String[] args) {
        int[] arr = {10, 20, 5, 45, 2};
        int largest = Integer.MIN_VALUE, second = Integer.MIN_VALUE;
        for (int num : arr) {
            if (num > largest) {
                second = largest;
                largest = num;
            } else if (num > second && num != largest) {
                second = num;
            }
        }
        System.out.println(second);
    }
}
```

### 24. Find duplicates in an array
```java
import java.util.HashSet;
public class Main {
    public static void main(String[] args) {
        int[] arr = {1, 2, 3, 2, 4, 1};
        HashSet<Integer> seen = new HashSet<>();
        HashSet<Integer> duplicates = new HashSet<>();
        for (int num : arr) {
            if (!seen.add(num)) {
                duplicates.add(num);
            }
        }
        for (int num : duplicates) System.out.print(num + " ");
    }
}
```

### 25. Remove duplicates from a sorted array
```java
public class Main {
    public static void main(String[] args) {
        int[] arr = {1, 1, 2, 2, 3, 4, 4};
        if (arr.length == 0) return;
        int i = 0;
        for (int j = 1; j < arr.length; j++) {
            if (arr[j] != arr[i]) {
                i++;
                arr[i] = arr[j];
            }
        }
        for (int k = 0; k <= i; k++) System.out.print(arr[k] + " ");
    }
}
```

### 26. Reverse an array
```java
public class Main {
    public static void main(String[] args) {
        int[] arr = {1, 2, 3, 4, 5};
        for (int i = 0, j = arr.length - 1; i < j; i++, j--) {
            int temp = arr[i];
            arr[i] = arr[j];
            arr[j] = temp;
        }
        for (int num : arr) System.out.print(num + " ");
    }
}
```

### 27. Rotate an array left by one
```java
public class Main {
    public static void main(String[] args) {
        int[] arr = {1, 2, 3, 4, 5};
        int first = arr[0];
        for (int i = 0; i < arr.length - 1; i++) {
            arr[i] = arr[i + 1];
        }
        arr[arr.length - 1] = first;
        for (int num : arr) System.out.print(num + " ");
    }
}
```

### 28. Rotate an array right by K steps
```java
public class Main {
    public static void reverse(int[] arr, int start, int end) {
        while (start < end) {
            int temp = arr[start];
            arr[start++] = arr[end];
            arr[end--] = temp;
        }
    }
    public static void main(String[] args) {
        int[] arr = {1, 2, 3, 4, 5};
        int k = 2 % arr.length;
        reverse(arr, 0, arr.length - 1);
        reverse(arr, 0, k - 1);
        reverse(arr, k, arr.length - 1);
        for (int num : arr) System.out.print(num + " ");
    }
}
```

### 29. Merge two sorted arrays
```java
public class Main {
    public static void main(String[] args) {
        int[] arr1 = {1, 3, 5};
        int[] arr2 = {2, 4, 6};
        int[] merged = new int[arr1.length + arr2.length];
        int i = 0, j = 0, k = 0;
        while (i < arr1.length && j < arr2.length) {
            if (arr1[i] <= arr2[j]) merged[k++] = arr1[i++];
            else merged[k++] = arr2[j++];
        }
        while (i < arr1.length) merged[k++] = arr1[i++];
        while (j < arr2.length) merged[k++] = arr2[j++];
        for (int num : merged) System.out.print(num + " ");
    }
}
```

### 30. Sort an array (Bubble Sort)
```java
public class Main {
    public static void main(String[] args) {
        int[] arr = {64, 34, 25, 12, 22, 11, 90};
        for (int i = 0; i < arr.length - 1; i++) {
            for (int j = 0; j < arr.length - i - 1; j++) {
                if (arr[j] > arr[j + 1]) {
                    int temp = arr[j];
                    arr[j] = arr[j+1];
                    arr[j+1] = temp;
                }
            }
        }
        for (int num : arr) System.out.print(num + " ");
    }
}
```

### 31. Find missing number
```java
public class Main {
    public static void main(String[] args) {
        int[] arr = {1, 2, 4, 5, 6};
        int n = arr.length + 1;
        int sum = n * (n + 1) / 2;
        for (int num : arr) sum -= num;
        System.out.println(sum);
    }
}
```

### 32. Find common elements between arrays
```java
import java.util.HashSet;
public class Main {
    public static void main(String[] args) {
        int[] arr1 = {1, 2, 3};
        int[] arr2 = {2, 3, 4};
        HashSet<Integer> set = new HashSet<>();
        for (int i : arr1) set.add(i);
        for (int j : arr2) {
            if (set.contains(j)) {
                System.out.print(j + " ");
                set.remove(j);
            }
        }
    }
}
```

### 33. Find intersection of arrays
```java
import java.util.Arrays;
public class Main {
    public static void main(String[] args) {
        int[] arr1 = {1, 2, 2, 3};
        int[] arr2 = {2, 2, 4};
        Arrays.sort(arr1);
        Arrays.sort(arr2);
        int i = 0, j = 0;
        while (i < arr1.length && j < arr2.length) {
            if (arr1[i] < arr2[j]) i++;
            else if (arr2[j] < arr1[i]) j++;
            else {
                System.out.print(arr1[i] + " ");
                i++;
                j++;
            }
        }
    }
}
```

### 34. Find union of arrays
```java
import java.util.HashSet;
public class Main {
    public static void main(String[] args) {
        int[] arr1 = {1, 2, 3};
        int[] arr2 = {3, 4, 5};
        HashSet<Integer> set = new HashSet<>();
        for (int num : arr1) set.add(num);
        for (int num : arr2) set.add(num);
        for (int num : set) System.out.print(num + " ");
    }
}
```

### 35. Move all zeros to the end
```java
public class Main {
    public static void main(String[] args) {
        int[] arr = {0, 1, 0, 3, 12};
        int index = 0;
        for (int i = 0; i < arr.length; i++) {
            if (arr[i] != 0) {
                int temp = arr[index];
                arr[index] = arr[i];
                arr[i] = temp;
                index++;
            }
        }
        for (int num : arr) System.out.print(num + " ");
    }
}
```

### 36. Maximum subarray sum (Kadane's)
```java
public class Main {
    public static void main(String[] args) {
        int[] arr = {-2, 1, -3, 4, -1, 2, 1, -5, 4};
        int maxSoFar = arr[0], currentMax = arr[0];
        for (int i = 1; i < arr.length; i++) {
            currentMax = Math.max(arr[i], currentMax + arr[i]);
            maxSoFar = Math.max(maxSoFar, currentMax);
        }
        System.out.println(maxSoFar);
    }
}
```

### 37. Find pair with a given sum
```java
import java.util.HashSet;
public class Main {
    public static void main(String[] args) {
        int[] arr = {1, 5, 7, -1, 5};
        int target = 6;
        HashSet<Integer> set = new HashSet<>();
        for (int num : arr) {
            if (set.contains(target - num)) {
                System.out.println(num + ", " + (target - num));
            }
            set.add(num);
        }
    }
}
```

### 38. Find triplet with a given sum
```java
import java.util.Arrays;
public class Main {
    public static void main(String[] args) {
        int[] arr = {12, 3, 4, 1, 6, 9};
        int target = 24;
        Arrays.sort(arr);
        for (int i = 0; i < arr.length - 2; i++) {
            int l = i + 1, r = arr.length - 1;
            while (l < r) {
                if (arr[i] + arr[l] + arr[r] == target) {
                    System.out.println(arr[i] + ", " + arr[l] + ", " + arr[r]);
                    return;
                }
                else if (arr[i] + arr[l] + arr[r] < target) l++;
                else r--;
            }
        }
    }
}
```

### 39. Find equilibrium index
```java
public class Main {
    public static void main(String[] args) {
        int[] arr = {-7, 1, 5, 2, -4, 3, 0};
        int total = 0, left = 0;
        for (int num : arr) total += num;
        for (int i = 0; i < arr.length; i++) {
            total -= arr[i];
            if (left == total) {
                System.out.println(i);
                return;
            }
            left += arr[i];
        }
    }
}
```

### 40. Find frequency of elements
```java
import java.util.HashMap;
public class Main {
    public static void main(String[] args) {
        int[] arr = {10, 20, 20, 10, 10, 20, 5, 20};
        HashMap<Integer, Integer> map = new HashMap<>();
        for (int num : arr) {
            map.put(num, map.getOrDefault(num, 0) + 1);
        }
        for (int k : map.keySet()) {
            System.out.println(k + ": " + map.get(k));
        }
    }
}
```

### 41. Count even and odd numbers in array
```java
public class Main {
    public static void main(String[] args) {
        int[] arr = {1, 2, 3, 4, 5, 6};
        int even = 0, odd = 0;
        for (int num : arr) {
            if (num % 2 == 0) even++;
            else odd++;
        }
        System.out.println("Even: " + even + ", Odd: " + odd);
    }
}
```

### 42. Find majority element
```java
public class Main {
    public static void main(String[] args) {
        int[] arr = {3, 3, 4, 2, 4, 4, 2, 4, 4};
        int candidate = -1, count = 0;
        for (int num : arr) {
            if (count == 0) {
                candidate = num;
                count = 1;
            } else if (num == candidate) {
                count++;
            } else {
                count--;
            }
        }
        System.out.println(candidate);
    }
}
```

### 43. Rearrange positive and negative numbers
```java
public class Main {
    public static void main(String[] args) {
        int[] arr = {-1, 2, -3, 4, 5, -6, 7, 8, -9};
        int i = -1;
        for (int j = 0; j < arr.length; j++) {
            if (arr[j] < 0) {
                i++;
                int temp = arr[i];
                arr[i] = arr[j];
                arr[j] = temp;
            }
        }
        int pos = i + 1, neg = 0;
        while (pos < arr.length && neg < pos && arr[neg] < 0) {
            int temp = arr[neg];
            arr[neg] = arr[pos];
            arr[pos] = temp;
            pos++;
            neg += 2;
        }
        for (int num : arr) System.out.print(num + " ");
    }
}
```

### 44. Find leaders in an array
```java
public class Main {
    public static void main(String[] args) {
        int[] arr = {16, 17, 4, 3, 5, 2};
        int max = arr[arr.length - 1];
        System.out.print(max + " ");
        for (int i = arr.length - 2; i >= 0; i--) {
            if (arr[i] > max) {
                max = arr[i];
                System.out.print(max + " ");
            }
        }
    }
}
```

### 45. Find longest consecutive sequence
```java
import java.util.HashSet;
public class Main {
    public static void main(String[] args) {
        int[] arr = {100, 4, 200, 1, 3, 2};
        HashSet<Integer> set = new HashSet<>();
        for (int num : arr) set.add(num);
        int longest = 0;
        for (int num : set) {
            if (!set.contains(num - 1)) {
                int currNum = num;
                int currentStreak = 1;
                while (set.contains(currNum + 1)) {
                    currNum++;
                    currentStreak++;
                }
                longest = Math.max(longest, currentStreak);
            }
        }
        System.out.println(longest);
    }
}
```

---

## 3. Strings

### 46. Reverse a string
```java
public class Main {
    public static void main(String[] args) {
        String s = "hello";
        StringBuilder sb = new StringBuilder(s);
        System.out.println(sb.reverse().toString());
    }
}
```

### 47. Check if a string is a palindrome
```java
public class Main {
    public static void main(String[] args) {
        String s = "radar";
        String rev = new StringBuilder(s).reverse().toString();
        System.out.println(s.equals(rev));
    }
}
```

### 48. Count vowels and consonants
```java
public class Main {
    public static void main(String[] args) {
        String s = "hello world".toLowerCase();
        int v = 0, c = 0;
        for (char ch : s.toCharArray()) {
            if (ch >= 'a' && ch <= 'z') {
                if (ch == 'a' || ch == 'e' || ch == 'i' || ch == 'o' || ch == 'u') v++;
                else c++;
            }
        }
        System.out.println("Vowels: " + v + ", Consonants: " + c);
    }
}
```

### 49. Count words
```java
public class Main {
    public static void main(String[] args) {
        String s = "hello world this is java";
        if (s == null || s.isEmpty()) System.out.println(0);
        else System.out.println(s.trim().split("\\s+").length);
    }
}
```

### 50. Remove whitespace
```java
public class Main {
    public static void main(String[] args) {
        String s = " h e l l o ";
        System.out.println(s.replaceAll("\\s+", ""));
    }
}
```

### 51. Remove duplicate characters
```java
import java.util.LinkedHashSet;
public class Main {
    public static void main(String[] args) {
        String s = "programming";
        LinkedHashSet<Character> set = new LinkedHashSet<>();
        for (char ch : s.toCharArray()) set.add(ch);
        StringBuilder sb = new StringBuilder();
        for (char ch : set) sb.append(ch);
        System.out.println(sb.toString());
    }
}
```

### 52. Find duplicate characters
```java
import java.util.HashMap;
public class Main {
    public static void main(String[] args) {
        String s = "programming";
        HashMap<Character, Integer> map = new HashMap<>();
        for (char ch : s.toCharArray()) map.put(ch, map.getOrDefault(ch, 0) + 1);
        for (char k : map.keySet()) {
            if (map.get(k) > 1) System.out.print(k + " ");
        }
    }
}
```

### 53. Check if anagrams
```java
import java.util.Arrays;
public class Main {
    public static void main(String[] args) {
        String s1 = "listen", s2 = "silent";
        char[] a1 = s1.toCharArray();
        char[] a2 = s2.toCharArray();
        Arrays.sort(a1);
        Arrays.sort(a2);
        System.out.println(Arrays.equals(a1, a2));
    }
}
```

### 54. First non-repeated character
```java
import java.util.LinkedHashMap;
public class Main {
    public static void main(String[] args) {
        String s = "swiss";
        LinkedHashMap<Character, Integer> map = new LinkedHashMap<>();
        for (char ch : s.toCharArray()) map.put(ch, map.getOrDefault(ch, 0) + 1);
        for (char k : map.keySet()) {
            if (map.get(k) == 1) {
                System.out.println(k);
                break;
            }
        }
    }
}
```

### 55. First repeated character
```java
import java.util.HashSet;
public class Main {
    public static void main(String[] args) {
        String s = "swiss";
        HashSet<Character> set = new HashSet<>();
        for (char ch : s.toCharArray()) {
            if (!set.add(ch)) {
                System.out.println(ch);
                break;
            }
        }
    }
}
```

### 56. Longest word in string
```java
public class Main {
    public static void main(String[] args) {
        String s = "find the longest word here";
        String longest = "";
        for (String word : s.split("\\s+")) {
            if (word.length() > longest.length()) longest = word;
        }
        System.out.println(longest);
    }
}
```

### 57. Count character frequency
```java
import java.util.HashMap;
public class Main {
    public static void main(String[] args) {
        String s = "hello";
        HashMap<Character, Integer> map = new HashMap<>();
        for (char ch : s.toCharArray()) map.put(ch, map.getOrDefault(ch, 0) + 1);
        for (char k : map.keySet()) System.out.println(k + ":" + map.get(k));
    }
}
```

### 58. Compress string
```java
public class Main {
    public static void main(String[] args) {
        String s = "aabcccccaaa";
        StringBuilder sb = new StringBuilder();
        int count = 1;
        for (int i = 0; i < s.length(); i++) {
            if (i + 1 < s.length() && s.charAt(i) == s.charAt(i + 1)) count++;
            else {
                sb.append(s.charAt(i)).append(count);
                count = 1;
            }
        }
        System.out.println(sb.length() < s.length() ? sb.toString() : s);
    }
}
```

### 59. Reverse words in sentence
```java
public class Main {
    public static void main(String[] args) {
        String s = "hello world from java";
        String[] words = s.split("\\s+");
        StringBuilder sb = new StringBuilder();
        for (int i = words.length - 1; i >= 0; i--) {
            sb.append(words[i]).append(" ");
        }
        System.out.println(sb.toString().trim());
    }
}
```

### 60. Check rotation
```java
public class Main {
    public static void main(String[] args) {
        String s1 = "waterbottle", s2 = "erbottlewat";
        if (s1.length() == s2.length() && s1.length() > 0) {
            String s1s1 = s1 + s1;
            System.out.println(s1s1.contains(s2));
        } else {
            System.out.println(false);
        }
    }
}
```

### 61. Lowercase to uppercase
```java
public class Main {
    public static void main(String[] args) {
        String s = "hello";
        System.out.println(s.toUpperCase());
    }
}
```

### 62. Find all substrings
```java
public class Main {
    public static void main(String[] args) {
        String s = "abc";
        for (int i = 0; i < s.length(); i++) {
            for (int j = i + 1; j <= s.length(); j++) {
                System.out.println(s.substring(i, j));
            }
        }
    }
}
```

### 63. Longest common prefix
```java
public class Main {
    public static void main(String[] args) {
        String[] arr = {"flower", "flow", "flight"};
        if (arr.length == 0) return;
        String prefix = arr[0];
        for (int i = 1; i < arr.length; i++) {
            while (arr[i].indexOf(prefix) != 0) {
                prefix = prefix.substring(0, prefix.length() - 1);
            }
        }
        System.out.println(prefix);
    }
}
```

### 64. Validate parentheses
```java
import java.util.Stack;
public class Main {
    public static void main(String[] args) {
        String s = "()[]{}";
        Stack<Character> stack = new Stack<>();
        boolean valid = true;
        for (char ch : s.toCharArray()) {
            if (ch == '(' || ch == '{' || ch == '[') stack.push(ch);
            else if (stack.isEmpty()) valid = false;
            else {
                char top = stack.pop();
                if (ch == ')' && top != '(') valid = false;
                if (ch == '}' && top != '{') valid = false;
                if (ch == ']' && top != '[') valid = false;
            }
        }
        System.out.println(valid && stack.isEmpty());
    }
}
```

### 65. Remove special characters
```java
public class Main {
    public static void main(String[] args) {
        String s = "a!b@c#d$1%2^";
        System.out.println(s.replaceAll("[^a-zA-Z0-9]", ""));
    }
}
```

### 66. Longest palindrome substring
```java
public class Main {
    public static void main(String[] args) {
        String s = "babad";
        String max = "";
        for (int i = 0; i < s.length(); i++) {
            for (int j = i + 1; j <= s.length(); j++) {
                String sub = s.substring(i, j);
                if (sub.equals(new StringBuilder(sub).reverse().toString()) && sub.length() > max.length()) {
                    max = sub;
                }
            }
        }
        System.out.println(max);
    }
}
```

### 67. Contains only digits
```java
public class Main {
    public static void main(String[] args) {
        String s = "12345a";
        System.out.println(s.matches("\\d+"));
    }
}
```

### 68. Most frequent character
```java
public class Main {
    public static void main(String[] args) {
        String s = "hello";
        int[] count = new int[256];
        for (char ch : s.toCharArray()) count[ch]++;
        char maxChar = ' ';
        int max = 0;
        for (int i = 0; i < 256; i++) {
            if (count[i] > max) {
                max = count[i];
                maxChar = (char) i;
            }
        }
        System.out.println(maxChar);
    }
}
```

### 69. Replace spaces with %20
```java
public class Main {
    public static void main(String[] args) {
        String s = "Mr John Smith";
        System.out.println(s.replaceAll(" ", "%20"));
    }
}
```

### 70. Check if isomorphic
```java
import java.util.HashMap;
public class Main {
    public static void main(String[] args) {
        String s = "egg", t = "add";
        if (s.length() != t.length()) {
            System.out.println(false);
            return;
        }
        HashMap<Character, Character> map = new HashMap<>();
        boolean iso = true;
        for (int i = 0; i < s.length(); i++) {
            char sc = s.charAt(i), tc = t.charAt(i);
            if (map.containsKey(sc)) {
                if (map.get(sc) != tc) iso = false;
            } else {
                if (map.containsValue(tc)) iso = false;
                else map.put(sc, tc);
            }
        }
        System.out.println(iso);
    }
}
```

---

## 4. Linked List

### 71. Create a singly linked list
```java
class Node {
    int data;
    Node next;
    Node(int d) { data = d; next = null; }
}
public class Main {
    public static void main(String[] args) {
        Node head = new Node(1);
        head.next = new Node(2);
        head.next.next = new Node(3);
        Node curr = head;
        while (curr != null) {
            System.out.print(curr.data + " ");
            curr = curr.next;
        }
    }
}
```

### 72. Reverse a linked list
```java
class Node { int data; Node next; Node(int d) { data = d; } }
public class Main {
    public static void main(String[] args) {
        Node head = new Node(1); head.next = new Node(2); head.next.next = new Node(3);
        Node prev = null, curr = head, next = null;
        while (curr != null) {
            next = curr.next;
            curr.next = prev;
            prev = curr;
            curr = next;
        }
        head = prev;
        while (head != null) { System.out.print(head.data + " "); head = head.next; }
    }
}
```

### 73. Detect a loop
```java
class Node { int data; Node next; Node(int d) { data = d; } }
public class Main {
    public static void main(String[] args) {
        Node head = new Node(1); head.next = new Node(2); head.next.next = new Node(3);
        head.next.next.next = head.next; // Create loop
        Node slow = head, fast = head;
        boolean hasLoop = false;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
            if (slow == fast) { hasLoop = true; break; }
        }
        System.out.println(hasLoop);
    }
}
```

### 74. Find the middle node
```java
class Node { int data; Node next; Node(int d) { data = d; } }
public class Main {
    public static void main(String[] args) {
        Node head = new Node(1); head.next = new Node(2); head.next.next = new Node(3);
        Node slow = head, fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
        }
        System.out.println(slow.data);
    }
}
```

### 75. Remove duplicates
```java
class Node { int data; Node next; Node(int d) { data = d; } }
public class Main {
    public static void main(String[] args) {
        Node head = new Node(1); head.next = new Node(1); head.next.next = new Node(2);
        Node curr = head;
        while (curr != null && curr.next != null) {
            if (curr.data == curr.next.data) curr.next = curr.next.next;
            else curr = curr.next;
        }
        while (head != null) { System.out.print(head.data + " "); head = head.next; }
    }
}
```

### 76. Merge two sorted linked lists
```java
class Node { int data; Node next; Node(int d) { data = d; } }
public class Main {
    public static void main(String[] args) {
        Node l1 = new Node(1); l1.next = new Node(3);
        Node l2 = new Node(2); l2.next = new Node(4);
        Node dummy = new Node(0);
        Node tail = dummy;
        while (l1 != null && l2 != null) {
            if (l1.data < l2.data) { tail.next = l1; l1 = l1.next; }
            else { tail.next = l2; l2 = l2.next; }
            tail = tail.next;
        }
        tail.next = (l1 != null) ? l1 : l2;
        Node curr = dummy.next;
        while (curr != null) { System.out.print(curr.data + " "); curr = curr.next; }
    }
}
```

### 77. Delete a node without the head pointer
```java
class Node { int data; Node next; Node(int d) { data = d; } }
public class Main {
    public static void main(String[] args) {
        Node head = new Node(1); Node n2 = new Node(2); Node n3 = new Node(3);
        head.next = n2; n2.next = n3;
        // Delete n2
        n2.data = n2.next.data;
        n2.next = n2.next.next;
        Node curr = head;
        while (curr != null) { System.out.print(curr.data + " "); curr = curr.next; }
    }
}
```

### 78. Find the Nth node from the end
```java
class Node { int data; Node next; Node(int d) { data = d; } }
public class Main {
    public static void main(String[] args) {
        Node head = new Node(1); head.next = new Node(2); head.next.next = new Node(3);
        int n = 2;
        Node first = head, second = head;
        for (int i = 0; i < n; i++) first = first.next;
        while (first != null) { first = first.next; second = second.next; }
        System.out.println(second.data);
    }
}
```

### 79. Check if a linked list is a palindrome
```java
class Node { int data; Node next; Node(int d) { data = d; } }
public class Main {
    public static void main(String[] args) {
        Node head = new Node(1); head.next = new Node(2); head.next.next = new Node(1);
        Node slow = head, fast = head, prev = null, next = null;
        while (fast != null && fast.next != null) { fast = fast.next.next; slow = slow.next; }
        while (slow != null) { next = slow.next; slow.next = prev; prev = slow; slow = next; }
        boolean pal = true;
        Node p1 = head, p2 = prev;
        while (p2 != null) { if (p1.data != p2.data) pal = false; p1 = p1.next; p2 = p2.next; }
        System.out.println(pal);
    }
}
```

### 80. Reverse in groups of K
```java
class Node { int data; Node next; Node(int d) { data = d; } }
public class Main {
    public static Node reverseK(Node head, int k) {
        Node curr = head, prev = null, next = null;
        int count = 0;
        while (curr != null && count < k) { next = curr.next; curr.next = prev; prev = curr; curr = next; count++; }
        if (next != null) head.next = reverseK(next, k);
        return prev;
    }
    public static void main(String[] args) {
        Node head = new Node(1); head.next = new Node(2); head.next.next = new Node(3); head.next.next.next = new Node(4);
        head = reverseK(head, 2);
        while (head != null) { System.out.print(head.data + " "); head = head.next; }
    }
}
```

### 81. Find the intersection point
```java
class Node { int data; Node next; Node(int d) { data = d; } }
public class Main {
    public static void main(String[] args) {
        Node com = new Node(3); com.next = new Node(4);
        Node h1 = new Node(1); h1.next = com;
        Node h2 = new Node(2); h2.next = com;
        Node p1 = h1, p2 = h2;
        while (p1 != p2) {
            p1 = (p1 == null) ? h2 : p1.next;
            p2 = (p2 == null) ? h1 : p2.next;
        }
        System.out.println(p1 != null ? p1.data : "null");
    }
}
```

### 82. Detect and remove a cycle
```java
class Node { int data; Node next; Node(int d) { data = d; } }
public class Main {
    public static void main(String[] args) {
        Node head = new Node(1); Node n2 = new Node(2); Node n3 = new Node(3);
        head.next = n2; n2.next = n3; n3.next = n2;
        Node slow = head, fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next; fast = fast.next.next;
            if (slow == fast) break;
        }
        if (slow == fast) {
            slow = head;
            while (slow.next != fast.next) { slow = slow.next; fast = fast.next; }
            fast.next = null;
        }
        while (head != null) { System.out.print(head.data + " "); head = head.next; }
    }
}
```

### 83. Flatten a linked list
```java
class Node { int data; Node next; Node bottom; Node(int d) { data = d; } }
public class Main {
    public static Node merge(Node a, Node b) {
        if (a == null) return b; if (b == null) return a;
        Node res;
        if (a.data < b.data) { res = a; res.bottom = merge(a.bottom, b); }
        else { res = b; res.bottom = merge(a, b.bottom); }
        return res;
    }
    public static Node flatten(Node root) {
        if (root == null || root.next == null) return root;
        return merge(root, flatten(root.next));
    }
    public static void main(String[] args) {
        Node head = new Node(5); head.bottom = new Node(7);
        head.next = new Node(10); head.next.bottom = new Node(20);
        head = flatten(head);
        while (head != null) { System.out.print(head.data + " "); head = head.bottom; }
    }
}
```

### 84. Sort a linked list
```java
class Node { int data; Node next; Node(int d) { data = d; } }
public class Main {
    public static Node merge(Node l1, Node l2) {
        if (l1 == null) return l2; if (l2 == null) return l1;
        if (l1.data < l2.data) { l1.next = merge(l1.next, l2); return l1; }
        else { l2.next = merge(l1, l2.next); return l2; }
    }
    public static Node mergeSort(Node head) {
        if (head == null || head.next == null) return head;
        Node slow = head, fast = head, prev = null;
        while (fast != null && fast.next != null) { prev = slow; slow = slow.next; fast = fast.next.next; }
        prev.next = null;
        return merge(mergeSort(head), mergeSort(slow));
    }
    public static void main(String[] args) {
        Node head = new Node(3); head.next = new Node(1); head.next.next = new Node(2);
        head = mergeSort(head);
        while (head != null) { System.out.print(head.data + " "); head = head.next; }
    }
}
```

### 85. Clone a linked list with random pointers
```java
class Node { int data; Node next, random; Node(int d) { data = d; } }
public class Main {
    public static void main(String[] args) {
        Node head = new Node(1); head.next = new Node(2); head.random = head.next; head.next.random = head;
        Node curr = head;
        while (curr != null) { Node temp = curr.next; curr.next = new Node(curr.data); curr.next.next = temp; curr = temp; }
        curr = head;
        while (curr != null) { if (curr.random != null) curr.next.random = curr.random.next; curr = curr.next.next; }
        curr = head; Node dummy = new Node(0), tail = dummy;
        while (curr != null) { tail.next = curr.next; tail = tail.next; curr.next = curr.next.next; curr = curr.next; }
        Node clone = dummy.next;
        while (clone != null) { System.out.print(clone.data + " "); clone = clone.next; }
    }
}
```
