/**
 * @file m3-02-arrow-function-basics.ts
 * @author TypeScript Course <course@example.com>
 * @date 2025-08-15
 *
 * @description This exercise demonstrates arrow function syntax and behavior in TypeScript.
 * It covers implicit returns, parameter syntax variations, and when to use arrow functions
 * versus traditional function expressions, emphasizing TypeScript's enhanced type support.
 */

// @learning-objective: Be able to write arrow functions with various parameter patterns, understand implicit returns, and choose between arrow functions and traditional functions appropriately.

// -----------------------------------------------------------------------------
// Instructions
// -----------------------------------------------------------------------------
// 1. Read the 'Code Demonstration' section to understand arrow function syntax.
// 2. Predict the output of all `console.log` statements.
// 3. Complete the 'Student Exercise' section by converting functions to arrow syntax.
// 4. Run the file using `bun run <path_to_file>` and verify your predictions.
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Code Demonstration
// -----------------------------------------------------------------------------
console.log("--- Code Demonstration: Arrow Function Syntax ---");

// Part 1: Basic Arrow Function Syntax
// Traditional function expression
const traditionalAdd = function(a: number, b: number): number {
    return a + b;
};

// Arrow function equivalent
const arrowAdd = (a: number, b: number): number => {
    return a + b;
};

// Arrow function with implicit return (single expression)
const arrowAddImplicit = (a: number, b: number): number => a + b;

console.log("1. Comparing traditional and arrow functions:");
console.log(`traditionalAdd(3, 4) = ${traditionalAdd(3, 4)}`);
console.log(`arrowAdd(3, 4) = ${arrowAdd(3, 4)}`);
console.log(`arrowAddImplicit(3, 4) = ${arrowAddImplicit(3, 4)}`);

// Part 2: Parameter Syntax Variations
// No parameters
const greet = (): string => "Hello, World!";

// Single parameter (parentheses optional, but recommended for TypeScript)
const square = (x: number): number => x * x;

// Multiple parameters
const multiply = (a: number, b: number): number => a * b;

console.log("\n2. Parameter variations:");
console.log(`greet() = ${greet()}`);
console.log(`square(5) = ${square(5)}`);
console.log(`multiply(6, 7) = ${multiply(6, 7)}`);

// Part 3: Implicit vs Explicit Returns
// Implicit return - single expression, no braces needed
const double = (x: number): number => x * 2;

// Explicit return - multiple statements require braces and return keyword
const processNumber = (x: number): string => {
    const doubled = x * 2;
    const message = `${x} doubled is ${doubled}`;
    return message;
};

// Implicit return with object literal (requires parentheses)
const createPoint = (x: number, y: number) => ({ x, y });

console.log("\n3. Return types:");
console.log(`double(8) = ${double(8)}`);
console.log(`processNumber(8) = ${processNumber(8)}`);
console.log(`createPoint(3, 4) =`, createPoint(3, 4));

// Part 4: Arrow Functions with Array Methods
const numbers: number[] = [1, 2, 3, 4, 5];

// Using arrow functions with array methods
const doubled = numbers.map(n => n * 2);
const evens = numbers.filter(n => n % 2 === 0);
const sum = numbers.reduce((acc, n) => acc + n, 0);

console.log("\n4. Arrow functions with arrays:");
console.log(`Original: [${numbers.join(', ')}]`);
console.log(`Doubled: [${doubled.join(', ')}]`);
console.log(`Evens: [${evens.join(', ')}]`);
console.log(`Sum: ${sum}`);

// Part 5: TypeScript Type Inference with Arrow Functions
// TypeScript can often infer the return type
const addWithInference = (a: number, b: number) => a + b; // inferred as number
const isEven = (n: number) => n % 2 === 0; // inferred as boolean

console.log("\n5. Type inference:");
console.log(`addWithInference(10, 15) = ${addWithInference(10, 15)}`);
console.log(`isEven(7) = ${isEven(7)}`);
console.log(`isEven(8) = ${isEven(8)}`);

// -----------------------------------------------------------------------------
// Student Exercise
// -----------------------------------------------------------------------------
console.log("\n--- Student Exercise ---");

// TODO: Convert the following traditional functions to arrow functions

// 1. Convert this function to an arrow function with implicit return
function subtract(a: number, b: number): number {
    return a - b;
}
const subtractArrow = (a: number, b: number): number => a - b;

// 2. Convert this function to an arrow function with explicit return
function formatName(first: string, last: string): string {
    const fullName = `${first} ${last}`;
    return fullName.toUpperCase();
}
const formatNameArrow = (first: string, last: string): string => {
    const fullName = `${first} ${last}`;
    return fullName.toUpperCase();
};

// 3. Convert this function to an arrow function that returns an object
function createUser(name: string, age: number) {
    return {
        name: name,
        age: age,
        isAdult: age >= 18
    };
}
const createUserArrow = (name: string, age: number) => ({
    name,
    age,
    isAdult: age >= 18
});

// 4. Create arrow functions for array processing
const fruits: string[] = ["apple", "banana", "cherry", "date"];

// TODO: Create an arrow function that returns the length of each string
const getLengths = (arr: string[]) => arr.map(fruit => fruit.length);

// TODO: Create an arrow function that filters strings longer than 5 characters
const getLongFruits = (arr: string[]) => arr.filter(fruit => fruit.length > 5);

// TODO: Create an arrow function that finds the first fruit starting with 'c'
const findFruitStartingWithC = (arr: string[]) => arr.find(fruit => fruit.startsWith('c'));

// Test the converted functions
console.log("Testing converted functions:");
console.log(`subtractArrow(10, 3) = ${subtractArrow(10, 3)}`);
console.log(`formatNameArrow("john", "doe") = ${formatNameArrow("john", "doe")}`);
console.log(`createUserArrow("Alice", 25) =`, createUserArrow("Alice", 25));

console.log("\nArray processing with arrow functions:");
console.log(`Fruit lengths: [${getLengths(fruits).join(', ')}]`);
console.log(`Long fruits: [${getLongFruits(fruits).join(', ')}]`);
console.log(`First fruit starting with 'c': ${findFruitStartingWithC(fruits)}`);

// 5. Chain multiple array operations using arrow functions
const processNumbers = (numbers: number[]) => 
    numbers
        .filter(n => n > 0)           // Keep positive numbers
        .map(n => n * n)              // Square them
        .filter(n => n < 100)         // Keep squares less than 100
        .reduce((sum, n) => sum + n, 0); // Sum them up

const testNumbers = [-2, 3, -1, 5, 8, 12, 1];
console.log(`\nProcessing [${testNumbers.join(', ')}]:`);
console.log(`Result: ${processNumbers(testNumbers)}`);

// -----------------------------------------------------------------------------
// Expected Output
// -----------------------------------------------------------------------------
/*
--- Code Demonstration: Arrow Function Syntax ---
1. Comparing traditional and arrow functions:
traditionalAdd(3, 4) = 7
arrowAdd(3, 4) = 7
arrowAddImplicit(3, 4) = 7

2. Parameter variations:
greet() = Hello, World!
square(5) = 25
multiply(6, 7) = 42

3. Return types:
double(8) = 16
processNumber(8) = 8 doubled is 16
createPoint(3, 4) = { x: 3, y: 4 }

4. Arrow functions with arrays:
Original: [1, 2, 3, 4, 5]
Doubled: [2, 4, 6, 8, 10]
Evens: [2, 4]
Sum: 15

5. Type inference:
addWithInference(10, 15) = 25
isEven(7) = false
isEven(8) = true

--- Student Exercise ---
Testing converted functions:
subtractArrow(10, 3) = 7
formatNameArrow("john", "doe") = JOHN DOE
createUserArrow("Alice", 25) = { name: 'Alice', age: 25, isAdult: true }

Array processing with arrow functions:
Fruit lengths: [5, 6, 6, 4]
Long fruits: [banana, cherry]
First fruit starting with 'c': cherry

Processing [-2, 3, -1, 5, 8, 12, 1]:
Result: 99
*/
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Common Mistakes & Tips
// -----------------------------------------------------------------------------
// - Mistake: Forgetting parentheses around object literals in implicit returns: `() => { x: 1 }` should be `() => ({ x: 1 })`.
// - Mistake: Using arrow functions when you need `this` binding (covered in later modules).
// - Tip: Use implicit returns for simple, single-expression functions to keep code concise.
// - Tip: Always include parameter type annotations in TypeScript, even with single parameters.
// - Tip: Arrow functions are excellent for array methods like `map`, `filter`, and `reduce`.
// - Tip: Use explicit returns when you need multiple statements or complex logic.
// -----------------------------------------------------------------------------
