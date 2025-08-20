/**
 * @file m3-07-return-type-annotations.ts
 * @author TypeScript Course <course@example.com>
 * @date 2025-08-15
 *
 * @description This exercise demonstrates return type annotations in TypeScript functions.
 * It covers explicit return type declarations, type inference, void returns, union return types,
 * and how proper return type annotations improve code clarity and catch errors early.
 */

// @learning-objective: Be able to apply appropriate return type annotations, understand when TypeScript can infer types versus when explicit annotations are beneficial, and use advanced return types like unions and generics.

// -----------------------------------------------------------------------------
// Instructions
// -----------------------------------------------------------------------------
// 1. Read the 'Code Demonstration' section to understand return type annotations.
// 2. Predict the output of all `console.log` statements.
// 3. Complete the 'Student Exercise' section by adding proper return type annotations.
// 4. Run the file using `bun run <path_to_file>` and verify your predictions.
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Code Demonstration
// -----------------------------------------------------------------------------
console.log("--- Code Demonstration: Return Type Annotations ---");

// Part 1: Explicit Return Type Annotations
// Explicitly declaring return types makes code more readable and catches errors
function addNumbers(a: number, b: number): number {
    return a + b;
}

function greetUser(name: string): string {
    return `Hello, ${name}!`;
}

function isEven(num: number): boolean {
    return num % 2 === 0;
}

console.log("1. Explicit return type annotations:");
console.log(`addNumbers(5, 3) = ${addNumbers(5, 3)}`);
console.log(`greetUser("Alice") = ${greetUser("Alice")}`);
console.log(`isEven(4) = ${isEven(4)}`);
console.log(`isEven(7) = ${isEven(7)}`);

// Part 2: Type Inference vs Explicit Annotations
// TypeScript can infer return types, but explicit annotations are often better
function inferredAdd(a: number, b: number) { // TypeScript infers: number
    return a + b;
}

function explicitAdd(a: number, b: number): number { // Explicitly declared: number
    return a + b;
}

console.log("\n2. Type inference vs explicit:");
console.log(`inferredAdd(10, 5) = ${inferredAdd(10, 5)}`);
console.log(`explicitAdd(10, 5) = ${explicitAdd(10, 5)}`);

// Part 3: Void Return Type
// Functions that don't return a value have void return type
function logMessage(message: string): void {
    console.log(`[LOG] ${message}`);
    // No return statement, or return; (without value)
}

function processData(data: number[]): void {
    for (let i = 0; i < data.length; i++) {
        console.log(`Processing: ${data[i]}`);
    }
    return; // Explicit void return
}

console.log("\n3. Void return types:");
logMessage("System initialized");
processData([1, 2, 3]);

// Part 4: Union Return Types
// Functions can return different types based on conditions
function parseValue(input: string): number | string {
    const num = parseFloat(input);
    if (isNaN(num)) {
        return input; // Return string if not a number
    }
    return num; // Return number if valid
}

function findItem<T>(array: T[], predicate: (item: T) => boolean): T | undefined {
    for (let i = 0; i < array.length; i++) {
        if (predicate(array[i])) {
            return array[i];
        }
    }
    return undefined; // Not found
}

console.log("\n4. Union return types:");
console.log(`parseValue("123") = ${parseValue("123")} (type: ${typeof parseValue("123")})`);
console.log(`parseValue("hello") = ${parseValue("hello")} (type: ${typeof parseValue("hello")})`);

const numbers = [1, 2, 3, 4, 5];
const found = findItem(numbers, n => n > 3);
const notFound = findItem(numbers, n => n > 10);
console.log(`findItem(numbers, n => n > 3) = ${found}`);
console.log(`findItem(numbers, n => n > 10) = ${notFound}`);

// Part 5: Object Return Types
interface UserProfile {
    id: number;
    name: string;
    email: string;
    isActive: boolean;
}

function createUser(name: string, email: string): UserProfile {
    return {
        id: Math.floor(Math.random() * 1000),
        name,
        email,
        isActive: true
    };
}

// Return type can be inferred from interface
function updateUser(user: UserProfile, updates: Partial<UserProfile>): UserProfile {
    return { ...user, ...updates };
}

console.log("\n5. Object return types:");
const newUser = createUser("John Doe", "john@example.com");
console.log(`createUser result:`, newUser);

const updatedUser = updateUser(newUser, { isActive: false });
console.log(`updateUser result:`, updatedUser);

// Part 6: Array Return Types
function generateRange(start: number, end: number): number[] {
    const result: number[] = [];
    for (let i = start; i <= end; i++) {
        result.push(i);
    }
    return result;
}

function filterStrings(strings: string[], minLength: number): string[] {
    const filtered: string[] = [];
    for (let i = 0; i < strings.length; i++) {
        if (strings[i].length >= minLength) {
            filtered.push(strings[i]);
        }
    }
    return filtered;
}

console.log("\n6. Array return types:");
console.log(`generateRange(1, 5) = [${generateRange(1, 5).join(', ')}]`);
const words = ["cat", "elephant", "dog", "butterfly"];
console.log(`filterStrings(words, 4) = [${filterStrings(words, 4).join(', ')}]`);

// -----------------------------------------------------------------------------
// Student Exercise
// -----------------------------------------------------------------------------
console.log("\n--- Student Exercise ---");

// TODO: Add proper return type annotations to the following functions

// 1. Function that calculates area - add return type annotation
function calculateCircleArea(radius: number): number {
    return Math.PI * radius * radius;
}

// 2. Function that formats data - add return type annotation
function formatPersonData(firstName: string, lastName: string, age: number): string {
    return `${firstName} ${lastName} (${age} years old)`;
}

// 3. Function that validates input - add return type annotation
function validateEmail(email: string): boolean {
    return email.includes('@') && email.includes('.');
}

// 4. Function with conditional return - add union return type
function divideNumbers(a: number, b: number): number | string {
    if (b === 0) {
        return "Cannot divide by zero";
    }
    return a / b;
}

// 5. Function that processes arrays - add return type annotation
function getStringLengths(strings: string[]): number[] {
    const lengths: number[] = [];
    for (let i = 0; i < strings.length; i++) {
        lengths.push(strings[i].length);
    }
    return lengths;
}

// 6. Function with object return - add interface and return type
interface CalculationResult {
    result: number;
    operation: string;
    operands: number[];
}

function performCalculation(operation: string, ...numbers: number[]): CalculationResult {
    let result: number;
    
    switch (operation) {
        case 'add':
            result = numbers.reduce((sum, num) => sum + num, 0);
            break;
        case 'multiply':
            result = numbers.reduce((product, num) => product * num, 1);
            break;
        default:
            result = 0;
    }
    
    return {
        result,
        operation,
        operands: numbers
    };
}

// 7. Function with generic return type
function getFirstElement<T>(array: T[]): T | undefined {
    return array.length > 0 ? array[0] : undefined;
}

// 8. Function with void return type
function printReport(title: string, data: any[]): void {
    console.log(`=== ${title} ===`);
    for (let i = 0; i < data.length; i++) {
        console.log(`${i + 1}. ${data[i]}`);
    }
    console.log(`Total items: ${data.length}`);
}

// 9. Function with Promise return type (preview for async/await)
function simulateAsyncOperation(delay: number): Promise<string> {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(`Operation completed after ${delay}ms`);
        }, delay);
    });
}

// 10. Function with complex union return type
function processUserInput(input: string): { success: true; data: number } | { success: false; error: string } {
    const num = parseFloat(input);
    if (isNaN(num)) {
        return { success: false, error: "Invalid number format" };
    }
    if (num < 0) {
        return { success: false, error: "Number must be positive" };
    }
    return { success: true, data: num };
}

// Test the implemented functions
console.log("Testing implemented functions:");

console.log(`calculateCircleArea(3) = ${calculateCircleArea(3)}`);
console.log(`formatPersonData("Jane", "Smith", 28) = ${formatPersonData("Jane", "Smith", 28)}`);
console.log(`validateEmail("test@example.com") = ${validateEmail("test@example.com")}`);
console.log(`validateEmail("invalid-email") = ${validateEmail("invalid-email")}`);

console.log(`divideNumbers(10, 2) = ${divideNumbers(10, 2)}`);
console.log(`divideNumbers(10, 0) = ${divideNumbers(10, 0)}`);

const testWords = ["hello", "world", "typescript"];
console.log(`getStringLengths(testWords) = [${getStringLengths(testWords).join(', ')}]`);

const addResult = performCalculation('add', 1, 2, 3, 4);
const multiplyResult = performCalculation('multiply', 2, 3, 4);
console.log(`performCalculation('add', 1, 2, 3, 4) =`, addResult);
console.log(`performCalculation('multiply', 2, 3, 4) =`, multiplyResult);

const firstNumber = getFirstElement([10, 20, 30]);
const firstString = getFirstElement(["a", "b", "c"]);
const firstFromEmpty = getFirstElement([]);
console.log(`getFirstElement([10, 20, 30]) = ${firstNumber}`);
console.log(`getFirstElement(["a", "b", "c"]) = ${firstString}`);
console.log(`getFirstElement([]) = ${firstFromEmpty}`);

printReport("Test Results", ["Pass", "Fail", "Pass", "Pass"]);

const validInput = processUserInput("42.5");
const invalidInput = processUserInput("not-a-number");
const negativeInput = processUserInput("-10");
console.log(`processUserInput("42.5") =`, validInput);
console.log(`processUserInput("not-a-number") =`, invalidInput);
console.log(`processUserInput("-10") =`, negativeInput);

// Demonstrate async function (won't wait for completion in this exercise)
simulateAsyncOperation(100).then(result => {
    console.log(`Async result: ${result}`);
});

// -----------------------------------------------------------------------------
// Expected Output
// -----------------------------------------------------------------------------
/*
--- Code Demonstration: Return Type Annotations ---
1. Explicit return type annotations:
addNumbers(5, 3) = 8
greetUser("Alice") = Hello, Alice!
isEven(4) = true
isEven(7) = false

2. Type inference vs explicit:
inferredAdd(10, 5) = 15
explicitAdd(10, 5) = 15

3. Void return types:
[LOG] System initialized
Processing: 1
Processing: 2
Processing: 3

4. Union return types:
parseValue("123") = 123 (type: number)
parseValue("hello") = hello (type: string)
findItem(numbers, n => n > 3) = 4
findItem(numbers, n => n > 10) = undefined

5. Object return types:
createUser result: { id: ..., name: 'John Doe', email: 'john@example.com', isActive: true }
updateUser result: { id: ..., name: 'John Doe', email: 'john@example.com', isActive: false }

6. Array return types:
generateRange(1, 5) = [1, 2, 3, 4, 5]
filterStrings(words, 4) = [elephant, butterfly]

--- Student Exercise ---
Testing implemented functions:
calculateCircleArea(3) = 28.274333882308138
formatPersonData("Jane", "Smith", 28) = Jane Smith (28 years old)
validateEmail("test@example.com") = true
validateEmail("invalid-email") = false
divideNumbers(10, 2) = 5
divideNumbers(10, 0) = Cannot divide by zero
getStringLengths(testWords) = [5, 5, 10]
performCalculation('add', 1, 2, 3, 4) = { result: 10, operation: 'add', operands: [1, 2, 3, 4] }
performCalculation('multiply', 2, 3, 4) = { result: 24, operation: 'multiply', operands: [2, 3, 4] }
getFirstElement([10, 20, 30]) = 10
getFirstElement(["a", "b", "c"]) = a
getFirstElement([]) = undefined
=== Test Results ===
1. Pass
2. Fail
3. Pass
4. Pass
Total items: 4
processUserInput("42.5") = { success: true, data: 42.5 }
processUserInput("not-a-number") = { success: false, error: 'Invalid number format' }
processUserInput("-10") = { success: false, error: 'Number must be positive' }
Async result: Operation completed after 100ms
*/
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Common Mistakes & Tips
// -----------------------------------------------------------------------------
// - Mistake: Relying too heavily on type inference for complex functions. Explicit return types improve readability and catch errors.
// - Mistake: Forgetting to handle all possible return paths in union return types.
// - Tip: Use explicit return type annotations for public APIs and complex functions, even when TypeScript can infer the type.
// - Tip: Union return types are powerful for functions that can fail or return different types based on input.
// - Tip: The `void` return type is important for functions that perform side effects but don't return values.
// - Tip: Generic return types provide flexibility while maintaining type safety.
// -----------------------------------------------------------------------------
