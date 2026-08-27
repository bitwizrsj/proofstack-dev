import re

questions = {
    2: ["Why is bitwise XOR or arithmetic swapping often discouraged in production?", "Can this approach cause integer overflow?", "What is the time complexity of this swap?"],
    3: ["What is the difference between using modulo (%) and bitwise AND (&) for this check?", "Why does modulo arithmetic sometimes behave unexpectedly with negative numbers?", "Is bitwise AND faster than modulo?"],
    4: ["How would you scale this to find the largest of N numbers?", "Can you write this using a single line with nested ternary operators?", "What happens if all three numbers are equal?"],
    5: ["What happens if the number is exactly at the limit of an integer size?", "Why might using if-else blocks be better than multiple independent if statements?", "How does Java handle negative zero (-0.0) for floating points?"],
    6: ["What is the maximum factorial you can calculate using a standard 32-bit integer?", "Why might an iterative approach be preferred over recursion for factorials?", "How would you handle extremely large factorials like 100!"],
    7: ["What is the time complexity of a recursive Fibonacci approach versus an iterative one?", "How can memoization (caching) improve the performance of Fibonacci generation?", "What is the Golden Ratio and how does it relate to this sequence?"],
    8: ["How do you handle trailing zeros when reversing a number?", "What happens if reversing the number causes integer overflow?", "Why use a while loop instead of a for loop here?"],
    9: ["Why is converting the number to a string often considered less efficient?", "Can you check if a number is a palindrome by only reversing half of it?", "How do negative numbers behave in this context?"],
    10: ["Why do we only need to check for factors up to the square root of the number?", "What are the edge cases for prime number checking (e.g., 0, 1, negative numbers)?", "How can you optimize this further by skipping even numbers?"],
    11: ["What is the Sieve of Eratosthenes and how does it improve finding prime ranges?", "What is the time complexity of checking every number individually?", "How does space complexity factor into range-based prime generation?"],
    12: ["What is the Euclidean algorithm for finding the GCD?", "How does the modulo-based Euclidean algorithm compare to the subtraction-based one?", "Can GCD be used to simplify fractions in a program?"],
    13: ["How does the formula (A * B) / GCD(A, B) help in finding the LCM?", "Why might the multiplication step cause an integer overflow?", "How would you find the LCM of an array of numbers?"],
    14: ["Why does dividing by 10 continuously count the digits?", "Can you solve this mathematically using logarithms instead of a loop?", "How do negative numbers affect the digit count?"],
    15: ["What does the modulo 10 operation extract from the number?", "Is there a recursive way to find the sum of digits?", "What if the number is stored as a string instead of an int?"],
    16: ["What defines an Armstrong number (Narcissistic number)?", "Why is it important to count the total digits first?", "Can you use the Math.pow() function, and what are its performance implications?"],
    17: ["What is a perfect number and how does it relate to its divisors?", "Do we need to check divisors up to N, or is N/2 sufficient?", "Are all known perfect numbers even?"],
    18: ["How do nested loops help when printing tables for multiple numbers?", "What is the time complexity of printing an N x M table?", "How would you format the output to align perfectly in columns?"],
    19: ["How do outer loops and inner loops coordinate to form pyramid patterns?", "Why is keeping track of whitespace crucial for pyramid shapes?", "How would you invert the pyramid to point downwards?"],
    20: ["What is the relationship between the row number and the number of stars?", "How do you construct an empty box pattern with borders only?", "Is it possible to use a single loop and string manipulation for patterns?"],
    21: ["How do you initialize the 'max' variable safely? (e.g. Integer.MIN_VALUE)", "What is the time complexity to find the maximum in an unsorted array?", "Can you find the largest element in O(log N) if the array is sorted?"],
    22: ["Why initialize 'min' with the first element instead of 0?", "What happens if the array is empty?", "How can you find both the min and max in a single pass?"],
    23: ["How can you find the second largest element in a single pass (O(N))?", "What happens if all elements in the array are identical?", "Why is sorting the array first (O(N log N)) less optimal here?"],
    24: ["How can a HashSet or HashMap optimize finding duplicates?", "What is the limitation of using nested loops (O(N^2)) for finding duplicates?", "If the array contains numbers from 1 to N, can you find duplicates without extra space?"],
    25: ["How does using a HashSet easily remove duplicates?", "If the array is sorted, how can the Two-Pointer technique do this in-place?", "What happens to the remaining empty slots if you do it in-place?"]
}

with open(r'd:\rohit\proofstack-dev\src\data\zeroToHeroJava.ts', 'r', encoding='utf-8') as f:
    content = f.read()

def replacer(match):
    id_str = match.group(1)
    q_id = int(id_str)
    full_match = match.group(0)
    if q_id in questions and "explanationQuestions" not in full_match:
        qs = questions[q_id]
        qs_str = ",\n    explanationQuestions: [\n" + ",\n".join([f'      "{q}"' for q in qs]) + "\n    ]"
        return re.sub(r'(active:\s*true,?)', r'\1' + qs_str, full_match)
    return full_match

new_content = re.sub(r'\{\s*id:\s*(\d+),.*?active:\s*true,?\s*\}', replacer, content, flags=re.DOTALL)

with open(r'd:\rohit\proofstack-dev\src\data\zeroToHeroJava.ts', 'w', encoding='utf-8') as f:
    f.write(new_content)

print("Done inserting questions!")
