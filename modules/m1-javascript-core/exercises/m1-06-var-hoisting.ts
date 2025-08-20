/**
 * @file m1-06-var-hoisting.ts
 * @author Your Name <you@example.com>
 * @date 2025-08-14
 *
 * @description This exercise demonstrates variable hoisting with the `var` keyword.
 * Hoisting is JavaScript's behavior of moving declarations to the top of their
 * containing scope before code execution. With `var`, the declaration is hoisted,
 * but the initialization is not.
 */

// @learning-objective: Be able to predict the output of code that uses a `var`-declared variable before its initialization and explain hoisting.

// -----------------------------------------------------------------------------
// Instructions
// -----------------------------------------------------------------------------
// 1. Read the 'Code Demonstration' to understand how `var` hoisting works.
// 2. In the 'Student Exercise' section, predict the output of the `console.log`
//    statements.
// 3. Run the file to verify your predictions.
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Code Demonstration
// -----------------------------------------------------------------------------
// This shows that a `var` declaration is "hoisted" to the top of its scope.

console.log("--- Code Demonstration ---");

// At this point, `myVar` has been declared in memory (due to hoisting)
// but it has not been initialized. So, its value is `undefined`.
console.log("1. Before initialization:", myVar);

var myVar = "I am hoisted!";

// After initialization, it has the assigned value.
console.log("2. After initialization:", myVar);

// The code above is interpreted by the JavaScript engine like this:
/*
  var myVar; // Declaration is hoisted
  console.log("1. Before initialization:", myVar);
  myVar = "I am hoisted!"; // Initialization stays in place
  console.log("2. After initialization:", myVar);
*/


// -----------------------------------------------------------------------------
// Student Exercise
// -----------------------------------------------------------------------------
// Predict the output of the following code block.

console.log("\n--- Student Exercise ---");

function testHoisting() {
  console.log("Inside function, before declaration:", message);
  var message = "Hello from inside the function!";
  console.log("Inside function, after declaration:", message);
}

// Prediction for the first log inside the function:
// Prediction for the second log inside the function:
testHoisting();


// -----------------------------------------------------------------------------
// Expected Output
// -----------------------------------------------------------------------------
/*
--- Code Demonstration ---
1. Before initialization: undefined
2. After initialization: I am hoisted!

--- Student Exercise ---
Inside function, before declaration: undefined
Inside function, after declaration: Hello from inside the function!
*/
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Common Mistakes & Tips
// -----------------------------------------------------------------------------
// - Mistake: Expecting a `ReferenceError` when accessing a `var` before its declaration. This error only happens with `let` and `const` (due to the Temporal Dead Zone).
// - Mistake: Thinking the value assignment is also hoisted. Only the declaration (`var myVar;`) is hoisted.
// - Tip: Because hoisting can lead to unexpected behavior, it is a best practice to always declare variables at the top of their scope. Modern JavaScript development favors `let` and `const` over `var` to avoid these hoisting quirks altogether.
// -----------------------------------------------------------------------------