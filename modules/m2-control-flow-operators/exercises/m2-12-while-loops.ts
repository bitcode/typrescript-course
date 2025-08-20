// @ts-nocheck

// EXERCISE: while Loops
//
// The `while` loop is used for repeating a block of code as long as a specified
// condition is true. It's ideal when you don't know in advance how many times
// you need to loop.
//
// The syntax is:
// while (condition) {
//   // code to execute
// }
//
// The condition is checked *before* each iteration. If it's false initially,
// the loop will never execute.

// -----------------------------------------------------------------------------
//
// TASK:
//
// 1.  Complete the `countDown` function.
// 2.  It takes one argument, `start`, a positive integer.
// 3.  The function should use a `while` loop to log a countdown from the `start`
//     number down to 1, and then finally log "Blast off!".
//
// 4.  Complete the `findFirstMultiple` function.
// 5.  It takes two arguments: `divisor` and `startAt`.
// 6.  It should use a `while` loop to find the first number greater than or equal
//     to `startAt` that is evenly divisible by `divisor`.
// 7.  The function should return this number.

function countDown(start) {
  let i = start;
  while (i > 0) {
    console.log(`${i}...`);
    i--;
  }
  console.log('Blast off!');
}

function findFirstMultiple(divisor, startAt) {
  let num = startAt;
  while (num % divisor !== 0) {
    num++;
  }
  return num;
}

// -----------------------------------------------------------------------------
//
// EXAMPLES:
//
// These are examples of how the functions should work.
//
console.log('--- countDown ---');
countDown(5);
// Expected output:
// 5...
// 4...
// 3...
// 2...
// 1...
// Blast off!

console.log('\n--- findFirstMultiple ---');
console.log(`First multiple of 7 at or after 50: ${findFirstMultiple(7, 50)}`); // Expected: 56
console.log(`First multiple of 13 at or after 100: ${findFirstMultiple(13, 100)}`); // Expected: 104
console.log(`First multiple of 5 at or after 25: ${findFirstMultiple(5, 25)}`); // Expected: 25

// -----------------------------------------------------------------------------
//
// TIPS & COMMON MISTAKES:
//
// - **Infinite Loops**: The most common mistake with `while` loops is creating an
//   infinite loop. This happens if the condition never becomes false. Always make
//   sure that something inside the loop is working towards making the condition false.
//   (e.g., by incrementing or decrementing a counter).
//
// - **"Off-the-Rails" Variables**: Ensure the variable you're checking in the condition
//   is the same one you're updating inside the loop.
//
// -----------------------------------------------------------------------------
//
// RUN THE EXERCISE:
//
// 1.  Save the file.
// 2.  Open a terminal in this directory.
// 3.  Execute the file using `ts-node`:
//     `ts-node m2-12-while-loops.ts`
// 4.  Check the output against the "Expected" values.
//