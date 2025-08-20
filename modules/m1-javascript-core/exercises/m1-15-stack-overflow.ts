/**
 * @file m1-15-stack-overflow.ts
 * @author Your Name <you@example.com>
 * @date 2025-08-14
 *
 * @description This exercise demonstrates a "Maximum call stack size exceeded" error, also known as a stack overflow.
 * This error occurs when there is excessive memory consumption on the call stack,
 * typically caused by a recursive function that does not have a proper base case to terminate.
 */

// @learning-objective: Be able to identify the cause of a stack overflow error and fix it by adding a base case to a recursive function.

// -----------------------------------------------------------------------------
// Instructions
// -----------------------------------------------------------------------------
// 1. Read the 'Code Demonstration' to understand what causes a stack overflow.
// 2. The `countDown` function in the 'Student Exercise' section is buggy.
// 3. Your task is to add a "base case" to the function so that it stops
//    counting down when it reaches zero, preventing the error.
// 4. Run the file to verify your fix.
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Code Demonstration
// -----------------------------------------------------------------------------
// This function will cause a stack overflow because it calls itself forever.

console.log("--- Code Demonstration ---");

function infiniteLoop() {
  // Each call to infiniteLoop adds a new frame to the call stack.
  // With no way to stop, the stack runs out of space.
  infiniteLoop();
}

try {
  // We wrap this in a try...catch block so the program doesn't crash.
  // infiniteLoop(); // Uncomment this line to see the error.
} catch (error) {
  if (error instanceof Error) {
    console.log("Caught a stack overflow error:", error.message);
  }
}


// -----------------------------------------------------------------------------
// Student Exercise
// -----------------------------------------------------------------------------
// Fix the recursive `countDown` function by adding a base case.

console.log("\n--- Student Exercise ---");

/**
 * BUGGY: This function will cause a stack overflow.
 * FIX: Add a base case to stop the recursion when `num` is less than 0.
 * @param num The number to count down from.
 */
function countDown(num: number) {
  // Base case: If the number is negative, stop the recursion.
  if (num < 0) {
    return;
  }

  console.log(num);
  countDown(num - 1); // Recursive call
}

console.log("Starting countdown:");
countDown(5);
console.log("Countdown finished!");


// -----------------------------------------------------------------------------
// Expected Output
// -----------------------------------------------------------------------------
/*
--- Code Demonstration ---
(No output unless the infiniteLoop() is uncommented, in which case it throws an error)

--- Student Exercise ---
Starting countdown:
5
4
3
2
1
0
Countdown finished!
*/
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Common Mistakes & Tips
// -----------------------------------------------------------------------------
// - Mistake: Forgetting the base case. Every recursive function must have a condition that makes it stop calling itself.
// - Mistake: Writing a base case that is never reached. For example, `if (num === -10)` might be missed if the function is called with an even number and decrements by 2.
// - Tip: Recursion is a powerful tool, but it can be dangerous. Always double-check that your base case is correct and will always be met.
// -----------------------------------------------------------------------------