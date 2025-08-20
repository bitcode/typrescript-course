// @ts-nocheck

// EXERCISE: Operator Precedence
//
// This exercise is about understanding operator precedence, which determines the order
// in which operators are evaluated in a complex expression.
//
// A common mnemonic for arithmetic precedence is PEMDAS/BODMAS:
// 1. Parentheses (or Brackets)
// 2. Exponents (or Orders)
// 3. Multiplication and Division (from left to right)
// 4. Addition and Subtraction (from left to right)
//
// Logical operators also have a precedence order:
// 1. Logical NOT `!`
// 2. Logical AND `&&`
// 3. Logical OR `||`
//
// When in doubt, use parentheses `()` to make the order of operations explicit.
// This makes your code easier to read and less prone to bugs.

// -----------------------------------------------------------------------------
//
// TASK:
//
// 1.  Look at the `expression1`, `expression2`, and `expression3` variables below.
// 2.  For each one, predict the final value *without* running the code.
// 3.  Write your prediction in the comment next to the variable.
// 4.  After you have made all your predictions, run the file to check your answers.
// 5.  Optionally, add parentheses to the expressions to make the evaluation order explicit.

// --- Expression 1: Arithmetic Precedence ---
const expression1 = 5 + 3 * 2 - 8 / 4;
// PREDICTION: 9
// Step 1: 3 * 2 = 6
// Step 2: 8 / 4 = 2
// Step 3: 5 + 6 = 11
// Step 4: 11 - 2 = 9

// --- Expression 2: Logical Precedence ---
const expression2 = true || false && !true;
// PREDICTION: true
// Step 1: !true = false
// Step 2: false && false = false
// Step 3: true || false = true

// --- Expression 3: Mixed Precedence ---
// This one combines arithmetic, comparison, and logical operators.
const a = 10;
const b = 5;
const expression3 = a * b > 40 || a - b === 5 && b < 10;
// PREDICTION: true
// Step 1 (arithmetic): a * b = 50; a - b = 5
// Expression becomes: 50 > 40 || 5 === 5 && 5 < 10
// Step 2 (comparison): 50 > 40 = true; 5 === 5 = true; 5 < 10 = true
// Expression becomes: true || true && true
// Step 3 (logical AND): true && true = true
// Expression becomes: true || true
// Step 4 (logical OR): true || true = true

// -----------------------------------------------------------------------------
//
// CHECK YOUR ANSWERS:
//
// Run the file and compare the output to your predictions.
//
console.log('--- Operator Precedence ---');
console.log(`Expression 1: ${expression1}`);
console.log(`Expression 2: ${expression2}`);
console.log(`Expression 3: ${expression3}`);

// -----------------------------------------------------------------------------
//
// TIPS & COMMON MISTAKES:
//
// - **Mistake**: Evaluating purely from left to right, ignoring precedence.
//   For `5 + 3 * 2`, the result is 11, not 16.
// - **Mistake**: Forgetting that `&&` has higher precedence than `||`.
//   `true || false && false` is `true`, because `false && false` is evaluated first.
// - **Tip**: Comparison operators (`>`, `<`, `===`, etc.) are evaluated before logical operators (`&&`, `||`).
//
// -----------------------------------------------------------------------------
//
// RUN THE EXERCISE:
//
// 1.  Save the file with your predictions.
// 2.  Open a terminal in this directory.
// 3.  Execute the file using `ts-node`:
//     `ts-node m2-04-operator-precedence.ts`
// 4.  How did you do? If you got any wrong, trace the evaluation step-by-step.
//