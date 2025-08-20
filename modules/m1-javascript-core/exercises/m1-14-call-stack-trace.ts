/**
 * @file m1-14-call-stack-trace.ts
 * @author Your Name <you@example.com>
 * @date 2025-08-14
 *
 * @description This exercise demonstrates the JavaScript Call Stack.
 * The call stack is a mechanism for the interpreter to keep track of its place
 * in a script that calls multiple functions. It follows a "Last-In, First-Out"
 * (LIFO) principle.
 */

// @learning-objective: Be able to manually trace the call stack for a set of nested function calls and predict the exact order of execution.

// -----------------------------------------------------------------------------
// Instructions
// -----------------------------------------------------------------------------
// 1. Read the 'Code Demonstration' to understand the LIFO (Last-In, First-Out)
//    nature of the call stack.
// 2. In the 'Student Exercise' section, predict the exact sequence of the
//    `console.log` statements.
// 3. Run the file to verify your prediction.
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Code Demonstration
// -----------------------------------------------------------------------------
// Each function call is "pushed" onto the stack. When a function finishes,
// it is "popped" off the stack.

console.log("--- Code Demonstration ---");

function first() {
  console.log("Entering first()..."); // Pushed to stack
  second();
  console.log("...Leaving first()");  // Popped from stack
}

function second() {
  console.log("  Entering second()..."); // Pushed to stack
  third();
  console.log("  ...Leaving second()");  // Popped from stack
}

function third() {
  console.log("    Entering third()..."); // Pushed to stack
  console.log("    ...Leaving third()");  // Popped from stack
}

console.log("Script start");
first();
console.log("Script end");


// -----------------------------------------------------------------------------
// Student Exercise
// -----------------------------------------------------------------------------
// Predict the exact order of the logs from the following function calls.

console.log("\n--- Student Exercise ---");

function processOrder() {
  console.log("1. Processing order...");
  validatePayment();
  console.log("5. Order processed.");
}

function validatePayment() {
  console.log("2. Validating payment...");
  checkInventory();
  console.log("4. Payment validated.");
}

function checkInventory() {
  console.log("3. Checking inventory...");
}

// Prediction of the log order (write the numbers 1 through 5):
// Your Answer:
processOrder();


// -----------------------------------------------------------------------------
// Expected Output
// -----------------------------------------------------------------------------
/*
--- Code Demonstration ---
Script start
Entering first()...
  Entering second()...
    Entering third()...
    ...Leaving third()
  ...Leaving second()
...Leaving first()
Script end

--- Student Exercise ---
1. Processing order...
2. Validating payment...
3. Checking inventory...
4. Payment validated.
5. Order processed.
*/
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Common Mistakes & Tips
// -----------------------------------------------------------------------------
// - Mistake: Predicting the wrong order of execution, for example, thinking all "Entering" logs appear before any "Leaving" logs.
// - Tip: Think of the call stack like a stack of plates. You can only add a new plate to the top (`push`) and take a plate from the top (`pop`). A function cannot finish until all the functions it has called have finished.
// - Tip: You can use the "Call Stack" view in your browser's or editor's debugger to visualize this process in real-time. It's a powerful tool for understanding code flow.
// -----------------------------------------------------------------------------