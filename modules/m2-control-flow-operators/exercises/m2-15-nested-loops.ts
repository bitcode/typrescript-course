// @ts-nocheck

// EXERCISE: Nested Loops
//
// Nested loops are loops inside of other loops. They are commonly used for
// working with two-dimensional data, like matrices (grids of numbers) or for
// finding pairs of elements within a single dataset.
//
// For every one iteration of the outer loop, the inner loop completes its
// entire cycle.

// -----------------------------------------------------------------------------
//
// TASK:
//
// 1.  Complete the `printMultiplicationTable` function.
// 2.  It should use nested `for` loops to print a multiplication table
//     from 1x1 up to 10x10 to the console.
// 3.  The output should be formatted in a grid. You can build up each row
//     as a string and then log it.
//
// 4.  Complete the `findPairs` function.
// 5.  It takes an array of numbers and a target sum.
// 6.  It should use nested loops to find and return all pairs of *distinct*
//     elements in the array that add up to the target sum.
// 7.  The result should be an array of pairs, e.g., `[[1, 9], [2, 8]]`.
// 8.  The inner loop should start one index ahead of the outer loop to avoid
//     duplicate pairs and comparing an element with itself.

function printMultiplicationTable() {
  for (let i = 1; i <= 10; i++) {
    let row = '';
    for (let j = 1; j <= 10; j++) {
      row += (i * j) + '\t';
    }
    console.log(row);
  }
}

function findPairs(numbers, targetSum) {
  const pairs = [];
  for (let i = 0; i < numbers.length; i++) {
    for (let j = i + 1; j < numbers.length; j++) {
      if (numbers[i] + numbers[j] === targetSum) {
        pairs.push([numbers[i], numbers[j]]);
      }
    }
  }
  return pairs;
}

// -----------------------------------------------------------------------------
//
// EXAMPLES:
//
// These are examples of how the functions should work.
//
console.log('--- printMultiplicationTable ---');
printMultiplicationTable();
// Expected output:
// 1   2   3   4   5   6   7   8   9   10
// 2   4   6   8   10  12  14  16  18  20
// ...and so on, up to the 10s row.

console.log('\n--- findPairs ---');
const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9];
console.log(`Pairs that sum to 10: ${JSON.stringify(findPairs(nums, 10))}`);
// Expected: [[1,9],[2,8],[3,7],[4,6]]

// -----------------------------------------------------------------------------
//
// TIPS & COMMON MISTAKES:
//
// - **Nested Loop Performance**: Be aware that nested loops can be computationally
//   expensive. If the outer loop runs N times and the inner loop runs M times,
//   the code inside the inner loop will run N * M times.
//
// - **Distinct Pairs**: In `findPairs`, starting the inner loop at `j = i + 1`
//   is a common and efficient pattern for finding unique pairs in an array.
//
// -----------------------------------------------------------------------------
//
// RUN THE EXERCISE:
//
// 1.  Save the file.
// 2.  Open a terminal in this directory.
// 3.  Execute the file using `ts-node`:
//     `ts-node m2-15-nested-loops.ts`
// 4.  Check the output against the "Expected" values.
//