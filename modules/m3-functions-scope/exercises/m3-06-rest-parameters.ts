/**
 * @file m3-06-rest-parameters.ts
 * @author TypeScript Course <course@example.com>
 * @date 2025-08-15
 *
 * @description This exercise demonstrates rest parameters in TypeScript functions.
 * It covers the `...` syntax for collecting variable numbers of arguments into an array,
 * combining rest parameters with regular parameters, and TypeScript's type safety for rest parameters.
 */

// @learning-objective: Be able to use rest parameters to handle variable numbers of arguments, understand their type implications, and combine them effectively with other parameter types.

// -----------------------------------------------------------------------------
// Instructions
// -----------------------------------------------------------------------------
// 1. Read the 'Code Demonstration' section to understand rest parameters.
// 2. Predict the output of all `console.log` statements.
// 3. Complete the 'Student Exercise' section by implementing functions with rest parameters.
// 4. Run the file using `bun run <path_to_file>` and verify your predictions.
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Code Demonstration
// -----------------------------------------------------------------------------
console.log("--- Code Demonstration: Rest Parameters ---");

// Part 1: Basic Rest Parameters
// Rest parameters collect all remaining arguments into an array
function sum(...numbers: number[]): number {
    let total = 0;
    for (let i = 0; i < numbers.length; i++) {
        total += numbers[i];
    }
    return total;
}

console.log("1. Basic rest parameters:");
console.log(`sum() = ${sum()}`);
console.log(`sum(5) = ${sum(5)}`);
console.log(`sum(1, 2, 3) = ${sum(1, 2, 3)}`);
console.log(`sum(10, 20, 30, 40, 50) = ${sum(10, 20, 30, 40, 50)}`);

// Part 2: Rest Parameters with Regular Parameters
// Regular parameters come first, rest parameter comes last
function createMessage(prefix: string, ...parts: string[]): string {
    return prefix + ": " + parts.join(" ");
}

console.log("\n2. Rest parameters with regular parameters:");
console.log(`createMessage("INFO") = ${createMessage("INFO")}`);
console.log(`createMessage("ERROR", "File not found") = ${createMessage("ERROR", "File not found")}`);
console.log(`createMessage("DEBUG", "User", "logged", "in", "successfully") = ${createMessage("DEBUG", "User", "logged", "in", "successfully")}`);

// Part 3: Rest Parameters with Different Types
function processValues<T>(processor: (item: T) => string, ...values: T[]): string[] {
    const results: string[] = [];
    for (let i = 0; i < values.length; i++) {
        results.push(processor(values[i]));
    }
    return results;
}

const numberToString = (n: number): string => `Number: ${n}`;
const booleanToString = (b: boolean): string => `Boolean: ${b}`;

console.log("\n3. Rest parameters with generics:");
console.log(`processValues(numberToString, 1, 2, 3) = [${processValues(numberToString, 1, 2, 3).join(', ')}]`);
console.log(`processValues(booleanToString, true, false) = [${processValues(booleanToString, true, false).join(', ')}]`);

// Part 4: Rest Parameters vs Arrays
// Rest parameters are actual arrays, not array-like objects
function demonstrateArrayMethods(...items: string[]): void {
    console.log(`Items received: [${items.join(', ')}]`);
    console.log(`Array length: ${items.length}`);
    console.log(`First item: ${items[0] || 'none'}`);
    console.log(`Last item: ${items[items.length - 1] || 'none'}`);
    
    // Can use array methods directly
    const uppercased = items.map(item => item.toUpperCase());
    console.log(`Uppercased: [${uppercased.join(', ')}]`);
}

console.log("\n4. Rest parameters as arrays:");
demonstrateArrayMethods("apple", "banana", "cherry");

// Part 5: Rest Parameters with Destructuring
function analyzeScores(testName: string, ...scores: number[]): object {
    if (scores.length === 0) {
        return { testName, message: "No scores provided" };
    }
    
    const total = scores.reduce((sum, score) => sum + score, 0);
    const average = total / scores.length;
    const highest = Math.max(...scores);
    const lowest = Math.min(...scores);
    
    return {
        testName,
        count: scores.length,
        average: Math.round(average * 100) / 100,
        highest,
        lowest,
        total
    };
}

console.log("\n5. Rest parameters for data analysis:");
console.log(`analyzeScores("Math Test"):`, analyzeScores("Math Test"));
console.log(`analyzeScores("Science Quiz", 85, 92, 78, 96, 88):`, analyzeScores("Science Quiz", 85, 92, 78, 96, 88));

// -----------------------------------------------------------------------------
// Student Exercise
// -----------------------------------------------------------------------------
console.log("\n--- Student Exercise ---");

// TODO: Implement the following functions using rest parameters

// 1. Create a function that finds the maximum value among any number of arguments
function findMax(...numbers: number[]): number | undefined {
    if (numbers.length === 0) {
        return undefined;
    }
    
    let max = numbers[0];
    for (let i = 1; i < numbers.length; i++) {
        if (numbers[i] > max) {
            max = numbers[i];
        }
    }
    return max;
}

// 2. Create a function that concatenates strings with a custom separator
function joinStrings(separator: string, ...strings: string[]): string {
    return strings.join(separator);
}

// 3. Create a function that applies multiple transformations to a value
type Transformer<T> = (value: T) => T;

function applyTransformations<T>(value: T, ...transformers: Transformer<T>[]): T {
    let result = value;
    for (let i = 0; i < transformers.length; i++) {
        result = transformers[i](result);
    }
    return result;
}

// 4. Create a function that validates multiple conditions
type Validator<T> = (value: T) => boolean;

function validateAll<T>(value: T, ...validators: Validator<T>[]): { isValid: boolean, failedCount: number } {
    let failedCount = 0;
    
    for (let i = 0; i < validators.length; i++) {
        if (!validators[i](value)) {
            failedCount++;
        }
    }
    
    return {
        isValid: failedCount === 0,
        failedCount
    };
}

// 5. Create a function that merges multiple objects
function mergeObjects<T extends object>(...objects: T[]): T {
    const result = {} as T;
    
    for (let i = 0; i < objects.length; i++) {
        const obj = objects[i];
        for (const key in obj) {
            if (obj.hasOwnProperty(key)) {
                result[key] = obj[key];
            }
        }
    }
    
    return result;
}

// 6. Create a function that logs messages with multiple tags
function logWithTags(message: string, ...tags: string[]): string {
    const tagString = tags.length > 0 ? `[${tags.join('][')}] ` : '';
    return `${tagString}${message}`;
}

// Test the implemented functions
console.log("Testing implemented functions:");

console.log(`findMax() = ${findMax()}`);
console.log(`findMax(3, 7, 2, 9, 1) = ${findMax(3, 7, 2, 9, 1)}`);

console.log(`joinStrings(" - ") = "${joinStrings(" - ")}"`);
console.log(`joinStrings(" | ", "apple", "banana", "cherry") = "${joinStrings(" | ", "apple", "banana", "cherry")}"`);

// Test transformations
const double = (n: number): number => n * 2;
const addTen = (n: number): number => n + 10;
const square = (n: number): number => n * n;

console.log(`applyTransformations(5, double, addTen) = ${applyTransformations(5, double, addTen)}`);
console.log(`applyTransformations(3, double, addTen, square) = ${applyTransformations(3, double, addTen, square)}`);

// Test validators
const isPositive = (n: number): boolean => n > 0;
const isEven = (n: number): boolean => n % 2 === 0;
const isLessThan100 = (n: number): boolean => n < 100;

console.log(`validateAll(8, isPositive, isEven) =`, validateAll(8, isPositive, isEven));
console.log(`validateAll(-5, isPositive, isEven, isLessThan100) =`, validateAll(-5, isPositive, isEven, isLessThan100));

// Test object merging
const obj1 = { name: "John", age: 30 };
const obj2 = { city: "New York", age: 31 }; // age will override
const obj3 = { country: "USA" };

console.log(`mergeObjects(obj1, obj2, obj3) =`, mergeObjects(obj1, obj2, obj3));

console.log(`logWithTags("System started") = "${logWithTags("System started")}"`);
console.log(`logWithTags("User login", "AUTH", "INFO") = "${logWithTags("User login", "AUTH", "INFO")}"`);
console.log(`logWithTags("Error occurred", "ERROR", "DATABASE", "CRITICAL") = "${logWithTags("Error occurred", "ERROR", "DATABASE", "CRITICAL")}"`);

// 7. Demonstrate rest parameters with spread syntax
function calculateStats(...numbers: number[]): object {
    const sorted = [...numbers].sort((a, b) => a - b);
    const sum = numbers.reduce((total, num) => total + num, 0);
    
    return {
        count: numbers.length,
        sum,
        average: sum / numbers.length,
        median: sorted[Math.floor(sorted.length / 2)],
        range: sorted[sorted.length - 1] - sorted[0]
    };
}

const testScores = [85, 92, 78, 96, 88, 91, 83];
console.log(`calculateStats(...testScores) =`, calculateStats(...testScores));

// -----------------------------------------------------------------------------
// Expected Output
// -----------------------------------------------------------------------------
/*
--- Code Demonstration: Rest Parameters ---
1. Basic rest parameters:
sum() = 0
sum(5) = 5
sum(1, 2, 3) = 6
sum(10, 20, 30, 40, 50) = 150

2. Rest parameters with regular parameters:
createMessage("INFO") = INFO: 
createMessage("ERROR", "File not found") = ERROR: File not found
createMessage("DEBUG", "User", "logged", "in", "successfully") = DEBUG: User logged in successfully

3. Rest parameters with generics:
processValues(numberToString, 1, 2, 3) = [Number: 1, Number: 2, Number: 3]
processValues(booleanToString, true, false) = [Boolean: true, Boolean: false]

4. Rest parameters as arrays:
Items received: [apple, banana, cherry]
Array length: 3
First item: apple
Last item: cherry
Uppercased: [APPLE, BANANA, CHERRY]

5. Rest parameters for data analysis:
analyzeScores("Math Test"): { testName: 'Math Test', message: 'No scores provided' }
analyzeScores("Science Quiz", 85, 92, 78, 96, 88): { testName: 'Science Quiz', count: 5, average: 87.8, highest: 96, lowest: 78, total: 439 }

--- Student Exercise ---
Testing implemented functions:
findMax() = undefined
findMax(3, 7, 2, 9, 1) = 9
joinStrings(" - ") = ""
joinStrings(" | ", "apple", "banana", "cherry") = "apple | banana | cherry"
applyTransformations(5, double, addTen) = 20
applyTransformations(3, double, addTen, square) = 256
validateAll(8, isPositive, isEven) = { isValid: true, failedCount: 0 }
validateAll(-5, isPositive, isEven, isLessThan100) = { isValid: false, failedCount: 2 }
mergeObjects(obj1, obj2, obj3) = { name: 'John', age: 31, city: 'New York', country: 'USA' }
logWithTags("System started") = "System started"
logWithTags("User login", "AUTH", "INFO") = "[AUTH][INFO] User login"
logWithTags("Error occurred", "ERROR", "DATABASE", "CRITICAL") = "[ERROR][DATABASE][CRITICAL] Error occurred"
calculateStats(...testScores) = { count: 7, sum: 613, average: 87.57142857142857, median: 88, range: 18 }
*/
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Common Mistakes & Tips
// -----------------------------------------------------------------------------
// - Mistake: Trying to use rest parameters in the middle of the parameter list. Rest parameters must be the last parameter.
// - Mistake: Forgetting that rest parameters create an actual array, not an array-like object.
// - Tip: Rest parameters are perfect for mathematical operations that can work with any number of values.
// - Tip: Use rest parameters with the spread operator to pass arrays to functions that expect individual arguments.
// - Tip: Rest parameters work well with array methods like `map`, `filter`, and `reduce`.
// - Tip: TypeScript provides excellent type safety for rest parameters, ensuring all collected arguments match the specified type.
// -----------------------------------------------------------------------------
