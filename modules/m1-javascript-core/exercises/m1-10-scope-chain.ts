/**
 * @file m1-10-scope-chain.ts
 * @author Your Name <you@example.com>
 * @date 2025-08-14
 *
 * @description This exercise demonstrates the concept of the scope chain.
 * When a variable is accessed, JavaScript starts looking for it in the current scope.
 * If it's not found, it looks in the outer scope, and so on, up to the global scope.
 * This chain of scopes is called the scope chain.
 */

// @learning-objective: Be able to trace the scope chain to predict which variable will be accessed in a nested function structure.

// -----------------------------------------------------------------------------
// Instructions
// -----------------------------------------------------------------------------
// 1. Read the 'Code Demonstration' to understand how the scope chain works.
// 2. In the 'Student Exercise' section, predict the output of the `console.log`
//    statements inside the nested functions.
// 3. Run the file to verify your predictions.
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Code Demonstration
// -----------------------------------------------------------------------------
// This shows how nested functions access variables from outer scopes.

console.log("--- Code Demonstration ---");

const globalVar = "I am global";

function outerFunction() {
  const outerVar = "I am from the outer function";

  function innerFunction() {
    const innerVar = "I am from the inner function";
    // This function has access to all three variables:
    console.log(innerVar);    // Found in its own scope.
    console.log(outerVar);    // Found in the outer function's scope.
    console.log(globalVar);   // Found in the global scope.
  }

  innerFunction();
}

outerFunction();


// -----------------------------------------------------------------------------
// Student Exercise
// -----------------------------------------------------------------------------
// Predict the output of this more complex scope chain example.

console.log("\n--- Student Exercise ---");

let a = "A (Global)";

function level1() {
  let b = "B (L1)";

  function level2() {
    let c = "C (L2)";

    function level3() {
      let d = "D (L3)";
      // Prediction for this log:
      console.log("L3:", a, b, c, d);
    }

    level3();
    // Prediction for this log:
    console.log("L2:", a, b, c);
  }

  level2();
  // Prediction for this log:
  console.log("L1:", a, b);
}

level1();


// -----------------------------------------------------------------------------
// Expected Output
// -----------------------------------------------------------------------------
/*
--- Code Demonstration ---
I am from the inner function
I am from the outer function
I am global

--- Student Exercise ---
L3: A (Global) B (L1) C (L2) D (L3)
L2: A (Global) B (L1) C (L2)
L1: A (Global) B (L1)
*/
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Common Mistakes & Tips
// -----------------------------------------------------------------------------
// - Mistake: Thinking an outer function can access variables from an inner function. The scope chain only works one way: from inner to outer.
// - Tip: This is called "lexical scoping". "Lexical" means the scope is defined by where the function is written in the code, not by where it is called.
// - Tip: Variable "shadowing" occurs when an inner scope defines a variable with the same name as one in an outer scope. The inner variable will be used, "shadowing" the outer one.
// -----------------------------------------------------------------------------