// @ts-nocheck

// EXERCISE: Arithmetic Operators
//
// In this exercise, you will implement a simple calculator function that performs basic arithmetic operations.
// This will help you understand and use JavaScript's arithmetic operators.
//
// The main arithmetic operators are:
// - Addition: `+`
// - Subtraction: `-`
// - Multiplication: `*`
// - Division: `/`
// - Remainder (Modulus): `%`
// - Exponentiation: `**` (ES2016)
//
// There are also unary operators:
// - Increment: `++` (e.g., `x++` or `++x`)
// - Decrement: `--` (e.g., `x--` or `--x`)
// - Unary Negation: `-` (e.g., `-x`)
// - Unary Plus: `+` (e.g., `+x`, attempts to convert to a number)

// -----------------------------------------------------------------------------
//
// TASK:
//
// 1.  Complete the `calculate` function below.
// 2.  It should take three arguments: `a`, `b`, and `operator`.
// 3.  `a` and `b` will be numbers.
// 4.  `operator` will be a string: `'+'`, `'-'`, `'*'`, `'/'`, or `'%'`.
// 5.  The function should perform the specified operation and return the result.
// 6.  You can use an `if/else if/else` chain or a `switch` statement.

function calculate(a, b, operator) {
  if (operator === '+') {
    return a + b;
  } else if (operator === '-') {
    return a - b;
  } else if (operator === '*') {
    return a * b;
  } else if (operator === '/') {
    return a / b;
  } else if (operator === '%') {
    return a % b;
  }
}

// -----------------------------------------------------------------------------
//
// A FEW MORE CONCEPTS:
//
// - **Division by Zero**: In JavaScript, dividing a non-zero number by 0 results in `Infinity` (or `-Infinity`), not an error.
//   `0 / 0` results in `NaN` (Not a Number).
//
// - **Remainder Operator (%)**: It returns the remainder left over when one operand is divided by a second operand.
//   It's very useful for tasks like checking if a number is even or odd (`number % 2`).
//
// - **Increment/Decrement**:
//   - Postfix (`x++`): returns the value *before* incrementing.
//   - Prefix (`++x`): returns the value *after* incrementing.

// -----------------------------------------------------------------------------
//
// EXAMPLES:
//
// These are examples of how the `calculate` function should work.
//
console.log(`10 + 5 = ${calculate(10, 5, '+')}`); // Expected: 15
console.log(`10 - 5 = ${calculate(10, 5, '-')}`); // Expected: 5
console.log(`10 * 5 = ${calculate(10, 5, '*')}`); // Expected: 50
console.log(`10 / 5 = ${calculate(10, 5, '/')}`); // Expected: 2
console.log(`10 % 3 = ${calculate(10, 3, '%')}`); // Expected: 1

// -----------------------------------------------------------------------------
//
// TIPS & COMMON MISTAKES:
//
// - **Mistake**: Forgetting to handle all possible operators, or having a typo in the operator string check.
// - **Tip**: Consider what should happen if an invalid operator is passed. For this exercise, you don't need to handle it,
//   but in a real-world application, you'd want to return `null`, `undefined`, or throw an error.
// - **Mistake**: Confusing assignment (`=`) with comparison (`==` or `===`). Inside your `if` or `switch`, you'll be comparing the `operator` variable.
//
// -----------------------------------------------------------------------------
//
// RUN THE EXERCISE:
//
// 1.  Save the file.
// 2.  Open a terminal in this directory.
// 3.  Execute the file using `ts-node`:
//     `ts-node m2-01-arithmetic-operators.ts`
// 4.  Check the output against the "Expected" values.
//