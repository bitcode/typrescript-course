// @ts-nocheck
// Note: We are disabling TypeScript checks for this file.
// The line `myString[0] = "J"` is intentionally incorrect to demonstrate
// a key JavaScript concept: string immutability. TypeScript correctly
// flags this as an error, but we disable the check to show how JavaScript
// handles it at runtime (by doing nothing).

/**
 * @file m1-05-string-immutability.ts
 * @author Your Name <you@example.com>
 * @date 2025-08-14
 *
 * @description This exercise demonstrates the immutability of primitive types in JavaScript, using strings as an example.
 * Immutability means that once a primitive value is created, it cannot be changed. Operations that seem to
 * modify a primitive actually create a new value in memory.
 */

// @learning-objective: Be able to predict the result of an attempt to "mutate" a string and explain why primitives are immutable.

// -----------------------------------------------------------------------------
// Instructions
// -----------------------------------------------------------------------------
// 1. Read the 'Code Demonstration' to understand string immutability.
// 2. In the 'Student Exercise' section, predict the final value of `originalString`.
// 3. Run the file to verify your prediction.
// 4. Answer the conceptual question in the comments.
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Code Demonstration
// -----------------------------------------------------------------------------
// This shows that attempting to change a character in a string has no effect.

console.log("--- Code Demonstration ---");

let myString = "Hello";
console.log("Original string:", myString);

// This line attempts to change the first character.
// In some languages, this would work. In JavaScript, it fails silently.
myString[0] = "J";

console.log("String after attempting mutation:", myString); // It's still "Hello"!

// To "change" the string, you must create a new one and reassign the variable.
myString = "J" + myString.slice(1);
console.log("String after reassignment:", myString);


// -----------------------------------------------------------------------------
// Student Exercise
// -----------------------------------------------------------------------------
// Predict the final value of `originalString`.

console.log("\n--- Student Exercise ---");

let originalString = "TypeScript";

// A series of operations are performed. Do they change the original string?
originalString.toUpperCase();
originalString.slice(0, 4);
originalString + " Rocks!";

// Prediction for the final value of originalString:
console.log("Final value of originalString:", originalString);


// Conceptual Question:
// If strings are immutable, how does code like `myString = myString + '!'` work?
// Your Answer:


// -----------------------------------------------------------------------------
// Expected Output
// -----------------------------------------------------------------------------
/*
--- Code Demonstration ---
Original string: Hello
String after attempting mutation: Hello
String after reassignment: Jello

--- Student Exercise ---
Final value of originalString: TypeScript
*/
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Common Mistakes & Tips
// -----------------------------------------------------------------------------
// - Mistake: Believing that string methods like `toUpperCase()`, `slice()`, or `replace()` modify the string in-place. They always return a new string.
// - Tip: To see the result of a string method, you must assign its return value to a variable (which can be the same variable). For example: `let str = "hi"; str = str.toUpperCase();`.
// - Tip: This concept of immutability applies to all primitive types (number, boolean, etc.), but it's easiest to demonstrate with strings.
// -----------------------------------------------------------------------------