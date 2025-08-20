/**
 * @file m1-01-primitive-types.ts
 * @author Your Name <you@example.com>
 * @date 2025-08-14
 *
 * @description A brief, one-sentence summary of the exercise's purpose.
 * This exercise demonstrates the 7 primitive data types in JavaScript and how
 * to identify them using the `typeof` operator. Understanding these fundamental
 * types is the first step to mastering JavaScript and TypeScript.
 */

// @learning-objective: Be able to identify all 7 of JavaScript's primitive data types and predict the output of the `typeof` operator for each.

// -----------------------------------------------------------------------------
// Instructions
// -----------------------------------------------------------------------------
// 1. Read the 'Code Demonstration' section to understand the 7 primitive types.
// 2. In the 'Student Exercise' section, predict the output of each `console.log`
//    statement. Write your prediction in the comment provided.
// 3. Run the file using `npm run tsc -- <path_to_file>` followed by
//    `node <path_to_js_file>` and compare your prediction with the actual output.
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Code Demonstration
// -----------------------------------------------------------------------------
// This section demonstrates each of JavaScript's 7 primitive data types.

console.log("--- Code Demonstration ---");

// 1. string: A sequence of characters.
let myName = "Alice";
console.log("Type of myName:", typeof myName);

// 2. number: Both integer and floating-point numbers.
let myAge = 30;
console.log("Type of myAge:", typeof myAge);

// 3. boolean: Represents true or false.
let isLoggedIn = true;
console.log("Type of isLoggedIn:", typeof isLoggedIn);

// 4. undefined: A variable that has been declared but not assigned a value.
let notAssigned;
console.log("Type of notAssigned:", typeof notAssigned);

// 5. null: Represents the intentional absence of any object value.
let noValue = null;
console.log("Type of noValue:", typeof noValue, "(This is a famous quirk!)");

// 6. symbol: A unique and immutable primitive value.
const mySymbol = Symbol("description");
console.log("Type of mySymbol:", typeof mySymbol);

// 7. bigint: For integers of arbitrary precision.
const veryBigNumber = 9007199254740991n;
console.log("Type of veryBigNumber:", typeof veryBigNumber);


// -----------------------------------------------------------------------------
// Student Exercise
// -----------------------------------------------------------------------------
// Predict the output of the following `console.log` statements.

console.log("\n--- Student Exercise ---");

const value1 = "Hello TypeScript";
// Prediction:
console.log("1. Type of value1:", typeof value1);

const value2 = 123.45;
// Prediction:
console.log("2. Type of value2:", typeof value2);

const value3 = false;
// Prediction:
console.log("3. Type of value3:", typeof value3);

let value4;
// Prediction:
console.log("4. Type of value4:", typeof value4);

const value5 = null;
// Prediction:
console.log("5. Type of value5:", typeof value5);

const value6 = Symbol("id");
// Prediction:
console.log("6. Type of value6:", typeof value6);

const value7 = 100n;
// Prediction:
console.log("7. Type of value7:", typeof value7);


// -----------------------------------------------------------------------------
// Expected Output
// -----------------------------------------------------------------------------
/*
--- Code Demonstration ---
Type of myName: string
Type of myAge: number
Type of isLoggedIn: boolean
Type of notAssigned: undefined
Type of noValue: object (This is a famous quirk!)
Type of mySymbol: symbol
Type of veryBigNumber: bigint

--- Student Exercise ---
1. Type of value1: string
2. Type of value2: number
3. Type of value3: boolean
4. Type of value4: undefined
5. Type of value5: object
6. Type of value6: symbol
7. Type of value7: bigint
*/
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Common Mistakes & Tips
// -----------------------------------------------------------------------------
// - Mistake 1: Confusing `null` with `undefined`. `undefined` means a value has not been assigned, while `null` is an intentional assignment of "no value".
// - Tip 1: The most famous quirk in JavaScript is that `typeof null` returns `"object"`. This is a bug from the earliest days of JavaScript that can't be fixed. Remember this special case!
// -----------------------------------------------------------------------------