/**
 * @file m1-02-typeof-operator.ts
 * @author Your Name <you@example.com>
 * @date 2025-08-14
 *
 * @description This exercise focuses on using the `typeof` operator to check for specific primitive types.
 * The `typeof` operator is a fundamental tool for determining the data type of a variable at runtime,
 * which is essential for writing robust and type-safe code.
 */

// @learning-objective: Be able to implement a function that uses the `typeof` operator to correctly identify the type of a given value.

// -----------------------------------------------------------------------------
// Instructions
// -----------------------------------------------------------------------------
// 1. Read the 'Code Demonstration' section to see how `typeof` is used in practice.
// 2. Complete the 'Student Exercise' section by implementing the `checkType` function.
// 3. Your function should return a string indicating the type of the provided value.
// 4. Run the file and compare your function's output with the 'Expected Output'.
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Code Demonstration
// -----------------------------------------------------------------------------
// The `typeof` operator returns a string indicating the type of the unevaluated operand.

console.log("--- Code Demonstration ---");

const greeting = "Hello";
const year = 2025;

if (typeof greeting === "string") {
  console.log("The greeting is a string.");
}

if (typeof year === "number") {
  console.log("The year is a number.");
}

// It's important to remember the quirk with `null`.
const noData = null;
if (typeof noData === "object") {
  console.log("`typeof null` correctly identified as 'object'.");
}

// -----------------------------------------------------------------------------
// Student Exercise
// -----------------------------------------------------------------------------
// Implement the `checkType` function to return the type of the provided value.

console.log("\n--- Student Exercise ---");

/**
 * Checks the type of a given value.
 * @param value The value to check.
 * @returns A string representing the type of the value.
 */
function checkType(value: any): string {
  // TODO: Use the `typeof` operator to return the type of the `value`.
  return typeof value;
}

// Test cases for your function
console.log(`Type of "Hello World": ${checkType("Hello World")}`);
console.log(`Type of 123: ${checkType(123)}`);
console.log(`Type of true: ${checkType(true)}`);
console.log(`Type of undefined: ${checkType(undefined)}`);
console.log(`Type of null: ${checkType(null)}`);
console.log(`Type of Symbol(): ${checkType(Symbol())}`);
console.log(`Type of 123n: ${checkType(123n)}`);
console.log(`Type of {}: ${checkType({})}`);


// -----------------------------------------------------------------------------
// Expected Output
// -----------------------------------------------------------------------------
/*
--- Code Demonstration ---
The greeting is a string.
The year is a number.
`typeof null` correctly identified as 'object'.

--- Student Exercise ---
Type of "Hello World": string
Type of 123: number
Type of true: boolean
Type of undefined: undefined
Type of null: object
Type of Symbol(): symbol
Type of 123n: bigint
Type of {}: object
*/
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Common Mistakes & Tips
// -----------------------------------------------------------------------------
// - Mistake: Not handling the `typeof null === 'object'` edge case. If you need to specifically check for `null`, you must use `value === null`.
// - Tip: `typeof` is an operator, not a function. `typeof value` is preferred over `typeof(value)`.
// - Tip: `typeof` is very useful for basic type checking, but for more complex objects (like arrays, dates), it will just return 'object'. More advanced checks are needed for those.
// -----------------------------------------------------------------------------