/**
 * @file m1-11-stack-primitives.ts
 * @author Your Name <you@example.com>
 * @date 2025-08-14
 *
 * @description This exercise demonstrates how primitive types are stored on the stack.
 * When a primitive value is assigned from one variable to another, the value is
 * copied. This is known as "copy by value". Each variable holds its own,
 * independent copy of the data.
 */

// @learning-objective: Be able to predict the outcome of reassigning a primitive variable and explain how this relates to stack memory.

// -----------------------------------------------------------------------------
// Instructions
// -----------------------------------------------------------------------------
// 1. Read the 'Code Demonstration' to understand how primitives are copied.
// 2. In the 'Student Exercise' section, predict the final values of `scoreA`
//    and `scoreB`.
// 3. Run the file to verify your prediction.
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Code Demonstration
// -----------------------------------------------------------------------------
// This shows that changing one primitive variable does not affect another.

console.log("--- Code Demonstration ---");

let a = 100;
// The value of `a` (100) is copied and placed into `b`.
// `a` and `b` are now two independent variables on the stack.
let b = a;

console.log(`Initial values: a = ${a}, b = ${b}`);

// Changing `a` has no effect on `b`.
a = 99;
console.log(`After changing a: a = ${a}, b = ${b}`);

// Changing `b` has no effect on `a`.
b = 50;
console.log(`After changing b: a = ${a}, b = ${b}`);


// -----------------------------------------------------------------------------
// Student Exercise
// -----------------------------------------------------------------------------
// Predict the final values of the variables.

console.log("\n--- Student Exercise ---");

let scoreA = 75;
let scoreB = scoreA; // scoreB gets a copy of scoreA's value.
let scoreC = scoreB; // scoreC gets a copy of scoreB's value.

console.log(`Initial scores: A=${scoreA}, B=${scoreB}, C=${scoreC}`);

scoreA = 80;
scoreC = 90;

// Prediction for scoreA:
// Prediction for scoreB:
// Prediction for scoreC:
console.log(`Final scores: A=${scoreA}, B=${scoreB}, C=${scoreC}`);


// -----------------------------------------------------------------------------
// Expected Output
// -----------------------------------------------------------------------------
/*
--- Code Demonstration ---
Initial values: a = 100, b = 100
After changing a: a = 99, b = 100
After changing b: a = 99, b = 50

--- Student Exercise ---
Initial scores: A=75, B=75, C=75
Final scores: A=80, B=75, C=90
*/
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Common Mistakes & Tips
// -----------------------------------------------------------------------------
// - Mistake: Expecting a change in one variable to affect the other, as if they were linked. This is the behavior for objects (heap), not primitives (stack).
// - Tip: Think of the stack as a neat, orderly pile of boxes. When you do `let b = a;`, you are looking at the value in box `a` and putting a copy of it into a new box `b`. The boxes are not connected.
// - Tip: This "copy by value" behavior applies to all 7 primitive types: string, number, boolean, null, undefined, symbol, and bigint.
// -----------------------------------------------------------------------------