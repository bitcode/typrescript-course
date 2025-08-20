// @ts-nocheck

// EXERCISE: break and continue
//
// `break` and `continue` are two statements that give you more control over
// the execution of a loop.
//
// - `break`: Immediately terminates the entire loop. Execution continues at
//   the first statement *after* the loop.
//
// - `continue`: Skips the rest of the current iteration and proceeds to the
//   next one. The loop's condition is still checked.

// -----------------------------------------------------------------------------
//
// TASK:
//
// 1.  Complete the `findFirstNegativeNumber` function.
// 2.  It takes an array of numbers.
// 3.  It should loop through the array and return the *first* number that is
//     less than 0.
// 4.  Use the `break` statement to exit the loop as soon as the number is found
//     to make the function more efficient.
// 5.  If no negative number is found, it should return `undefined`.
//
// 6.  Complete the `sumPositiveNumbers` function.
// 7.  It takes an array of numbers.
// 8.  It should loop through the array and return the sum of only the positive
//     numbers (and zero).
// 9.  Use the `continue` statement to skip over any negative numbers.

function findFirstNegativeNumber(numbers) {
  let firstNegative = undefined;
  for (const num of numbers) {
    if (num < 0) {
      firstNegative = num;
      break; // Exit the loop as soon as we find what we're looking for
    }
  }
  return firstNegative;
}

function sumPositiveNumbers(numbers) {
  let sum = 0;
  for (const num of numbers) {
    if (num < 0) {
      continue; // Skip the rest of this iteration and go to the next number
    }
    sum += num;
  }
  return sum;
}

// -----------------------------------------------------------------------------
//
// EXAMPLES:
//
// These are examples of how the functions should work.
//
const sampleNumbers = [10, 20, -5, 30, -15, 40];

console.log('--- findFirstNegativeNumber ---');
console.log(`First negative number: ${findFirstNegativeNumber(sampleNumbers)}`); // Expected: -5
console.log(`No negative numbers: ${findFirstNegativeNumber([1, 2, 3])}`); // Expected: undefined

console.log('\n--- sumPositiveNumbers ---');
console.log(`Sum of positives: ${sumPositiveNumbers(sampleNumbers)}`); // Expected: 100 (10 + 20 + 30 + 40)
console.log(`Sum with only negatives: ${sumPositiveNumbers([-1, -2, -3])}`); // Expected: 0

// -----------------------------------------------------------------------------
//
// TIPS & COMMON MISTAKES:
//
// - **`break` vs `return`**: In `findFirstNegativeNumber`, you could also use `return`
//   to exit the loop and the function at the same time. `break` just exits the
//   loop, which is useful if you have more code to run after the loop.
//
// - **`continue` Logic**: When using `continue`, make sure you place it correctly.
//   Any code in the loop *after* the `continue` statement will be skipped for that
//   iteration.
//
// -----------------------------------------------------------------------------
//
// RUN THE EXERCISE:
//
// 1.  Save the file.
// 2.  Open a terminal in this directory.
// 3.  Execute the file using `ts-node`:
//     `ts-node m2-14-break-continue.ts`
// 4.  Check the output against the "Expected" values.
//