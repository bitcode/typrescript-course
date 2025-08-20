/**
 * @file m3-08-function-overloading.ts
 * @author TypeScript Course <course@example.com>
 * @date 2025-08-15
 *
 * @description This exercise demonstrates function overloading in TypeScript.
 * It covers multiple function signatures, implementation signatures, and how overloading
 * provides type-safe interfaces for functions that can accept different parameter combinations.
 */

// @learning-objective: Be able to create overloaded function signatures, implement the function body that handles all overloads, and understand when and how to use function overloading effectively.

// -----------------------------------------------------------------------------
// Instructions
// -----------------------------------------------------------------------------
// 1. Read the 'Code Demonstration' section to understand function overloading.
// 2. Predict the output of all `console.log` statements.
// 3. Complete the 'Student Exercise' section by implementing overloaded functions.
// 4. Run the file using `bun run <path_to_file>` and verify your predictions.
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Code Demonstration
// -----------------------------------------------------------------------------
console.log("--- Code Demonstration: Function Overloading ---");

// Part 1: Basic Function Overloading
// Multiple function signatures followed by implementation
function formatValue(value: string): string;
function formatValue(value: number): string;
function formatValue(value: boolean): string;
function formatValue(value: string | number | boolean): string {
    if (typeof value === 'string') {
        return `"${value}"`;
    } else if (typeof value === 'number') {
        return `${value}`;
    } else {
        return value ? 'true' : 'false';
    }
}

console.log("1. Basic function overloading:");
console.log(`formatValue("hello") = ${formatValue("hello")}`);
console.log(`formatValue(42) = ${formatValue(42)}`);
console.log(`formatValue(true) = ${formatValue(true)}`);

// Part 2: Overloading with Different Parameter Counts
function createPoint(x: number, y: number): { x: number; y: number };
function createPoint(x: number, y: number, z: number): { x: number; y: number; z: number };
function createPoint(x: number, y: number, z?: number): { x: number; y: number; z?: number } {
    if (z !== undefined) {
        return { x, y, z };
    }
    return { x, y };
}

console.log("\n2. Overloading with different parameter counts:");
console.log(`createPoint(1, 2) =`, createPoint(1, 2));
console.log(`createPoint(3, 4, 5) =`, createPoint(3, 4, 5));

// Part 3: Overloading with Different Return Types
function parseInput(input: string): string;
function parseInput(input: string, asNumber: true): number;
function parseInput(input: string, asNumber?: boolean): string | number {
    if (asNumber) {
        const num = parseFloat(input);
        return isNaN(num) ? 0 : num;
    }
    return input.trim();
}

console.log("\n3. Overloading with different return types:");
console.log(`parseInput("  hello  ") = ${parseInput("  hello  ")}`);
console.log(`parseInput("123.45", true) = ${parseInput("123.45", true)}`);
console.log(`parseInput("invalid", true) = ${parseInput("invalid", true)}`);

// Part 4: Overloading with Object Parameters
interface SearchByName {
    name: string;
}

interface SearchById {
    id: number;
}

function findUser(criteria: SearchByName): string;
function findUser(criteria: SearchById): string;
function findUser(criteria: SearchByName | SearchById): string {
    if ('name' in criteria) {
        return `Found user by name: ${criteria.name}`;
    } else {
        return `Found user by ID: ${criteria.id}`;
    }
}

console.log("\n4. Overloading with object parameters:");
console.log(`findUser({name: "Alice"}) = ${findUser({name: "Alice"})}`);
console.log(`findUser({id: 123}) = ${findUser({id: 123})}`);

// Part 5: Overloading with Array vs Single Item
function processItems(item: string): string[];
function processItems(items: string[]): string[];
function processItems(input: string | string[]): string[] {
    const items = Array.isArray(input) ? input : [input];
    return items.map(item => item.toUpperCase());
}

console.log("\n5. Overloading with array vs single item:");
console.log(`processItems("hello") = [${processItems("hello").join(', ')}]`);
console.log(`processItems(["apple", "banana"]) = [${processItems(["apple", "banana"]).join(', ')}]`);

// -----------------------------------------------------------------------------
// Student Exercise
// -----------------------------------------------------------------------------
console.log("\n--- Student Exercise ---");

// TODO: Implement the following overloaded functions

// 1. Create an overloaded function for mathematical operations
function calculate(operation: "add", a: number, b: number): number;
function calculate(operation: "multiply", a: number, b: number): number;
function calculate(operation: "power", base: number, exponent: number): number;
function calculate(operation: string, a: number, b: number): number {
    switch (operation) {
        case "add":
            return a + b;
        case "multiply":
            return a * b;
        case "power":
            return Math.pow(a, b);
        default:
            throw new Error(`Unknown operation: ${operation}`);
    }
}

// 2. Create an overloaded function for data conversion
function convert(value: string, to: "number"): number;
function convert(value: number, to: "string"): string;
function convert(value: boolean, to: "string"): string;
function convert(value: string | number | boolean, to: "number" | "string"): string | number {
    if (to === "number") {
        if (typeof value === "string") {
            const num = parseFloat(value);
            return isNaN(num) ? 0 : num;
        }
        throw new Error("Cannot convert to number");
    } else { // to === "string"
        return String(value);
    }
}

// 3. Create an overloaded function for array operations
function getElements<T>(array: T[], index: number): T | undefined;
function getElements<T>(array: T[], start: number, end: number): T[];
function getElements<T>(array: T[], startOrIndex: number, end?: number): T | T[] | undefined {
    if (end === undefined) {
        // Single index access
        return array[startOrIndex];
    } else {
        // Range access
        return array.slice(startOrIndex, end + 1);
    }
}

// 4. Create an overloaded function for event handling
interface ClickEvent {
    type: "click";
    x: number;
    y: number;
}

interface KeyEvent {
    type: "keypress";
    key: string;
}

function handleEvent(event: ClickEvent): string;
function handleEvent(event: KeyEvent): string;
function handleEvent(event: ClickEvent | KeyEvent): string {
    if (event.type === "click") {
        return `Click at (${event.x}, ${event.y})`;
    } else {
        return `Key pressed: ${event.key}`;
    }
}

// 5. Create an overloaded function for data formatting
function formatData(data: number, precision: number): string;
function formatData(data: string, maxLength: number): string;
function formatData(data: Date, format: "short" | "long"): string;
function formatData(data: number | string | Date, param: number | "short" | "long"): string {
    if (typeof data === "number") {
        const precision = param as number;
        return data.toFixed(precision);
    } else if (typeof data === "string") {
        const maxLength = param as number;
        return data.length > maxLength ? data.substring(0, maxLength) + "..." : data;
    } else { // Date
        const format = param as "short" | "long";
        if (format === "short") {
            return data.toLocaleDateString();
        } else {
            return data.toLocaleDateString() + " " + data.toLocaleTimeString();
        }
    }
}

// Test the implemented functions
console.log("Testing implemented functions:");

console.log(`calculate("add", 5, 3) = ${calculate("add", 5, 3)}`);
console.log(`calculate("multiply", 4, 6) = ${calculate("multiply", 4, 6)}`);
console.log(`calculate("power", 2, 8) = ${calculate("power", 2, 8)}`);

console.log(`convert("123.45", "number") = ${convert("123.45", "number")}`);
console.log(`convert(42, "string") = ${convert(42, "string")}`);
console.log(`convert(true, "string") = ${convert(true, "string")}`);

const testArray = ["a", "b", "c", "d", "e"];
console.log(`getElements(testArray, 2) = ${getElements(testArray, 2)}`);
console.log(`getElements(testArray, 1, 3) = [${getElements(testArray, 1, 3).join(', ')}]`);

const clickEvent: ClickEvent = { type: "click", x: 100, y: 200 };
const keyEvent: KeyEvent = { type: "keypress", key: "Enter" };
console.log(`handleEvent(clickEvent) = ${handleEvent(clickEvent)}`);
console.log(`handleEvent(keyEvent) = ${handleEvent(keyEvent)}`);

const testDate = new Date("2025-08-15T10:30:00");
console.log(`formatData(3.14159, 2) = ${formatData(3.14159, 2)}`);
console.log(`formatData("This is a very long string", 10) = ${formatData("This is a very long string", 10)}`);
console.log(`formatData(testDate, "short") = ${formatData(testDate, "short")}`);
console.log(`formatData(testDate, "long") = ${formatData(testDate, "long")}`);

// 6. Demonstrate overloading with generic constraints
function merge<T>(item1: T, item2: T): T[];
function merge<T>(array1: T[], array2: T[]): T[];
function merge<T>(input1: T | T[], input2: T | T[]): T[] {
    const arr1 = Array.isArray(input1) ? input1 : [input1];
    const arr2 = Array.isArray(input2) ? input2 : [input2];
    return [...arr1, ...arr2];
}

console.log(`merge("hello", "world") = [${merge("hello", "world").join(', ')}]`);
console.log(`merge([1, 2], [3, 4]) = [${merge([1, 2], [3, 4]).join(', ')}]`);

// 7. Show overloading limitations - this would cause TypeScript errors if uncommented
// function ambiguousFunction(x: number): string;
// function ambiguousFunction(x: string): string;
// function ambiguousFunction(x: number | string): string {
//     return String(x);
// }
// The above would work, but calling ambiguousFunction(someVariable) where someVariable 
// is of type number | string would cause an error because TypeScript can't determine 
// which overload to use.

console.log("\nOverloading provides type safety and IntelliSense support!");

// -----------------------------------------------------------------------------
// Expected Output
// -----------------------------------------------------------------------------
/*
--- Code Demonstration: Function Overloading ---
1. Basic function overloading:
formatValue("hello") = "hello"
formatValue(42) = 42
formatValue(true) = true

2. Overloading with different parameter counts:
createPoint(1, 2) = { x: 1, y: 2 }
createPoint(3, 4, 5) = { x: 3, y: 4, z: 5 }

3. Overloading with different return types:
parseInput("  hello  ") = hello
parseInput("123.45", true) = 123.45
parseInput("invalid", true) = 0

4. Overloading with object parameters:
findUser({name: "Alice"}) = Found user by name: Alice
findUser({id: 123}) = Found user by ID: 123

5. Overloading with array vs single item:
processItems("hello") = [HELLO]
processItems(["apple", "banana"]) = [APPLE, BANANA]

--- Student Exercise ---
Testing implemented functions:
calculate("add", 5, 3) = 8
calculate("multiply", 4, 6) = 24
calculate("power", 2, 8) = 256
convert("123.45", "number") = 123.45
convert(42, "string") = 42
convert(true, "string") = true
getElements(testArray, 2) = c
getElements(testArray, 1, 3) = [b, c, d]
handleEvent(clickEvent) = Click at (100, 200)
handleEvent(keyEvent) = Key pressed: Enter
formatData(3.14159, 2) = 3.14
formatData("This is a very long string", 10) = This is a ...
formatData(testDate, "short") = 8/15/2025
formatData(testDate, "long") = 8/15/2025 10:30:00 AM
merge("hello", "world") = [hello, world]
merge([1, 2], [3, 4]) = [1, 2, 3, 4]

Overloading provides type safety and IntelliSense support!
*/
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Common Mistakes & Tips
// -----------------------------------------------------------------------------
// - Mistake: Making the implementation signature too restrictive. It must be compatible with all overload signatures.
// - Mistake: Creating overloads that are ambiguous - TypeScript can't determine which one to use.
// - Tip: Use function overloading when you have a function that should behave differently based on the types or number of arguments.
// - Tip: The implementation signature is not part of the public API - only the overload signatures are visible to consumers.
// - Tip: Overloading is particularly useful for creating flexible APIs while maintaining type safety.
// - Tip: Consider using union types or generics instead of overloading when the logic is similar across all cases.
// -----------------------------------------------------------------------------
