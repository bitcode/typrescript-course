/**
 * @file m1-04-number-precision.ts
 * @author Your Name <you@example.com>
 * @date 2025-08-14
 *
 * @description This exercise demonstrates the floating-point precision issues inherent in JavaScript's number type.
 * JavaScript uses the IEEE 754 standard for numbers, which can lead to small inaccuracies
 * when performing arithmetic with decimal numbers.
 */

// @learning-objective: Be able to recognize and explain why floating-point arithmetic in JavaScript can produce imprecise results.

// -----------------------------------------------------------------------------
// Instructions
// -----------------------------------------------------------------------------
// 1. Read the 'Code Demonstration' to see a classic example of number imprecision.
// 2. In the 'Student Exercise' section, predict the outcome of the calculations.
// 3. Run the file to see the actual results and compare them with your predictions.
// 4. Answer the conceptual question in the comments.
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Code Demonstration
// -----------------------------------------------------------------------------
// This shows the most common example of floating-point inaccuracy.

console.log("--- Code Demonstration ---");

const result = 0.1 + 0.2;
console.log(`0.1 + 0.2 = ${result}`);
console.log(`Is 0.1 + 0.2 === 0.3?`, result === 0.3);

// Why does this happen? Because numbers like 0.1 and 0.2 cannot be represented
// perfectly in binary, similar to how 1/3 cannot be represented perfectly in
// decimal (0.333...). The computer has to round, leading to tiny errors.

// -----------------------------------------------------------------------------
// Student Exercise
// -----------------------------------------------------------------------------
// Predict the output of the following calculations.

console.log("\n--- Student Exercise ---");

// Calculation 1
const calc1 = 0.1 * 0.2;
// Prediction:
console.log("1. 0.1 * 0.2 =", calc1);

// Calculation 2
const calc2 = (0.1 + 0.2) - 0.3;
// Prediction:
console.log("2. (0.1 + 0.2) - 0.3 =", calc2);

// Calculation 3
const calc3 = 9999999999999999; // 16 nines
// Prediction:
console.log("3. A large integer:", calc3);


// Conceptual Question:
// How can you safely compare floating-point numbers for equality?
// Your Answer:


// -----------------------------------------------------------------------------
// Expected Output
// -----------------------------------------------------------------------------
/*
--- Code Demonstration ---
0.1 + 0.2 = 0.30000000000000004
Is 0.1 + 0.2 === 0.3? false

--- Student Exercise ---
1. 0.1 * 0.2 = 0.020000000000000004
2. (0.1 + 0.2) - 0.3 = 5.551115123125783e-17
3. A large integer: 10000000000000000
*/
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Common Mistakes & Tips
// -----------------------------------------------------------------------------
// - Mistake: Directly comparing floating-point numbers for equality (`===`). This is unreliable due to precision issues.
// - Tip: To compare floats, check if the absolute difference between them is smaller than a tiny number (an "epsilon"). For example: `Math.abs(a - b) < Number.EPSILON`.
// - Tip: For financial calculations where precision is critical, do not use the `number` type. Instead, work with integers (e.g., store cents instead of dollars) or use a dedicated library like `decimal.js`.
// - Tip: The `bigint` type was introduced to handle integers larger than `Number.MAX_SAFE_INTEGER` (2^53 - 1), as seen with `calc3`.
// -----------------------------------------------------------------------------