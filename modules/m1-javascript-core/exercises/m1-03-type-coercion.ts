// @ts-nocheck
// Note: We are disabling TypeScript checks for this file because the goal is to
// demonstrate JavaScript's type coercion behavior, which TypeScript's static
// analysis would normally flag as a potential error.

/**
 * @file m1-03-type-coercion.ts
 * @author Your Name <you@example.com>
 * @date 2025-08-14
 *
 * @description This exercise demonstrates type coercion and the importance of using strict equality (`===`).
 * Type coercion is JavaScript's automatic conversion of values from one data type to another.
 * While sometimes useful, it can lead to unexpected bugs. Using strict equality (`===`) prevents
 * coercion and is generally safer.
 */

// @learning-objective: Be able to explain the difference between loose equality (`==`) and strict equality (`===`) and debug code that uses them incorrectly.

// -----------------------------------------------------------------------------
// Instructions
// -----------------------------------------------------------------------------
// 1. Read the 'Code Demonstration' to see examples of type coercion with `==`.
// 2. In the 'Student Exercise' section, there are several comparisons using `==`.
// 3. Your task is to predict the result of each comparison, then change `==` to
//    `===` and predict the new result.
// 4. Run the file to verify your predictions.
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Code Demonstration
// -----------------------------------------------------------------------------
// Loose equality (`==`) will try to convert values to the same type before comparing.

console.log("--- Code Demonstration ---");

console.log(`7 == "7" is:`, 7 == "7");   // true - string "7" is coerced to number 7
console.log(`true == 1 is:`, true == 1); // true - boolean true is coerced to number 1
console.log(`null == undefined is:`, null == undefined); // true - a special case in the language spec

// Strict equality (`===`) checks for both value and type, without coercion.
console.log(`7 === "7" is:`, 7 === "7"); // false - number is not a string
console.log(`true === 1 is:`, true === 1); // false - boolean is not a number
console.log(`null === undefined is:`, null === undefined); // false - null is not undefined

// -----------------------------------------------------------------------------
// Student Exercise
// -----------------------------------------------------------------------------
// Predict the output, then change `==` to `===` and predict again.

console.log("\n--- Student Exercise ---");

// Comparison 1
const val1A = 10;
const val1B = '10';
// Prediction with `==`:
// Prediction with `===`:
console.log(`1. Is ${val1A} == '${val1B}'?`, val1A == val1B);
console.log(`   Is ${val1A} === '${val1B}'?`, val1A === val1B);


// Comparison 2
const val2A = 0;
const val2B = false;
// Prediction with `==`:
// Prediction with `===`:
console.log(`2. Is ${val2A} == ${val2B}?`, val2A == val2B);
console.log(`   Is ${val2A} === ${val2B}?`, val2A === val2B);

// Comparison 3
const val3A = '';
const val3B = false;
// Prediction with `==`:
// Prediction with `===`:
console.log(`3. Is '' == ${val3B}?`, val3A == val3B);
console.log(`   Is '' === ${val3B}?`, val3A === val3B);

// Comparison 4
const val4A = [];
const val4B = false;
// Prediction with `==`:
// Prediction with `===`:
console.log(`4. Is [] == ${val4B}?`, val4A == val4B);
console.log(`   Is [] === ${val4B}?`, val4A === val4B);


// -----------------------------------------------------------------------------
// Expected Output
// -----------------------------------------------------------------------------
/*
--- Code Demonstration ---
7 == "7" is: true
true == 1 is: true
null == undefined is: true
7 === "7" is: false
true === 1 is: false
null === undefined is: false

--- Student Exercise ---
1. Is 10 == '10'? true
   Is 10 === '10'? false
2. Is 0 == false? true
   Is 0 === false? false
3. Is '' == false? true
   Is '' === false? false
4. Is [] == false? true
   Is [] === false? false
*/
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Common Mistakes & Tips
// -----------------------------------------------------------------------------
// - Mistake: Using `==` out of habit. This can hide bugs where you are comparing variables of different types that you thought were the same.
// - Tip: Always use `===` for comparisons unless you have a very specific and intentional reason to perform type coercion. This makes your code more predictable and easier to debug.
// - Tip: The rules for type coercion can be complex and non-obvious (e.g., `[] == false` is true). Avoid memorizing them by always using strict equality.
// -----------------------------------------------------------------------------