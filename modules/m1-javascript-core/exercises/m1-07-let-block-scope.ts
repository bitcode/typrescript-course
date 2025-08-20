/**
 * @file m1-07-let-block-scope.ts
 * @author Your Name <you@example.com>
 * @date 2025-08-14
 *
 * @description This exercise demonstrates the block-scoping behavior of the `let` keyword.
 * Unlike `var`, which is function-scoped, `let` (and `const`) are block-scoped. This means
 * they are only accessible within the block (`{...}`) in which they are defined.
 */

// @learning-objective: Be able to explain the difference between function scope (`var`) and block scope (`let`) and predict when a `ReferenceError` will occur.

// -----------------------------------------------------------------------------
// Instructions
// -----------------------------------------------------------------------------
// 1. Read the 'Code Demonstration' to see the difference between `var` and `let`.
// 2. In the 'Student Exercise' section, predict which `console.log` statement will
//    throw an error.
// 3. Run the file to verify your prediction. You will need to comment out the
//    line that throws an error to see the rest of the output.
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Code Demonstration
// -----------------------------------------------------------------------------
// This shows how `var` is accessible outside its block, but `let` is not.

console.log("--- Code Demonstration ---");

if (true) {
  var functionScopedVar = "I am available outside the block.";
  let blockScopedLet = "I am NOT available outside the block.";
}

console.log("`var` variable:", functionScopedVar); // This works

try {
  // @ts-expect-error: This line is intended to fail. `blockScopedLet` is not
  // accessible here because it is scoped to the `if` block above.
  console.log("`let` variable:", blockScopedLet);
} catch (error) {
  // We must check if 'error' is an instance of Error before accessing properties.
  if (error instanceof Error) {
    console.log("Error trying to access `let` variable:", error.message);
  } else {
    console.log("An unknown error occurred:", error);
  }
}


// -----------------------------------------------------------------------------
// Student Exercise
// -----------------------------------------------------------------------------
// Predict which `console.log` will cause a ReferenceError.

console.log("\n--- Student Exercise ---");

let score = 100;

if (score > 50) {
  let result = "Win";
  console.log("Inside the block, result is:", result);
}

// Prediction for the line below:
// @ts-expect-error: This is the error the student is meant to find. `result`
// is block-scoped to the `if` statement and cannot be accessed here.
console.log("Outside the block, result is:", result);


// -----------------------------------------------------------------------------
// Expected Output
// -----------------------------------------------------------------------------
/*
--- Code Demonstration ---
`var` variable: I am available outside the block.
Error trying to access `let` variable: blockScopedLet is not defined

--- Student Exercise ---
Inside the block, result is: Win
(The next line will throw a ReferenceError: result is not defined)
*/
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Common Mistakes & Tips
// -----------------------------------------------------------------------------
// - Mistake: Forgetting that `let` and `const` are confined to their block. This is a common source of `ReferenceError` for developers new to modern JavaScript.
// - Tip: Any pair of curly braces `{}` can create a new block scope. This includes `if` statements, `for` loops, `while` loops, or even standalone blocks.
// - Tip: Prefer `let` and `const` over `var` in all new code. Block scope is more intuitive and helps prevent bugs related to variable leakage.
// -----------------------------------------------------------------------------