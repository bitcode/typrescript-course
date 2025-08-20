// @ts-nocheck

// EXERCISE: for Loop Basics
//
// The `for` loop is a fundamental construct for performing repetitive tasks.
// It's particularly useful when you know exactly how many times you want to loop.
//
// The syntax for a classic `for` loop is:
// for (initialization; condition; final-expression) {
//   // code to be executed in each iteration
// }
//
// - **initialization**: Executed once before the loop starts. Often used to declare a counter variable (e.g., `let i = 0`).
// - **condition**: Evaluated before each iteration. If it's `true`, the loop continues. If `false`, the loop stops.
// - **final-expression**: Executed at the end of each iteration. Typically used to increment the counter (e.g., `i++`).

// -----------------------------------------------------------------------------
//
// TASK:
//
// 1.  Complete the `sumNumbersUpTo` function.
// 2.  It takes one argument, `n`, which is a positive integer.
// 3.  The function should use a `for` loop to calculate the sum of all integers
//     from 1 up to and including `n`.
// 4.  For example, if `n` is 4, the function should calculate 1 + 2 + 3 + 4.
//
// 5.  Complete the `printNumbers` function.
// 6.  It takes one argument, `n`.
// 7.  It should use a `for` loop to print each number from 1 to `n` on a new line.

function sumNumbersUpTo(n) {
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    sum += i;
  }
  return sum;
}

function printNumbers(n) {
  for (let i = 1; i <= n; i++) {
    console.log(i);
  }
}

// -----------------------------------------------------------------------------
//
// EXAMPLES:
//
// These are examples of how the functions should work.
//
console.log('--- sumNumbersUpTo ---');
console.log(`Sum up to 4: ${sumNumbersUpTo(4)}`);   // Expected: 10
console.log(`Sum up to 10: ${sumNumbersUpTo(10)}`); // Expected: 55
console.log(`Sum up to 1: ${sumNumbersUpTo(1)}`);   // Expected: 1

console.log('\n--- printNumbers ---');
console.log('Printing numbers up to 5:');
printNumbers(5);
// Expected output:
// 1
// 2
// 3
// 4
// 5

// -----------------------------------------------------------------------------
//
// TIPS & COMMON MISTAKES:
//
// - **Off-by-One Errors**: Be very careful with your loop's condition.
//   `i < n` will loop `n` times (from 0 to n-1).
//   `i <= n` will loop `n+1` times (from 0 to n).
//   For this exercise, you want to include `n` in your calculations.
//
// - **Initialization**: Don't forget to initialize your accumulator variable (e.g., `let sum = 0;`)
//   *before* the loop starts.
//
// -----------------------------------------------------------------------------
//
// RUN THE EXERCISE:
//
// 1.  Save the file.
// 2.  Open a terminal in this directory.
// 3.  Execute the file using `ts-node`:
//     `ts-node m2-11-for-loop-basics.ts`
// 4.  Check the output against the "Expected" values.
//