/**
 * @file m3-03-function-parameters-required.ts
 * @author TypeScript Course <course@example.com>
 * @date 2025-08-15
 *
 * @description This exercise focuses on required function parameters in TypeScript.
 * It demonstrates proper type annotations, parameter validation, and how TypeScript
 * enforces parameter requirements at compile time to prevent runtime errors.
 */

// @learning-objective: Be able to define functions with properly typed required parameters and understand how TypeScript enforces parameter requirements.

// -----------------------------------------------------------------------------
// Instructions
// -----------------------------------------------------------------------------
// 1. Read the 'Code Demonstration' section to understand required parameters.
// 2. Predict the output of all `console.log` statements.
// 3. Complete the 'Student Exercise' section by implementing the required functions.
// 4. Run the file using `bun run <path_to_file>` and verify your predictions.
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Code Demonstration
// -----------------------------------------------------------------------------
console.log("--- Code Demonstration: Required Function Parameters ---");

// Part 1: Basic Required Parameters
// All parameters are required by default in TypeScript
function calculateRectangleArea(width: number, height: number): number {
    return width * height;
}

// TypeScript will enforce that both parameters are provided
console.log("1. Basic required parameters:");
console.log(`calculateRectangleArea(5, 8) = ${calculateRectangleArea(5, 8)}`);

// This would cause a TypeScript error if uncommented:
// console.log(calculateRectangleArea(5)); // Error: Expected 2 arguments, but got 1

// Part 2: Multiple Parameter Types
function createFullName(firstName: string, lastName: string, middleInitial: string): string {
    return `${firstName} ${middleInitial}. ${lastName}`;
}

console.log("\n2. Multiple parameter types:");
console.log(`createFullName("John", "Doe", "M") = ${createFullName("John", "Doe", "M")}`);

// Part 3: Object Parameters
interface UserInfo {
    name: string;
    age: number;
    email: string;
}

function displayUserInfo(user: UserInfo): string {
    return `Name: ${user.name}, Age: ${user.age}, Email: ${user.email}`;
}

const user: UserInfo = {
    name: "Alice Johnson",
    age: 28,
    email: "alice@example.com"
};

console.log("\n3. Object parameters:");
console.log(displayUserInfo(user));

// Part 4: Array Parameters
function calculateSum(numbers: number[]): number {
    let sum = 0;
    for (let i = 0; i < numbers.length; i++) {
        sum += numbers[i];
    }
    return sum;
}

function findMaximum(numbers: number[]): number {
    if (numbers.length === 0) {
        throw new Error("Array cannot be empty");
    }
    
    let max = numbers[0];
    for (let i = 1; i < numbers.length; i++) {
        if (numbers[i] > max) {
            max = numbers[i];
        }
    }
    return max;
}

const testNumbers = [3, 7, 2, 9, 1, 5];
console.log("\n4. Array parameters:");
console.log(`calculateSum([${testNumbers.join(', ')}]) = ${calculateSum(testNumbers)}`);
console.log(`findMaximum([${testNumbers.join(', ')}]) = ${findMaximum(testNumbers)}`);

// Part 5: Function Parameters
type MathOperation = (a: number, b: number) => number;

function applyOperation(x: number, y: number, operation: MathOperation): number {
    return operation(x, y);
}

const add = (a: number, b: number): number => a + b;
const multiply = (a: number, b: number): number => a * b;

console.log("\n5. Function parameters:");
console.log(`applyOperation(6, 4, add) = ${applyOperation(6, 4, add)}`);
console.log(`applyOperation(6, 4, multiply) = ${applyOperation(6, 4, multiply)}`);

// Part 6: Union Type Parameters
function formatValue(value: string | number): string {
    if (typeof value === 'string') {
        return `"${value}"`;
    } else {
        return value.toString();
    }
}

console.log("\n6. Union type parameters:");
console.log(`formatValue("hello") = ${formatValue("hello")}`);
console.log(`formatValue(42) = ${formatValue(42)}`);

// -----------------------------------------------------------------------------
// Student Exercise
// -----------------------------------------------------------------------------
console.log("\n--- Student Exercise ---");

// TODO: Implement the following functions with required parameters

// 1. Create a function that calculates the volume of a rectangular box
function calculateBoxVolume(length: number, width: number, height: number): number {
    return length * width * height;
}

// 2. Create a function that formats a person's information
interface Person {
    firstName: string;
    lastName: string;
    age: number;
    city: string;
}

function formatPersonInfo(person: Person): string {
    return `${person.firstName} ${person.lastName}, ${person.age} years old, lives in ${person.city}`;
}

// 3. Create a function that processes an array of strings
function processStrings(strings: string[], processor: (s: string) => string): string[] {
    const result: string[] = [];
    for (let i = 0; i < strings.length; i++) {
        result.push(processor(strings[i]));
    }
    return result;
}

// 4. Create a function that validates and processes numeric input
function processNumericData(data: number[], minValue: number, maxValue: number): number[] {
    const validData: number[] = [];
    for (let i = 0; i < data.length; i++) {
        if (data[i] >= minValue && data[i] <= maxValue) {
            validData.push(data[i]);
        }
    }
    return validData;
}

// 5. Create a function that combines two objects
function combineObjects<T, U>(obj1: T, obj2: U): T & U {
    return { ...obj1, ...obj2 };
}

// Test the implemented functions
console.log("Testing implemented functions:");

console.log(`calculateBoxVolume(3, 4, 5) = ${calculateBoxVolume(3, 4, 5)}`);

const testPerson: Person = {
    firstName: "Jane",
    lastName: "Smith",
    age: 30,
    city: "New York"
};
console.log(`formatPersonInfo(testPerson) = ${formatPersonInfo(testPerson)}`);

const words = ["hello", "world", "typescript"];
const upperCaseProcessor = (s: string) => s.toUpperCase();
const processedWords = processStrings(words, upperCaseProcessor);
console.log(`processStrings with uppercase: [${processedWords.join(', ')}]`);

const numericData = [1, 15, 8, 25, 3, 12, 30];
const validNumbers = processNumericData(numericData, 5, 20);
console.log(`processNumericData([${numericData.join(', ')}], 5, 20) = [${validNumbers.join(', ')}]`);

const obj1 = { name: "Alice", age: 25 };
const obj2 = { city: "Boston", country: "USA" };
const combined = combineObjects(obj1, obj2);
console.log(`combineObjects result:`, combined);

// 6. Demonstrate parameter validation
function divideNumbers(dividend: number, divisor: number): number {
    if (divisor === 0) {
        throw new Error("Cannot divide by zero");
    }
    return dividend / divisor;
}

console.log("\nParameter validation:");
console.log(`divideNumbers(10, 2) = ${divideNumbers(10, 2)}`);

try {
    console.log(`divideNumbers(10, 0) = ${divideNumbers(10, 0)}`);
} catch (error) {
    console.log(`Error caught: ${error.message}`);
}

// -----------------------------------------------------------------------------
// Expected Output
// -----------------------------------------------------------------------------
/*
--- Code Demonstration: Required Function Parameters ---
1. Basic required parameters:
calculateRectangleArea(5, 8) = 40

2. Multiple parameter types:
createFullName("John", "Doe", "M") = John M. Doe

3. Object parameters:
Name: Alice Johnson, Age: 28, Email: alice@example.com

4. Array parameters:
calculateSum([3, 7, 2, 9, 1, 5]) = 27
findMaximum([3, 7, 2, 9, 1, 5]) = 9

5. Function parameters:
applyOperation(6, 4, add) = 10
applyOperation(6, 4, multiply) = 24

6. Union type parameters:
formatValue("hello") = "hello"
formatValue(42) = 42

--- Student Exercise ---
Testing implemented functions:
calculateBoxVolume(3, 4, 5) = 60
formatPersonInfo(testPerson) = Jane Smith, 30 years old, lives in New York
processStrings with uppercase: [HELLO, WORLD, TYPESCRIPT]
processNumericData([1, 15, 8, 25, 3, 12, 30], 5, 20) = [15, 8, 12]
combineObjects result: { name: 'Alice', age: 25, city: 'Boston', country: 'USA' }

Parameter validation:
divideNumbers(10, 2) = 5
Error caught: Cannot divide by zero
*/
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Common Mistakes & Tips
// -----------------------------------------------------------------------------
// - Mistake: Forgetting to provide all required parameters when calling a function.
// - Mistake: Not validating parameters inside the function when necessary (e.g., checking for null, empty arrays).
// - Tip: TypeScript's compile-time checking prevents many parameter-related errors, but runtime validation is still important.
// - Tip: Use descriptive parameter names and types to make your functions self-documenting.
// - Tip: Consider using interfaces for complex object parameters to improve readability and reusability.
// - Tip: Generic functions (like `combineObjects`) provide type safety while maintaining flexibility.
// -----------------------------------------------------------------------------
