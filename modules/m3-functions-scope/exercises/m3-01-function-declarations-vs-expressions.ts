/**
 * @file m3-01-function-declarations-vs-expressions.ts
 * @author TypeScript Course <course@example.com>
 * @date 2025-08-15
 *
 * @description This exercise demonstrates the fundamental differences between function declarations and function expressions in TypeScript.
 * It explores their syntax, hoisting behavior, and when to use each approach, highlighting how TypeScript
 * enhances JavaScript functions with type annotations and better tooling support.
 */

// @learning-objective: Be able to distinguish between function declarations and expressions, predict their hoisting behavior, and apply TypeScript type annotations to both forms.

// -----------------------------------------------------------------------------
// Instructions
// -----------------------------------------------------------------------------
// 1. Read the 'Code Demonstration' section to understand the differences.
// 2. Predict the output of all `console.log` statements.
// 3. Complete the 'Student Exercise' section by implementing the required functions.
// 4. Run the file using `bun run <path_to_file>` and compare your predictions.
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Code Demonstration
// -----------------------------------------------------------------------------
console.log("--- Code Demonstration: Function Declarations vs Expressions ---");

// Part 1: Function Declarations
// Function declarations are hoisted completely - both the name and implementation
// are available throughout their containing scope.

console.log("1. Calling declared function before definition:");
try {
    const result1 = addNumbers(5, 3);
    console.log(`addNumbers(5, 3) = ${result1}`);
} catch (error) {
    console.log(`Error: ${error.message}`);
}

// Function declaration with TypeScript type annotations
function addNumbers(a: number, b: number): number {
    return a + b;
}

console.log("2. Calling declared function after definition:");
const result2 = addNumbers(10, 7);
console.log(`addNumbers(10, 7) = ${result2}`);

// Part 2: Function Expressions
// Function expressions are NOT hoisted - the variable is hoisted but not the function

console.log("\n3. Calling function expression before assignment:");
try {
    const result3 = multiplyNumbers(4, 6);
    console.log(`multiplyNumbers(4, 6) = ${result3}`);
} catch (error) {
    console.log(`Error: ${error.message}`);
}

// Function expression with TypeScript type annotations
const multiplyNumbers = function(a: number, b: number): number {
    return a * b;
};

console.log("4. Calling function expression after assignment:");
const result4 = multiplyNumbers(4, 6);
console.log(`multiplyNumbers(4, 6) = ${result4}`);

// Part 3: Named Function Expressions
// These have a name for debugging but the name is only available inside the function
const factorial = function factorialHelper(n: number): number {
    if (n <= 1) return 1;
    return n * factorialHelper(n - 1); // Can use the name inside
};

console.log("\n5. Named function expression:");
console.log(`factorial(5) = ${factorial(5)}`);

// Part 4: TypeScript Type Annotations
// TypeScript allows us to be explicit about function types
type MathOperation = (x: number, y: number) => number;

const divide: MathOperation = function(a: number, b: number): number {
    if (b === 0) {
        throw new Error("Division by zero");
    }
    return a / b;
};

console.log("\n6. Function with type alias:");
console.log(`divide(15, 3) = ${divide(15, 3)}`);

// -----------------------------------------------------------------------------
// Student Exercise
// -----------------------------------------------------------------------------
console.log("\n--- Student Exercise ---");

// TODO: Predict what happens when we try to call these functions before they're defined

console.log("Testing hoisting behavior:");

// Test 1: Try to call a function declaration before it's defined
console.log("Test 1 - Function declaration:");
try {
    const result = calculateArea(5, 10);
    console.log(`calculateArea(5, 10) = ${result}`);
} catch (error) {
    console.log(`Error: ${error.message}`);
}

// Test 2: Try to call a function expression before it's assigned
console.log("Test 2 - Function expression:");
try {
    const result = calculatePerimeter(5, 10);
    console.log(`calculatePerimeter(5, 10) = ${result}`);
} catch (error) {
    console.log(`Error: ${error.message}`);
}

// TODO: Implement these functions below

// Function declaration - should work due to hoisting
function calculateArea(width: number, height: number): number {
    return width * height;
}

// Function expression - will not work before this line due to no hoisting
const calculatePerimeter = function(width: number, height: number): number {
    return 2 * (width + height);
};

// TODO: Create a function type and implement a function that matches it
type StringProcessor = (input: string) => string;

const toUpperCase: StringProcessor = function(input: string): string {
    return input.toUpperCase();
};

const toLowerCase: StringProcessor = function(input: string): string {
    return input.toLowerCase();
};

console.log("\nString processing functions:");
console.log(`toUpperCase("hello") = ${toUpperCase("hello")}`);
console.log(`toLowerCase("WORLD") = ${toLowerCase("WORLD")}`);

// TODO: Create a named function expression for recursive calculation
const fibonacci = function fibonacciHelper(n: number): number {
    if (n <= 1) return n;
    return fibonacciHelper(n - 1) + fibonacciHelper(n - 2);
};

console.log("\nFibonacci sequence:");
for (let i = 0; i <= 7; i++) {
    console.log(`fibonacci(${i}) = ${fibonacci(i)}`);
}

// -----------------------------------------------------------------------------
// Expected Output
// -----------------------------------------------------------------------------
/*
--- Code Demonstration: Function Declarations vs Expressions ---
1. Calling declared function before definition:
addNumbers(5, 3) = 8
2. Calling declared function after definition:
addNumbers(10, 7) = 17

3. Calling function expression before assignment:
Error: multiplyNumbers is not a function
4. Calling function expression after assignment:
multiplyNumbers(4, 6) = 24

5. Named function expression:
factorial(5) = 120

6. Function with type alias:
divide(15, 3) = 5

--- Student Exercise ---
Testing hoisting behavior:
Test 1 - Function declaration:
calculateArea(5, 10) = 50
Test 2 - Function expression:
Error: Cannot access 'calculatePerimeter' before initialization

String processing functions:
toUpperCase("hello") = HELLO
toLowerCase("WORLD") = world

Fibonacci sequence:
fibonacci(0) = 0
fibonacci(1) = 1
fibonacci(2) = 1
fibonacci(3) = 2
fibonacci(4) = 3
fibonacci(5) = 5
fibonacci(6) = 8
fibonacci(7) = 13
*/
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Common Mistakes & Tips
// -----------------------------------------------------------------------------
// - Mistake: Expecting function expressions to be hoisted like function declarations. Only the variable declaration is hoisted, not the assignment.
// - Mistake: Forgetting that named function expressions' names are only available inside the function itself.
// - Tip: Use function declarations when you need the function to be available throughout the entire scope (hoisting).
// - Tip: Use function expressions when you want to control exactly when the function becomes available or when assigning functions to variables.
// - Tip: TypeScript's type annotations work the same way on both declarations and expressions, providing better tooling and error detection.
// -----------------------------------------------------------------------------
