/**
 * @file m1-09-temporal-dead-zone.ts
 * @author Your Name <you@example.com>
 * @date 2025-08-14
 *
 * @description This exercise demonstrates the Temporal Dead Zone (TDZ).
 * While `let` and `const` declarations are hoisted, they are not initialized.
 * The period between entering scope and the variable's declaration is the TDZ.
 * Accessing the variable in the TDZ results in a `ReferenceError`.
 */

// @learning-objective: Be able to identify code that will throw a `ReferenceError` due to the Temporal Dead Zone and explain why it happens.

// -----------------------------------------------------------------------------
// Instructions
// -----------------------------------------------------------------------------
// 1. Read the 'Code Demonstration' to understand the TDZ.
// 2. In the 'Student Exercise' section, identify the line that will cause a
//    `ReferenceError`.
// 3. Comment out the problematic line and run the file to see the code execute
//    without errors.
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Code Demonstration
// -----------------------------------------------------------------------------
// This shows the difference in behavior between `var` and `let` regarding the TDZ.

console.log("--- Code Demonstration ---");

// With `var`, the variable is hoisted and initialized with `undefined`.
console.log(`Value of hoistedVar:`, hoistedVar); // No error, logs `undefined`
var hoistedVar = "I'm a var";

// With `let`, the variable is hoisted but remains in the TDZ until declaration.
try {
  // @ts-expect-error: This is the intended error to demonstrate the TDZ.
  console.log(`Value of tdzLet:`, tdzLet); // This line throws a ReferenceError
} catch (error) {
  if (error instanceof Error) {
    console.log("Error accessing `let` in TDZ:", error.message);
  }
}
let tdzLet = "I'm a let"; // The TDZ for `tdzLet` ends here.
console.log("Value of tdzLet after declaration:", tdzLet);


// -----------------------------------------------------------------------------
// Student Exercise
// -----------------------------------------------------------------------------
// Identify the line that causes a `ReferenceError` due to the TDZ.

console.log("\n--- Student Exercise ---");

const greeting = "Hello";

function greet() {
  // The TDZ for `name` starts here at the beginning of the function scope.

  // Line 1
  // @ts-expect-error: This is the intended error. `name` is in the TDZ here.
  console.log(greeting + ", " + name);

  // The TDZ for `name` ends here.
  let name = "Alice";
}

// Prediction: Which line will cause an error?
// Your Answer:

try {
  greet();
} catch (error) {
  if (error instanceof Error) {
    console.log("Caught expected error:", error.message);
  }
}


// -----------------------------------------------------------------------------
// Expected Output
// -----------------------------------------------------------------------------
/*
--- Code Demonstration ---
Value of hoistedVar: undefined
Error accessing `let` in TDZ: Cannot access 'tdzLet' before initialization
Value of tdzLet after declaration: I'm a let

--- Student Exercise ---
Caught expected error: Cannot access 'name' before initialization
*/
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Common Mistakes & Tips
// -----------------------------------------------------------------------------
// - Mistake: Expecting `let` and `const` to behave like `var` and return `undefined` before their declaration.
// - Tip: The TDZ exists to help you catch bugs. Accessing a variable before it's declared is often a mistake, and the TDZ turns this into a loud error instead of a silent `undefined` value.
// - Tip: The TDZ is "temporal" (time-based), not just "spatial" (location-based). It's about the time between entering scope and the declaration being executed.
// -----------------------------------------------------------------------------