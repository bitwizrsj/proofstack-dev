import { buildJavaQuestions, type JavaQuestionSeed } from "./helpers";
import type { ZeroToHeroQuestion } from "../zeroToHeroJava";

// ── Module 1: Java Fundamentals & I/O (1–20) ──
const MODULE_1_SEEDS: JavaQuestionSeed[] = [
  {
    title: "Print 'Hello, World!'",
    diff: "easy",
    desc: "Write a Java program that prints `Hello, World!` to standard output.",
    expected: "Print exactly `Hello, World!`.",
    inputStyle: "none",
    tests: [{ input: "", expectedOutput: "Hello, World!" }],
    hints: ["Use `System.out.println(\"Hello, World!\");` inside `main`."],
  },
  {
    title: "Formatted Greeting with Name",
    diff: "easy",
    desc: "Read a person's full name from a single line of stdin and print `Welcome, <name>!`.",
    expected: "Read one line and print `Welcome, <name>!`.",
    inputStyle: "line",
    tests: [
      { input: "Aarav Sharma", expectedOutput: "Welcome, Aarav Sharma!" },
      { input: "Maya", expectedOutput: "Welcome, Maya!" },
    ],
    hints: ["Use `sc.nextLine()` to read spaces in the full name."],
  },
  {
    title: "Sum and Product of Two Integers",
    diff: "easy",
    desc: "Read two integers `a` and `b` and print their sum and product on separate lines.",
    expected: "Line 1: `Sum = <a+b>`, Line 2: `Product = <a*b>`.",
    tests: [
      { input: "6 7", expectedOutput: "Sum = 13\nProduct = 42" },
      { input: "-4 5", expectedOutput: "Sum = 1\nProduct = -20" },
    ],
  },
  {
    title: "Swap Two Numbers Without Temp Variable",
    diff: "easy",
    desc: "Read integers `a` and `b`, swap them without a third temporary variable, and print `a = <a>, b = <b>`.",
    expected: "Swap `a` and `b` in-place using arithmetic or XOR and print `a = <a>, b = <b>`.",
    tests: [
      { input: "5 10", expectedOutput: "a = 10, b = 5" },
      { input: "-3 9", expectedOutput: "a = 9, b = -3" },
      { input: "0 0", expectedOutput: "a = 0, b = 0", isHidden: true },
    ],
    hints: ["Try XOR (`a ^= b; b ^= a; a ^= b;`) to also avoid arithmetic overflow."],
  },
  {
    title: "Celsius to Fahrenheit Converter",
    diff: "easy",
    desc: "Read a temperature in Celsius (`double`) and convert it to Fahrenheit (`F = C * 9 / 5 + 32`), formatted to 2 decimal places.",
    expected: "Print Fahrenheit value formatted with `%.2f`.",
    tests: [
      { input: "0", expectedOutput: "32.00" },
      { input: "37", expectedOutput: "98.60" },
      { input: "-40", expectedOutput: "-40.00", isHidden: true },
    ],
    hints: ["Use `System.out.printf(\"%.2f%n\", f);` and `9.0 / 5.0`."],
  },
  {
    title: "Area and Perimeter of a Circle",
    diff: "easy",
    desc: "Read radius `r` (`double`) and print area (`PI * r * r`) and circumference (`2 * PI * r`) using `Math.PI`, formatted to 2 decimals.",
    expected: "Line 1: `Area = <val>`, Line 2: `Perimeter = <val>`.",
    tests: [
      { input: "5", expectedOutput: "Area = 78.54\nPerimeter = 31.42" },
      { input: "1", expectedOutput: "Area = 3.14\nPerimeter = 6.28" },
    ],
  },
  {
    title: "ASCII Value of a Character",
    diff: "easy",
    desc: "Read a single non-whitespace character and print its ASCII code as an integer.",
    expected: "Print the integer ASCII code of the character.",
    tests: [
      { input: "A", expectedOutput: "65" },
      { input: "z", expectedOutput: "122" },
      { input: "0", expectedOutput: "48", isHidden: true },
    ],
    hints: ["Read token with `sc.next().charAt(0)` and cast to `(int)`."],
  },
  {
    title: "Simple Interest Calculator",
    diff: "easy",
    desc: "Read principal `P`, annual rate `R`, and time in years `T` (`double`s) and print Simple Interest `(P * R * T) / 100` to 2 decimal places.",
    expected: "Print Simple Interest formatted to 2 decimal places.",
    tests: [
      { input: "1000 5 2", expectedOutput: "100.00" },
      { input: "2500 7.5 4", expectedOutput: "750.00" },
    ],
  },
  {
    title: "Quotient and Remainder",
    diff: "easy",
    desc: "Read two positive integers `dividend` and `divisor` and print `Quotient = <q>, Remainder = <r>`.",
    expected: "Print integer division quotient and modulo remainder.",
    tests: [
      { input: "23 5", expectedOutput: "Quotient = 4, Remainder = 3" },
      { input: "100 10", expectedOutput: "Quotient = 10, Remainder = 0" },
    ],
  },
  {
    title: "Total Seconds to HH:MM:SS",
    diff: "easy",
    desc: "Read an integer `seconds` (>= 0) and convert it into `HH:MM:SS` zero-padded format.",
    expected: "Print `HH:MM:SS` using two digits for each field.",
    tests: [
      { input: "3665", expectedOutput: "01:01:05" },
      { input: "59", expectedOutput: "00:00:59" },
      { input: "86399", expectedOutput: "23:59:59", isHidden: true },
    ],
    hints: ["`System.out.printf(\"%02d:%02d:%02d%n\", h, m, s)`."],
  },
  {
    title: "Sum of Digits of a 3-Digit Number",
    diff: "easy",
    desc: "Read a positive integer `n` and print the sum of its digits.",
    expected: "Print total sum of digits.",
    tests: [
      { input: "479", expectedOutput: "20" },
      { input: "1005", expectedOutput: "6" },
    ],
  },
  {
    title: "Average of Five Numbers",
    diff: "easy",
    desc: "Read 5 numbers (`double`) and print their average formatted to 2 decimal places.",
    expected: "Print average with `%.2f`.",
    tests: [
      { input: "10 20 30 40 50", expectedOutput: "30.00" },
      { input: "1 2 3 4 5", expectedOutput: "3.00" },
    ],
  },
  {
    title: "Reverse a Three-Digit Integer",
    diff: "easy",
    desc: "Read a 3-digit integer (100–999) and print its digits reversed (ignoring leading zeros in output).",
    expected: "Print the reversed integer value.",
    tests: [
      { input: "123", expectedOutput: "321" },
      { input: "500", expectedOutput: "5" },
      { input: "908", expectedOutput: "809", isHidden: true },
    ],
  },
  {
    title: "Distance Between Two 2D Points",
    diff: "easy",
    desc: "Read `x1 y1 x2 y2` (`double`) and print Euclidean distance formatted to 2 decimal places.",
    expected: "Print `Math.hypot(x2 - x1, y2 - y1)` formatted with `%.2f`.",
    tests: [
      { input: "0 0 3 4", expectedOutput: "5.00" },
      { input: "1 2 4 6", expectedOutput: "5.00" },
    ],
  },
  {
    title: "Compound Interest Total Amount",
    diff: "easy",
    desc: "Read `P`, annual `R` (%), `n` (compounds/year), `t` (years) and print total amount `P * (1 + R/(100*n))^(n*t)` to 2 decimals.",
    expected: "Print final amount rounded to 2 decimals.",
    tests: [
      { input: "1000 10 1 2", expectedOutput: "1210.00" },
      { input: "5000 8 4 1", expectedOutput: "5412.16" },
    ],
  },
  {
    title: "Sum of First N Natural Numbers (O(1))",
    diff: "easy",
    desc: "Read integer `n` (`long`) and compute `1 + 2 + ... + n` in O(1) time without a loop.",
    expected: "Print the sum as a `long`.",
    tests: [
      { input: "10", expectedOutput: "55" },
      { input: "1000000", expectedOutput: "500000500000" },
    ],
    hints: ["Use `n * (n + 1) / 2` with `long` to prevent overflow."],
  },
  {
    title: "Extract Last and First Digit",
    diff: "easy",
    desc: "Read a positive integer `n` and print `<firstDigit> <lastDigit>`.",
    expected: "Print first and last digits separated by a space.",
    tests: [
      { input: "5839", expectedOutput: "5 9" },
      { input: "7", expectedOutput: "7 7" },
    ],
  },
  {
    title: "Right-Aligned Invoice Table Row",
    diff: "easy",
    desc: "Read an item name (single token), quantity (`int`), and unit price (`double`). Print `Item:<10-char left-aligned> Qty:<4-char right> Total:<8.2f>`.",
    expected: "Format columns using `printf(\"Item:%-10s Qty:%4d Total:%8.2f%n\", ...)`.",
    tests: [
      { input: "Pen 3 12.5", expectedOutput: "Item:Pen        Qty:   3 Total:   37.50" },
      { input: "Book 10 99", expectedOutput: "Item:Book       Qty:  10 Total:  990.00" },
    ],
  },
  {
    title: "Days to Years, Weeks, and Days",
    diff: "easy",
    desc: "Read total `days` (`int`, assuming 365-day year, no leap) and print `<years>y <weeks>w <remDays>d`.",
    expected: "Decompose days into 365-day years, 7-day weeks, and remaining days.",
    tests: [
      { input: "400", expectedOutput: "1y 5w 0d" },
      { input: "1329", expectedOutput: "3y 33w 3d" },
    ],
  },
  {
    title: "Bill Split With Tip Percentage",
    diff: "easy",
    desc: "Read total `bill` (`double`), `tipPercent` (`double`), and `people` (`int`). Print per-person share formatted to 2 decimal places.",
    expected: "Print `(bill * (1 + tipPercent / 100.0)) / people` formatted with `%.2f`.",
    tests: [
      { input: "100 15 5", expectedOutput: "23.00" },
      { input: "250 10 4", expectedOutput: "68.75" },
    ],
  },
];

// ── Module 2: Variables, Data Types & Casting (21–36) ──
const MODULE_2_SEEDS: JavaQuestionSeed[] = [
  {
    title: "Primitive Byte Overflow Wrap-Around",
    diff: "easy",
    desc: "Read an integer `n`, cast it to `byte`, and print the resulting wrapped `byte` value.",
    expected: "Demonstrate Java two's complement narrowing cast `(byte) n`.",
    tests: [
      { input: "127", expectedOutput: "127" },
      { input: "128", expectedOutput: "-128" },
      { input: "300", expectedOutput: "44", isHidden: true },
    ],
  },
  {
    title: "Widening vs Narrowing Double Cast",
    diff: "easy",
    desc: "Read a `double` value `d`. Print its truncated `int` value and fractional part (`d - (int)d`) to 4 decimal places on separate lines.",
    expected: "Line 1: `(int) d`, Line 2: fractional part with `%.4f`.",
    tests: [
      { input: "12.3456", expectedOutput: "12\n0.3456" },
      { input: "-3.25", expectedOutput: "-3\n-0.2500" },
    ],
  },
  {
    title: "Exact Integer Multiplication Overflow Check",
    diff: "easy",
    desc: "Read two `int` values `a` and `b`. Use `Math.multiplyExact(a, b)` inside `try-catch` to print the product or `OVERFLOW` if it overflows 32-bit `int`.",
    expected: "Print product or `OVERFLOW`.",
    tests: [
      { input: "1000 2000", expectedOutput: "2000000" },
      { input: "100000 100000", expectedOutput: "OVERFLOW" },
    ],
    hints: ["`Math.multiplyExact(a, b)` throws `ArithmeticException` on overflow."],
  },
  {
    title: "Character Case Shift via Type Casting",
    diff: "easy",
    desc: "Read a character `ch`. If lowercase `'a'-'z'`, convert to uppercase; if uppercase `'A'-'Z'`, convert to lowercase using arithmetic on `char`, else print unchanged.",
    expected: "Toggle ASCII letter case via char arithmetic.",
    tests: [
      { input: "g", expectedOutput: "G" },
      { input: "M", expectedOutput: "m" },
      { input: "9", expectedOutput: "9", isHidden: true },
    ],
  },
  {
    title: "Digit Character to Numeric Sum",
    diff: "easy",
    desc: "Read a string of digits (e.g., `\"4912\"`) and compute the sum of digits using `ch - '0'` character arithmetic (without `Integer.parseInt`).",
    expected: "Print sum of numeric values of each character.",
    tests: [
      { input: "4912", expectedOutput: "16" },
      { input: "007", expectedOutput: "7" },
    ],
  },
  {
    title: "Parse String Representations to Primitives",
    diff: "easy",
    desc: "Read 3 tokens: an integer string, a double string, and a boolean string. Multiply the int and double (rounded to 2 decimals) if boolean is true, otherwise print `DISABLED`.",
    expected: "Parse with `Integer.parseInt`, `Double.parseDouble`, `Boolean.parseBoolean`.",
    tests: [
      { input: "4 2.5 true", expectedOutput: "10.00" },
      { input: "4 2.5 false", expectedOutput: "DISABLED" },
    ],
  },
  {
    title: "Wrapper Integer Caching vs .equals()",
    diff: "medium",
    desc: "Read two integers `a` and `b` into `Integer` objects via `Integer.valueOf`. Print `<sameRef> <sameValue>` (`a == b` and `a.equals(b)`).",
    expected: "Print boolean results of `==` reference check and `.equals()` value check.",
    tests: [
      { input: "100 100", expectedOutput: "true true" },
      { input: "200 200", expectedOutput: "false true" },
      { input: "200 201", expectedOutput: "false false", isHidden: true },
    ],
    hints: ["JVM caches `Integer` instances from -128 to 127."],
  },
  {
    title: "Signed vs Unsigned Int Comparison",
    diff: "medium",
    desc: "Read two integers `a` and `b`. Print `Integer.compare(a, b)` (signed) and `Integer.compareUnsigned(a, b)` (unsigned) normalized to `-1`, `0`, or `1` separated by a space.",
    expected: "Compare signed vs unsigned ordering using `Integer.signum`.",
    tests: [
      { input: "-1 1", expectedOutput: "-1 1" },
      { input: "5 5", expectedOutput: "0 0" },
    ],
  },
  {
    title: "Large Factorial with BigInteger",
    diff: "medium",
    desc: "Read integer `n` (`0 <= n <= 50`) and compute `n!` using `java.math.BigInteger`.",
    expected: "Print exact factorial without 64-bit overflow.",
    tests: [
      { input: "25", expectedOutput: "15511210043330985984000000" },
      { input: "0", expectedOutput: "1" },
    ],
  },
  {
    title: "Exact Decimal Currency Sum with BigDecimal",
    diff: "medium",
    desc: "Read two decimal price strings `p1` and `p2` and print their exact sum using `BigDecimal` (no floating-point `0.1 + 0.2 = 0.30000000000000004` error).",
    expected: "Construct `new BigDecimal(str)` and print `.toPlainString()`.",
    tests: [
      { input: "0.1 0.2", expectedOutput: "0.3" },
      { input: "19.99 0.01", expectedOutput: "20.00" },
    ],
  },
  {
    title: "Float Precision vs Double Precision",
    diff: "easy",
    desc: "Read a decimal string `s`. Parse as `float` and `double`, then print `Math.abs((double) f - d)` formatted in scientific notation `%.2e` (using Locale.US) or `0.00e+00`.",
    expected: "Show precision delta between 32-bit `float` and 64-bit `double`.",
    tests: [
      { input: "0.1", expectedOutput: "1.49e-09" },
      { input: "0.5", expectedOutput: "0.00e+00" },
    ],
    hints: ["Use `String.format(Locale.US, \"%.2e\", Math.abs((double) f - d))`."],
  },
  {
    title: "Convert Int to Binary, Octal, and Hex",
    diff: "easy",
    desc: "Read an integer `n` (>= 0) and print its binary, octal, and uppercase hexadecimal representations separated by spaces.",
    expected: "Print `<bin> <oct> <HEX>`.",
    tests: [
      { input: "255", expectedOutput: "11111111 377 FF" },
      { input: "10", expectedOutput: "1010 12 A" },
    ],
  },
  {
    title: "Safe Narrowing from Long to Int",
    diff: "easy",
    desc: "Read a `long` value `x`. Print `x` if it fits in `Integer.MIN_VALUE..Integer.MAX_VALUE`, otherwise print `OUT_OF_RANGE`.",
    expected: "Check `x >= Integer.MIN_VALUE && x <= Integer.MAX_VALUE` before casting.",
    tests: [
      { input: "2147483647", expectedOutput: "2147483647" },
      { input: "2147483648", expectedOutput: "OUT_OF_RANGE" },
    ],
  },
  {
    title: "Check NaN and Infinity on Double Division",
    diff: "easy",
    desc: "Read two `double`s `a` and `b`, compute `res = a / b`, and print `NAN`, `INFINITE`, or the finite value to 2 decimals.",
    expected: "Use `Double.isNaN(res)` and `Double.isInfinite(res)`.",
    tests: [
      { input: "0 0", expectedOutput: "NAN" },
      { input: "5 0", expectedOutput: "INFINITE" },
      { input: "7 2", expectedOutput: "3.50" },
    ],
  },
  {
    title: "Char Digit vs Letter Classifier",
    diff: "easy",
    desc: "Read a single character and print `LETTER`, `DIGIT`, or `SYMBOL` using `Character` helper methods.",
    expected: "Use `Character.isLetter` and `Character.isDigit`.",
    tests: [
      { input: "K", expectedOutput: "LETTER" },
      { input: "7", expectedOutput: "DIGIT" },
      { input: "#", expectedOutput: "SYMBOL" },
    ],
  },
  {
    title: "Rounding Modes with BigDecimal",
    diff: "medium",
    desc: "Read a decimal string `x` and print it rounded to 2 decimal places using `RoundingMode.HALF_UP` and `RoundingMode.DOWN` separated by a space.",
    expected: "Print `<halfUp> <down>`.",
    tests: [
      { input: "2.345", expectedOutput: "2.35 2.34" },
      { input: "9.999", expectedOutput: "10.00 9.99" },
    ],
  },
];

// ── Module 3: Operators & Bitwise Logic (37–54) ──
const MODULE_3_SEEDS: JavaQuestionSeed[] = [
  {
    title: "Even or Odd Using Bitwise AND",
    diff: "easy",
    desc: "Read integer `n` and print `EVEN` or `ODD` using `(n & 1)` without `%`.",
    expected: "Print `EVEN` if `(n & 1) == 0`, else `ODD`.",
    tests: [
      { input: "42", expectedOutput: "EVEN" },
      { input: "-7", expectedOutput: "ODD" },
    ],
  },
  {
    title: "Check Power of Two",
    diff: "easy",
    desc: "Read integer `n` and print `YES` if `n` is a power of 2 (`n > 0 && (n & (n - 1)) == 0`), else `NO`.",
    expected: "Print `YES` or `NO`.",
    tests: [
      { input: "16", expectedOutput: "YES" },
      { input: "0", expectedOutput: "NO" },
      { input: "18", expectedOutput: "NO", isHidden: true },
    ],
  },
  {
    title: "Count Set Bits (Hamming Weight)",
    diff: "easy",
    desc: "Read a non-negative integer `n` and count the number of `1` bits in its binary representation.",
    expected: "Print number of set bits.",
    tests: [
      { input: "13", expectedOutput: "3" },
      { input: "0", expectedOutput: "0" },
      { input: "1023", expectedOutput: "10", isHidden: true },
    ],
    hints: ["Kernighan's trick: `n &= (n - 1)` clears the lowest set bit each step."],
  },
  {
    title: "Single Non-Duplicate Element via XOR",
    diff: "easy",
    desc: "Read `n`, then `n` integers where every element appears twice except one. Find the unique element in O(1) space using XOR.",
    expected: "Print the single non-duplicate integer.",
    inputStyle: "array",
    tests: [
      { input: "5\n4 1 2 1 2", expectedOutput: "4" },
      { input: "3\n9 3 9", expectedOutput: "3" },
    ],
  },
  {
    title: "Get, Set, and Clear Kth Bit",
    diff: "easy",
    desc: "Read `n` and bit position `k` (0-indexed). Print `<kthBit> <afterSet> <afterClear>`.",
    expected: "Use `(n >> k) & 1`, `n | (1 << k)`, and `n & ~(1 << k)`.",
    tests: [
      { input: "5 1", expectedOutput: "0 7 5" },
      { input: "10 3", expectedOutput: "1 10 2" },
    ],
  },
  {
    title: "Toggle Kth Bit",
    diff: "easy",
    desc: "Read integer `n` and bit index `k`, toggle the `k`-th bit using XOR (`n ^ (1 << k)`), and print the result.",
    expected: "Print `n ^ (1 << k)`.",
    tests: [
      { input: "10 0", expectedOutput: "11" },
      { input: "10 1", expectedOutput: "8" },
    ],
  },
  {
    title: "Ternary Maximum of Three Numbers",
    diff: "easy",
    desc: "Read three integers `a b c` and find the maximum using nested ternary operators only.",
    expected: "Print the largest integer.",
    tests: [
      { input: "12 45 23", expectedOutput: "45" },
      { input: "-5 -2 -9", expectedOutput: "-2" },
    ],
  },
  {
    title: "Pre-Increment vs Post-Increment Trace",
    diff: "easy",
    desc: "Read integer `x`. Compute `a = x++ + ++x` and print `a` and final `x` separated by space.",
    expected: "Evaluate exact Java left-to-right operand rules.",
    tests: [
      { input: "5", expectedOutput: "12 7" },
      { input: "0", expectedOutput: "2 2" },
    ],
  },
  {
    title: "Logical vs Unsigned Right Shift (>> vs >>>)",
    diff: "medium",
    desc: "Read integer `n` and shift `k`. Print `(n >> k)` and `(n >>> k)` separated by space.",
    expected: "Demonstrate arithmetic sign-extending `>>` vs zero-fill `>>>`.",
    tests: [
      { input: "-8 1", expectedOutput: "-4 2147483644" },
      { input: "16 2", expectedOutput: "4 4" },
    ],
  },
  {
    title: "Bitwise Flip Count to Convert A to B",
    diff: "medium",
    desc: "Read two integers `a` and `b` and print the minimum bit flips required to convert `a` into `b`.",
    expected: "Count set bits in `a ^ b`.",
    tests: [
      { input: "10 20", expectedOutput: "4" },
      { input: "7 7", expectedOutput: "0" },
    ],
  },
  {
    title: "Clear Lowest Set Bit & Isolate Lowest Set Bit",
    diff: "medium",
    desc: "Read positive integer `n`. Print `<isolatedLowestBit> <afterClearingLowestBit>`.",
    expected: "Use `n & -n` and `n & (n - 1)`.",
    tests: [
      { input: "12", expectedOutput: "4 8" },
      { input: "10", expectedOutput: "2 8" },
    ],
  },
  {
    title: "Multiply and Divide by Power of Two Using Shifts",
    diff: "easy",
    desc: "Read positive integer `n` and shift `k`. Print `n * 2^k` and `n / 2^k` using `<<` and `>>`.",
    expected: "Print `(n << k) + \" \" + (n >> k)`.",
    tests: [
      { input: "7 2", expectedOutput: "28 1" },
      { input: "16 3", expectedOutput: "128 2" },
    ],
  },
  {
    title: "Check Opposite Signs via Bitwise XOR",
    diff: "easy",
    desc: "Read two non-zero integers `a` and `b`. Print `OPPOSITE` if they have opposite signs using `(a ^ b) < 0`, else `SAME`.",
    expected: "Inspect sign bit via `(a ^ b) < 0`.",
    tests: [
      { input: "-5 3", expectedOutput: "OPPOSITE" },
      { input: "-5 -3", expectedOutput: "SAME" },
    ],
  },
  {
    title: "Two Unique Elements in Array (Bitmask)",
    diff: "hard",
    desc: "Read `n`, then `n` integers where every number appears twice except two distinct numbers. Print those two numbers in ascending order.",
    expected: "Use XOR of all elements, isolate lowest differentiating bit (`xor & -xor`), and partition.",
    inputStyle: "array",
    tests: [
      { input: "6\n1 2 1 3 2 5", expectedOutput: "3 5" },
      { input: "4\n9 4 9 7", expectedOutput: "4 7" },
    ],
  },
  {
    title: "Swap Odd and Even Bits",
    diff: "medium",
    desc: "Read a non-negative 32-bit integer `n`, swap all odd and even bit positions, and print the result.",
    expected: "Use `((n & 0xAAAAAAAA) >>> 1) | ((n & 0x55555555) << 1)`.",
    tests: [
      { input: "23", expectedOutput: "43" },
      { input: "2", expectedOutput: "1" },
    ],
  },
  {
    title: "Find Missing Number 0..N via XOR",
    diff: "easy",
    desc: "Read `n`, then `n` distinct integers from `[0, n]`. Print the single missing number using XOR.",
    expected: "XOR indices `0..n` with array elements.",
    inputStyle: "array",
    tests: [
      { input: "3\n3 0 1", expectedOutput: "2" },
      { input: "4\n0 1 2 4", expectedOutput: "3" },
    ],
  },
  {
    title: "Reverse Bits of 8-Bit Unsigned Byte",
    diff: "medium",
    desc: "Read an integer `0..255` and print the integer formed by reversing its 8 bits.",
    expected: "Reverse 8 bits and print unsigned result.",
    tests: [
      { input: "13", expectedOutput: "176" },
      { input: "1", expectedOutput: "128" },
    ],
  },
  {
    title: "Short-Circuit Guard Against Division by Zero",
    diff: "easy",
    desc: "Read integers `a` and `b`. Using a single `if (b != 0 && a % b == 0)` expression, print `DIVISIBLE` or `NOT_DIVISIBLE`.",
    expected: "Safely prevent `ArithmeticException` with `&&` short-circuiting.",
    tests: [
      { input: "12 4", expectedOutput: "DIVISIBLE" },
      { input: "12 0", expectedOutput: "NOT_DIVISIBLE" },
    ],
  },
];

// ── Module 4: Conditionals & Switch Expressions (55–72) ──
const MODULE_4_SEEDS: JavaQuestionSeed[] = [
  {
    title: "Positive, Negative, or Zero",
    diff: "easy",
    desc: "Read integer `n` and print `POSITIVE`, `NEGATIVE`, or `ZERO`.",
    expected: "Classify sign using `if / else if / else`.",
    tests: [
      { input: "10", expectedOutput: "POSITIVE" },
      { input: "-4", expectedOutput: "NEGATIVE" },
      { input: "0", expectedOutput: "ZERO", isHidden: true },
    ],
  },
  {
    title: "Largest of Three Integers",
    diff: "easy",
    desc: "Read three integers and print the largest one.",
    expected: "Handle ties and negative numbers properly.",
    tests: [
      { input: "10 25 18", expectedOutput: "25" },
      { input: "-3 -1 -9", expectedOutput: "-1" },
    ],
  },
  {
    title: "Leap Year Validator",
    diff: "easy",
    desc: "Read integer `year` and print `LEAP` if it is a leap year (divisible by 400, or divisible by 4 and not 100), else `NOT_LEAP`.",
    expected: "Print `LEAP` or `NOT_LEAP`.",
    tests: [
      { input: "2024", expectedOutput: "LEAP" },
      { input: "1900", expectedOutput: "NOT_LEAP" },
      { input: "2000", expectedOutput: "LEAP", isHidden: true },
    ],
  },
  {
    title: "Grade Classifier (A–F)",
    diff: "easy",
    desc: "Read integer score `0..100`. Print `A` (90+), `B` (80-89), `C` (70-79), `D` (60-69), `F` (<60), or `INVALID` if out of range.",
    expected: "Validate range `0..100` then assign letter grade.",
    tests: [
      { input: "92", expectedOutput: "A" },
      { input: "75", expectedOutput: "C" },
      { input: "105", expectedOutput: "INVALID" },
    ],
  },
  {
    title: "Vowel or Consonant Checker",
    diff: "easy",
    desc: "Read a single character. If it is an English letter, print `VOWEL` or `CONSONANT` (case-insensitive); otherwise print `NOT_ALPHA`.",
    expected: "Handle uppercase, lowercase, and non-letter characters.",
    tests: [
      { input: "E", expectedOutput: "VOWEL" },
      { input: "k", expectedOutput: "CONSONANT" },
      { input: "5", expectedOutput: "NOT_ALPHA" },
    ],
  },
  {
    title: "Triangle Validity & Type",
    diff: "easy",
    desc: "Read 3 positive side lengths `a b c`. If they cannot form a triangle, print `INVALID`; otherwise print `EQUILATERAL`, `ISOSCELES`, or `SCALENE`.",
    expected: "Check `a + b > c && a + c > b && b + c > a` first.",
    tests: [
      { input: "3 3 3", expectedOutput: "EQUILATERAL" },
      { input: "5 5 8", expectedOutput: "ISOSCELES" },
      { input: "1 2 3", expectedOutput: "INVALID" },
    ],
  },
  {
    title: "Simple Calculator via Switch Expression",
    diff: "easy",
    desc: "Read two integers `a`, `b`, and an operator `+`, `-`, `*`, `/`, or `%`. Print integer result, or `DIV_ZERO` if dividing/modulo by 0, or `INVALID` for unknown ops.",
    expected: "Use a Java `switch` expression or statement.",
    tests: [
      { input: "15 4 *", expectedOutput: "60" },
      { input: "10 0 /", expectedOutput: "DIV_ZERO" },
      { input: "8 3 %", expectedOutput: "2", isHidden: true },
    ],
  },
  {
    title: "Days in a Month (Switch + Leap Year)",
    diff: "easy",
    desc: "Read `month` (1–12) and `year`. Print number of days in that month (handling Feb in leap years), or `INVALID`.",
    expected: "Print `28`, `29`, `30`, `31`, or `INVALID`.",
    tests: [
      { input: "2 2024", expectedOutput: "29" },
      { input: "2 2023", expectedOutput: "28" },
      { input: "11 2025", expectedOutput: "30" },
    ],
  },
  {
    title: "Quadratic Equation Roots Nature",
    diff: "medium",
    desc: "Read `a b c` (`double`, `a != 0`). Compute discriminant `d = b*b - 4*a*c`. Print `TWO_REAL`, `ONE_REAL`, or `COMPLEX`.",
    expected: "Classify roots based on `d > 0`, `d == 0`, or `d < 0`.",
    tests: [
      { input: "1 -5 6", expectedOutput: "TWO_REAL" },
      { input: "1 -2 1", expectedOutput: "ONE_REAL" },
      { input: "1 2 5", expectedOutput: "COMPLEX" },
    ],
  },
  {
    title: "Electricity Slab Billing",
    diff: "medium",
    desc: "Read `units` (`int`). Rate: first 100 units @ ₹1.5, next 100 @ ₹2.5, above 200 @ ₹4.0. Print total bill to 2 decimals.",
    expected: "Compute progressive slab total.",
    tests: [
      { input: "50", expectedOutput: "75.00" },
      { input: "150", expectedOutput: "275.00" },
      { input: "250", expectedOutput: "600.00" },
    ],
  },
  {
    title: "Cartesian Quadrant Finder",
    diff: "easy",
    desc: "Read `x y` (`int`). Print `ORIGIN`, `X_AXIS`, `Y_AXIS`, `Q1`, `Q2`, `Q3`, or `Q4`.",
    expected: "Identify point location accurately.",
    tests: [
      { input: "0 0", expectedOutput: "ORIGIN" },
      { input: "-3 4", expectedOutput: "Q2" },
      { input: "0 -5", expectedOutput: "Y_AXIS" },
    ],
  },
  {
    title: "Profit or Loss Calculator",
    diff: "easy",
    desc: "Read cost price `cp` and selling price `sp` (`double`). Print `PROFIT <amt>`, `LOSS <amt>`, or `BREAK_EVEN` with `<amt>` formatted to 2 decimals.",
    expected: "Compare `sp` and `cp`.",
    tests: [
      { input: "100 125.5", expectedOutput: "PROFIT 25.50" },
      { input: "200 180", expectedOutput: "LOSS 20.00" },
      { input: "50 50", expectedOutput: "BREAK_EVEN" },
    ],
  },
  {
    title: "Weekday vs Weekend via Java 14+ Switch",
    diff: "easy",
    desc: "Read an integer `1..7` (1=Mon..7=Sun). Print `WEEKDAY`, `WEEKEND`, or `INVALID` using multi-label `switch` syntax.",
    expected: "Map 1..5 -> `WEEKDAY`, 6..7 -> `WEEKEND`.",
    tests: [
      { input: "3", expectedOutput: "WEEKDAY" },
      { input: "6", expectedOutput: "WEEKEND" },
      { input: "9", expectedOutput: "INVALID" },
    ],
  },
  {
    title: "ATM Note Denomination Breakdown",
    diff: "easy",
    desc: "Read `amount` (multiple of 100). Greedily compute notes of `2000`, `500`, `200`, `100` and print `2000:c1 500:c2 200:c3 100:c4`.",
    expected: "Print greedy note counts.",
    tests: [
      { input: "2800", expectedOutput: "2000:1 500:1 200:1 100:1" },
      { input: "900", expectedOutput: "2000:0 500:1 200:2 100:0" },
    ],
  },
  {
    title: "BMI Category Classifier",
    diff: "easy",
    desc: "Read `weightKg` and `heightM` (`double`). Compute `bmi = w / (h * h)` and print `UNDERWEIGHT` (<18.5), `NORMAL` (<25), `OVERWEIGHT` (<30), or `OBESE`.",
    expected: "Classify standard BMI ranges.",
    tests: [
      { input: "70 1.75", expectedOutput: "NORMAL" },
      { input: "95 1.70", expectedOutput: "OBESE" },
    ],
  },
  {
    title: "Check Rectangle Containment of Point",
    diff: "easy",
    desc: "Read `x1 y1 x2 y2` (axis-aligned bottom-left & top-right) and point `px py`. Print `INSIDE`, `ON_BORDER`, or `OUTSIDE`.",
    expected: "Check inclusive vs strict boundary bounds.",
    tests: [
      { input: "0 0 10 10 5 5", expectedOutput: "INSIDE" },
      { input: "0 0 10 10 10 5", expectedOutput: "ON_BORDER" },
      { input: "0 0 10 10 11 5", expectedOutput: "OUTSIDE" },
    ],
  },
  {
    title: "Middle of Three Distinct Integers",
    diff: "easy",
    desc: "Read 3 integers and print the median (second largest) value.",
    expected: "Print median value.",
    tests: [
      { input: "10 50 30", expectedOutput: "30" },
      { input: "7 2 9", expectedOutput: "7" },
    ],
  },
  {
    title: "Income Tax Bracket Calculator",
    diff: "medium",
    desc: "Read annual `income` (`double`). Tax: 0 on first 250000; 5% on 250001..500000; 20% on 500001..1000000; 30% above 1000000. Print tax to 2 decimals.",
    expected: "Compute marginal progressive tax.",
    tests: [
      { input: "250000", expectedOutput: "0.00" },
      { input: "600000", expectedOutput: "32500.00" },
      { input: "1200000", expectedOutput: "172500.00" },
    ],
  },
];

// ── Module 5: Loops & Number Theory (73–96) ──
const MODULE_5_SEEDS: JavaQuestionSeed[] = [
  {
    title: "Factorial Using Loop",
    diff: "easy",
    desc: "Read `n` (`0 <= n <= 20`) and print `n!` as `long`.",
    expected: "Compute iterative product `1..n`.",
    tests: [
      { input: "5", expectedOutput: "120" },
      { input: "0", expectedOutput: "1" },
      { input: "12", expectedOutput: "479001600", isHidden: true },
    ],
  },
  {
    title: "First N Fibonacci Numbers",
    diff: "easy",
    desc: "Read `n` (`1 <= n <= 50`) and print the first `n` Fibonacci numbers starting `0 1 1 2 ...` space-separated.",
    expected: "Print `n` space-separated `long` Fibonacci terms.",
    tests: [
      { input: "6", expectedOutput: "0 1 1 2 3 5" },
      { input: "1", expectedOutput: "0" },
    ],
  },
  {
    title: "Prime Number Check (O(sqrt(N)))",
    diff: "easy",
    desc: "Read integer `n` and print `PRIME` or `NOT_PRIME`.",
    expected: "Handle `n <= 1` and check divisors up to `sqrt(n)`.",
    tests: [
      { input: "29", expectedOutput: "PRIME" },
      { input: "1", expectedOutput: "NOT_PRIME" },
      { input: "997", expectedOutput: "PRIME", isHidden: true },
    ],
  },
  {
    title: "Reverse Any Integer & Palindrome Check",
    diff: "easy",
    desc: "Read non-negative integer `n` and print `<reversed> <YES/NO>` indicating if `n` is a palindrome.",
    expected: "Reverse digits with `while` loop and compare with original.",
    tests: [
      { input: "12321", expectedOutput: "12321 YES" },
      { input: "120", expectedOutput: "21 NO" },
    ],
  },
  {
    title: "Armstrong Number Check",
    diff: "easy",
    desc: "Read non-negative integer `n`. Print `YES` if sum of digits raised to number of digits equals `n`, else `NO`.",
    expected: "Test generalized Armstrong property for any digit count.",
    tests: [
      { input: "153", expectedOutput: "YES" },
      { input: "9474", expectedOutput: "YES" },
      { input: "123", expectedOutput: "NO" },
    ],
  },
  {
    title: "GCD and LCM (Euclidean Algorithm)",
    diff: "easy",
    desc: "Read two positive integers `a` and `b` and print `<gcd> <lcm>` (use `long` for LCM).",
    expected: "Compute GCD with Euclid's algorithm and `lcm = (a / gcd) * b`.",
    tests: [
      { input: "12 18", expectedOutput: "6 36" },
      { input: "17 13", expectedOutput: "1 221" },
    ],
  },
  {
    title: "All Primes Up to N (Sieve of Eratosthenes)",
    diff: "medium",
    desc: "Read `n` (`>= 2`) and print all prime numbers from `2` to `n` space-separated.",
    expected: "Use Sieve of Eratosthenes in O(N log log N).",
    tests: [
      { input: "20", expectedOutput: "2 3 5 7 11 13 17 19" },
      { input: "2", expectedOutput: "2" },
    ],
  },
  {
    title: "Prime Factorization of N",
    diff: "medium",
    desc: "Read integer `n >= 2` and print its prime factors in non-decreasing order space-separated.",
    expected: "Divide out `2` and odd factors up to `sqrt(n)`.",
    tests: [
      { input: "60", expectedOutput: "2 2 3 5" },
      { input: "97", expectedOutput: "97" },
    ],
  },
  {
    title: "Count Digits & Product of Non-Zero Digits",
    diff: "easy",
    desc: "Read positive integer `n`. Print `<digitCount> <nonZeroProduct>`.",
    expected: "Loop digits to count length and multiply non-zero digits.",
    tests: [
      { input: "1025", expectedOutput: "4 10" },
      { input: "333", expectedOutput: "3 27" },
    ],
  },
  {
    title: "Perfect Number Checker",
    diff: "easy",
    desc: "Read `n >= 1` and print `YES` if sum of proper divisors equals `n`, else `NO`.",
    expected: "Sum divisor pairs up to `sqrt(n)`.",
    tests: [
      { input: "28", expectedOutput: "YES" },
      { input: "12", expectedOutput: "NO" },
      { input: "1", expectedOutput: "NO", isHidden: true },
    ],
  },
  {
    title: "Strong Number Check (Sum of Digit Factorials)",
    diff: "easy",
    desc: "Read `n >= 1` and print `YES` if the sum of factorials of its digits equals `n`, else `NO`.",
    expected: "145 = 1! + 4! + 5! -> `YES`.",
    tests: [
      { input: "145", expectedOutput: "YES" },
      { input: "123", expectedOutput: "NO" },
    ],
  },
  {
    title: "Fast Modular Exponentiation (a^b % m)",
    diff: "medium",
    desc: "Read `long` values `a b m` (`m >= 1`). Compute `(a^b) % m` in O(log b) using binary exponentiation.",
    expected: "Print `(a^b) % m`.",
    tests: [
      { input: "2 10 1000", expectedOutput: "24" },
      { input: "3 200 1000000007", expectedOutput: "518456910" },
    ],
  },
  {
    title: "Binary String to Decimal",
    diff: "easy",
    desc: "Read a binary string (e.g. `10110`) and convert it to decimal using a loop (without `Integer.parseInt(s, 2)`).",
    expected: "Accumulate `res = res * 2 + (c - '0')`.",
    tests: [
      { input: "10110", expectedOutput: "22" },
      { input: "0", expectedOutput: "0" },
    ],
  },
  {
    title: "Decimal to Base-B Converter (2 <= B <= 16)",
    diff: "medium",
    desc: "Read non-negative integer `n` and base `b` (`2 <= b <= 16`). Print `n` in base `b` using uppercase hex digits.",
    expected: "Divide repeatedly by `b` and collect remainders.",
    tests: [
      { input: "255 16", expectedOutput: "FF" },
      { input: "19 2", expectedOutput: "10011" },
      { input: "0 8", expectedOutput: "0", isHidden: true },
    ],
  },
  {
    title: "Sum of Harmonic Series",
    diff: "easy",
    desc: "Read `n >= 1` and print `1 + 1/2 + 1/3 + ... + 1/n` formatted to 4 decimal places.",
    expected: "Sum `1.0 / i` and print with `%.4f`.",
    tests: [
      { input: "4", expectedOutput: "2.0833" },
      { input: "1", expectedOutput: "1.0000" },
    ],
  },
  {
    title: "Collatz Sequence Step Count",
    diff: "easy",
    desc: "Read `n >= 1`. Count steps to reach `1` (`n -> n/2` if even, `3n+1` if odd).",
    expected: "Print step count (use `long` for intermediate terms).",
    tests: [
      { input: "6", expectedOutput: "8" },
      { input: "1", expectedOutput: "0" },
      { input: "27", expectedOutput: "111", isHidden: true },
    ],
  },
  {
    title: "Digital Root in One Loop / Formula",
    diff: "easy",
    desc: "Repeatedly sum digits of `n` (`n >= 0`) until a single digit remains, and print it.",
    expected: "Print single-digit digital root.",
    tests: [
      { input: "9875", expectedOutput: "2" },
      { input: "0", expectedOutput: "0" },
    ],
  },
  {
    title: "Count Divisors of N",
    diff: "easy",
    desc: "Read positive integer `n` and print total number of positive divisors in O(sqrt(n)).",
    expected: "Count divisor pairs `(i, n/i)`.",
    tests: [
      { input: "36", expectedOutput: "9" },
      { input: "13", expectedOutput: "2" },
    ],
  },
  {
    title: "Trailing Zeros in N Factorial",
    diff: "medium",
    desc: "Read `n >= 0` and print the count of trailing zeros in `n!` in O(log_5 n).",
    expected: "Sum `n / 5 + n / 25 + ...`.",
    tests: [
      { input: "25", expectedOutput: "6" },
      { input: "100", expectedOutput: "24" },
    ],
  },
  {
    title: "Happy Number Checker",
    diff: "medium",
    desc: "Read `n >= 1`. Replace `n` with sum of squares of its digits repeatedly. Print `YES` if it reaches `1`, `NO` if it loops.",
    expected: "Use Floyd's cycle detection or a `HashSet`.",
    tests: [
      { input: "19", expectedOutput: "YES" },
      { input: "4", expectedOutput: "NO" },
    ],
  },
  {
    title: "Twin Primes in Range [L, R]",
    diff: "medium",
    desc: "Read `L R` (`2 <= L <= R`). Print count of twin prime pairs `(p, p+2)` where both are in `[L, R]`.",
    expected: "Count pairs `(p, p+2)` both prime inside `[L, R]`.",
    tests: [
      { input: "2 20", expectedOutput: "4" },
      { input: "10 15", expectedOutput: "1" },
    ],
  },
  {
    title: "Automorphic Number Check",
    diff: "easy",
    desc: "Read `n >= 0`. Print `YES` if `n^2` ends with the digits of `n` (e.g. `25^2 = 625`), else `NO`.",
    expected: "Check `(n * n) % pow10 == n`.",
    tests: [
      { input: "25", expectedOutput: "YES" },
      { input: "76", expectedOutput: "YES" },
      { input: "12", expectedOutput: "NO" },
    ],
  },
  {
    title: "Nth Ugly Number (Factors 2, 3, 5 Only)",
    diff: "medium",
    desc: "Read `n >= 1` (`n <= 1500`) and print the `n`-th ugly number (first is `1`).",
    expected: "Use 3-pointer DP for multiples of 2, 3, and 5.",
    tests: [
      { input: "10", expectedOutput: "12" },
      { input: "1", expectedOutput: "1" },
    ],
  },
  {
    title: "Multiplication Table Matrix 1..N",
    diff: "easy",
    desc: "Read `n` (`1 <= n <= 10`). Print `n` rows where row `i` has `i*1 i*2 ... i*n` space-separated.",
    expected: "Print `n x n` multiplication table without trailing spaces.",
    tests: [
      { input: "3", expectedOutput: "1 2 3\n2 4 6\n3 6 9" },
      { input: "1", expectedOutput: "1" },
    ],
  },
];

// ── Module 6: Pattern Programming (97–114) ──
const MODULE_6_SEEDS: JavaQuestionSeed[] = [
  {
    title: "Right-Angled Star Triangle",
    diff: "easy",
    desc: "Read `n >= 1` and print a right-angled triangle of `*` with `n` rows.",
    expected: "Row `i` (1-indexed) prints `i` stars without spaces.",
    tests: [
      { input: "4", expectedOutput: "*\n**\n***\n****" },
      { input: "1", expectedOutput: "*" },
    ],
  },
  {
    title: "Inverted Right-Angled Star Triangle",
    diff: "easy",
    desc: "Read `n >= 1` and print an inverted right triangle starting with `n` stars down to `1`.",
    expected: "Row `i` prints `n - i + 1` stars.",
    tests: [{ input: "4", expectedOutput: "****\n***\n**\n*" }],
  },
  {
    title: "Centered Star Pyramid",
    diff: "easy",
    desc: "Read `n >= 1` and print a centered pyramid of `*` with `n` rows (leading spaces only, no trailing spaces).",
    expected: "Row `r` (`0..n-1`) has `n-1-r` spaces then `2*r+1` stars.",
    tests: [{ input: "3", expectedOutput: "  *\n ***\n*****" }],
  },
  {
    title: "Inverted Centered Star Pyramid",
    diff: "easy",
    desc: "Read `n >= 1` and print an inverted centered pyramid of `*` with `n` rows (no trailing spaces).",
    expected: "Row `r` (`0..n-1`) has `r` spaces then `2*(n-r)-1` stars.",
    tests: [{ input: "3", expectedOutput: "*****\n ***\n  *" }],
  },
  {
    title: "Full Diamond Star Pattern",
    diff: "medium",
    desc: "Read `n >= 1` and print a symmetric diamond of `*` with `2*n - 1` rows (no trailing spaces).",
    expected: "Upper pyramid of `n` rows followed by lower `n-1` rows.",
    tests: [{ input: "3", expectedOutput: "  *\n ***\n*****\n ***\n  *" }],
  },
  {
    title: "Hollow Rectangle Border",
    diff: "easy",
    desc: "Read `rows cols` (`>= 2`) and print a hollow rectangle of `*` with spaces inside.",
    expected: "Stars on first/last row and first/last column; spaces elsewhere.",
    tests: [{ input: "4 5", expectedOutput: "*****\n*   *\n*   *\n*****" }],
  },
  {
    title: "Hollow Centered Pyramid",
    diff: "medium",
    desc: "Read `n >= 2` and print a hollow centered star pyramid of `n` rows (no trailing spaces).",
    expected: "Stars only on edges and full bottom base row.",
    tests: [{ input: "4", expectedOutput: "   *\n  * *\n *   *\n*******" }],
  },
  {
    title: "Floyd's Number Triangle",
    diff: "easy",
    desc: "Read `n >= 1` and print Floyd's triangle with consecutive integers space-separated on each row.",
    expected: "Row 1: `1`, Row 2: `2 3`, Row 3: `4 5 6`, ...",
    tests: [{ input: "4", expectedOutput: "1\n2 3\n4 5 6\n7 8 9 10" }],
  },
  {
    title: "Number Palindrome Pyramid",
    diff: "medium",
    desc: "Read `n >= 1` and print a symmetric palindrome number pyramid (leading spaces = `n - r`).",
    expected: "Row 3: `12321` after spaces.",
    tests: [{ input: "4", expectedOutput: "   1\n  121\n 12321\n1234321" }],
  },
  {
    title: "Pascal's Triangle (N Rows)",
    diff: "medium",
    desc: "Read `n >= 1` and print the first `n` rows of Pascal's triangle (each row's coefficients space-separated, no leading/trailing spaces).",
    expected: "Row `r`: space-separated binomial coefficients `C(r, k)`.",
    tests: [{ input: "5", expectedOutput: "1\n1 1\n1 2 1\n1 3 3 1\n1 4 6 4 1" }],
  },
  {
    title: "0-1 Alternating Triangle",
    diff: "easy",
    desc: "Read `n >= 1` and print an `n`-row right triangle of `0`s and `1`s where `(row + col)` parity alternates starting with `1`.",
    expected: "Row 1: `1`, Row 2: `0 1`, Row 3: `1 0 1`, ...",
    tests: [{ input: "4", expectedOutput: "1\n0 1\n1 0 1\n0 1 0 1" }],
  },
  {
    title: "Butterfly Star Pattern",
    diff: "medium",
    desc: "Read `n >= 1` and print a butterfly pattern of `*` of height `2*n`.",
    expected: "Row `r` (`1..n`) prints `r` stars, `2*(n-r)` spaces, `r` stars; mirrored below.",
    tests: [{ input: "3", expectedOutput: "*    *\n**  **\n******\n******\n**  **\n*    *" }],
  },
  {
    title: "X Cross Star Pattern",
    diff: "easy",
    desc: "Read odd integer `n >= 3` and print an `n x n` X pattern of `*` (no trailing spaces after last `*` on a row? Pad full `n` cols or trim trailing spaces—trim trailing spaces per row).",
    expected: "Print `*` where `i == j || i + j == n - 1`, spaces before, trimmed at line end.",
    tests: [{ input: "5", expectedOutput: "*   *\n * *\n  *\n * *\n*   *" }],
  },
  {
    title: "Alphabet Triangle A, AB, ABC",
    diff: "easy",
    desc: "Read `n` (`1 <= n <= 26`) and print `n` rows starting from `'A'`.",
    expected: "Row `r` prints letters `'A'` through `'A' + r - 1`.",
    tests: [{ input: "4", expectedOutput: "A\nAB\nABC\nABCD" }],
  },
  {
    title: "Symmetric Alphabet Pyramid",
    diff: "medium",
    desc: "Read `n` (`1 <= n <= 26`) and print a centered alphabet pyramid (`A`, `ABA`, `ABCBA`...).",
    expected: "Leading spaces `n - r` followed by ascending then descending letters.",
    tests: [{ input: "3", expectedOutput: "  A\n ABA\nABCBA" }],
  },
  {
    title: "Concentric Square Number Matrix",
    diff: "medium",
    desc: "Read `n` (`1 <= n <= 9`) and print `(2n-1) x (2n-1)` concentric decreasing layers from `n` at outer edge to `1` at center.",
    expected: "Value at `(r, c)` is `n - min(r, c, 2n-2-r, 2n-2-c)`, space-separated per row.",
    tests: [{ input: "3", expectedOutput: "3 3 3 3 3\n3 2 2 2 3\n3 2 1 2 3\n3 2 2 2 3\n3 3 3 3 3" }],
  },
  {
    title: "Hourglass Star Pattern",
    diff: "medium",
    desc: "Read `n >= 2` and print a star hourglass with `2*n - 1` rows (no trailing spaces).",
    expected: "Inverted pyramid `n` rows followed by `n-1` expanding rows.",
    tests: [{ input: "3", expectedOutput: "*****\n ***\n  *\n ***\n*****" }],
  },
  {
    title: "Zig-Zag Number Snake Grid",
    diff: "medium",
    desc: "Read `rows cols` and fill numbers `1..rows*cols` left-to-right on even rows and right-to-left on odd rows (0-indexed).",
    expected: "Print space-separated grid rows.",
    tests: [{ input: "3 4", expectedOutput: "1 2 3 4\n8 7 6 5\n9 10 11 12" }],
  },
];

export const JAVA_STAGE_1_QUESTIONS: ZeroToHeroQuestion[] = [
  ...buildJavaQuestions(1, "Java Fundamentals & I/O", "basic", 1, MODULE_1_SEEDS),
  ...buildJavaQuestions(2, "Variables, Data Types & Casting", "types", 21, MODULE_2_SEEDS),
  ...buildJavaQuestions(3, "Operators & Bitwise Logic", "operators", 37, MODULE_3_SEEDS),
  ...buildJavaQuestions(4, "Conditionals & Switch Expressions", "conditionals", 55, MODULE_4_SEEDS),
  ...buildJavaQuestions(5, "Loops & Number Theory", "loops", 73, MODULE_5_SEEDS),
  ...buildJavaQuestions(6, "Pattern Programming", "patterns", 97, MODULE_6_SEEDS),
];
