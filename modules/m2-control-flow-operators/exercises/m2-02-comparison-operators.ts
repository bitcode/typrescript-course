// @ts-nocheck

// EXERCISE: Comparison Operators
//
// In this exercise, you will use comparison operators to compare values.
// This is a fundamental part of building any logic that involves decision-making.
//
// The main comparison operators are:
// - Strict Equality: `===` (returns true if operands are equal *and* of the same type)
// - Strict Inequality: `!==` (returns true if operands are not equal *or* not of the same type)
// - Greater Than: `>`
// - Less Than: `<`
// - Greater Than or Equal: `>=`
// - Less Than or Equal: `<=`
//
// It is strongly recommended to ALWAYS use strict equality/inequality (`===` and `!==`)
// over loose equality/inequality (`==` and `!=`). Loose comparison performs type coercion,
// which can lead to unpredictable results (e.g., `77 == '77'` is true).

// -----------------------------------------------------------------------------
//
// TASK:
//
// 1.  Complete the `compare` function below.
// 2.  It should take two arguments, `a` and `b`.
// 3.  The function should return one of the following strings:
//     - "`a` is greater than `b`"
//     - "`a` is less than `b`"
//     - "`a` is equal to `b`"
// 4.  Use an `if/else if/else` structure to check the relationship between `a` and `b`.

function compare(a, b) {
  if (a > b) {
    return `${a} is greater than ${b}`;
  } else if (a < b) {
    return `${a} is less than ${b}`;
  } else {
    return `${a} is equal to ${b}`;
  }
}

// -----------------------------------------------------------------------------
//
// EXAMPLES:
//
// These are examples of how the `compare` function should work.
//
console.log(compare(10, 5));   // Expected: "10 is greater than 5"
console.log(compare(5, 10));   // Expected: "5 is less than 10"
console.log(compare(10, 10));  // Expected: "10 is equal to 10"
console.log(compare(-1, 0));   // Expected: "-1 is less than 0"

// -----------------------------------------------------------------------------
//
// TIPS & COMMON MISTAKES:
//
// - **Mistake**: Using the assignment operator (`=`) instead of a comparison operator (`===`).
//   `if (a = b)` would assign `b` to `a` and then check the truthiness of the new `a`, which is not what you want.
// - **Tip**: The order of your `if/else if` checks matters. Checking for equality first versus last can change your code structure,
//   but as long as all cases are handled, the result will be the same.
// - **Mistake**: Forgetting to handle the equality case, leading to `undefined` being returned if `a` and `b` are equal.
//
// -----------------------------------------------------------------------------
//
// RUN THE EXERCISE:
//
// 1.  Save the file.
// 2.  Open a terminal in this directory.
// 3.  Execute the file using `ts-node`:
//     `ts-node m2-02-comparison-operators.ts`
// 4.  Check the output against the "Expected" values.
//