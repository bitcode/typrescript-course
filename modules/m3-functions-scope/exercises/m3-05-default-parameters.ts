/**
 * @file m3-05-default-parameters.ts
 * @author TypeScript Course <course@example.com>
 * @date 2025-08-15
 *
 * @description This exercise demonstrates default parameters in TypeScript functions.
 * It covers default value syntax, parameter evaluation timing, and how default parameters
 * interact with TypeScript's type system to provide both flexibility and type safety.
 */

// @learning-objective: Be able to define functions with default parameters, understand when default values are evaluated, and combine default parameters with TypeScript's type system effectively.

// -----------------------------------------------------------------------------
// Instructions
// -----------------------------------------------------------------------------
// 1. Read the 'Code Demonstration' section to understand default parameters.
// 2. Predict the output of all `console.log` statements.
// 3. Complete the 'Student Exercise' section by implementing functions with default parameters.
// 4. Run the file using `bun run <path_to_file>` and verify your predictions.
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Code Demonstration
// -----------------------------------------------------------------------------
console.log("--- Code Demonstration: Default Parameters ---");

// Part 1: Basic Default Parameters
// Default parameters provide fallback values when arguments are not provided
function greetWithDefault(name: string, greeting: string = "Hello"): string {
    return `${greeting}, ${name}!`;
}

console.log("1. Basic default parameters:");
console.log(`greetWithDefault("Alice") = ${greetWithDefault("Alice")}`);
console.log(`greetWithDefault("Bob", "Hi") = ${greetWithDefault("Bob", "Hi")}`);
console.log(`greetWithDefault("Charlie", "Good morning") = ${greetWithDefault("Charlie", "Good morning")}`);

// Part 2: Default Parameters with Different Types
function createUser(name: string, age: number = 18, isActive: boolean = true): object {
    return {
        name,
        age,
        isActive,
        createdAt: new Date().toISOString()
    };
}

console.log("\n2. Multiple default parameters:");
console.log(`createUser("John"):`, createUser("John"));
console.log(`createUser("Jane", 25):`, createUser("Jane", 25));
console.log(`createUser("Bob", 30, false):`, createUser("Bob", 30, false));

// Part 3: Default Parameters with Expressions
// Default values can be expressions that are evaluated at call time
function logWithTimestamp(message: string, timestamp: string = new Date().toISOString()): void {
    console.log(`[${timestamp}] ${message}`);
}

console.log("\n3. Default parameters with expressions:");
logWithTimestamp("First message");
// Small delay to show different timestamps
setTimeout(() => {
    logWithTimestamp("Second message");
}, 10);

// Part 4: Default Parameters Referencing Other Parameters
function createRectangle(width: number, height: number = width): object {
    return {
        width,
        height,
        area: width * height,
        isSquare: width === height
    };
}

console.log("\n4. Default parameters referencing other parameters:");
console.log(`createRectangle(5):`, createRectangle(5));
console.log(`createRectangle(4, 6):`, createRectangle(4, 6));

// Part 5: Default Parameters with Complex Objects
interface DatabaseConfig {
    host: string;
    port: number;
    database: string;
    timeout: number;
}

function connectToDatabase(
    host: string,
    port: number = 5432,
    database: string = "defaultdb",
    config: Partial<DatabaseConfig> = {}
): DatabaseConfig {
    return {
        host,
        port,
        database,
        timeout: 30000,
        ...config
    };
}

console.log("\n5. Default parameters with objects:");
console.log(`connectToDatabase("localhost"):`, connectToDatabase("localhost"));
console.log(`connectToDatabase("localhost", 3306, "myapp"):`, connectToDatabase("localhost", 3306, "myapp"));
console.log(`connectToDatabase("localhost", 3306, "myapp", {timeout: 60000}):`, 
    connectToDatabase("localhost", 3306, "myapp", {timeout: 60000}));

// Part 6: Default Parameters vs Optional Parameters
// Default parameters are automatically optional
function processData(data: string[], separator: string = ",", includeIndex: boolean = false): string {
    return data.map((item, index) => {
        return includeIndex ? `${index}${separator}${item}` : item;
    }).join(separator);
}

const sampleData = ["apple", "banana", "cherry"];
console.log("\n6. Default vs optional parameters:");
console.log(`processData(sampleData) = ${processData(sampleData)}`);
console.log(`processData(sampleData, " | ") = ${processData(sampleData, " | ")}`);
console.log(`processData(sampleData, " | ", true) = ${processData(sampleData, " | ", true)}`);

// -----------------------------------------------------------------------------
// Student Exercise
// -----------------------------------------------------------------------------
console.log("\n--- Student Exercise ---");

// TODO: Implement the following functions with default parameters

// 1. Create a function to format currency with default currency and precision
function formatCurrency(amount: number, currency: string = "USD", precision: number = 2): string {
    return `${currency} ${amount.toFixed(precision)}`;
}

// 2. Create a function to generate a range of numbers with default step
function generateRange(start: number, end: number, step: number = 1): number[] {
    const result: number[] = [];
    for (let i = start; i <= end; i += step) {
        result.push(i);
    }
    return result;
}

// 3. Create a function to send HTTP requests with default options
interface HttpOptions {
    method: string;
    headers: Record<string, string>;
    timeout: number;
}

function createHttpRequest(
    url: string, 
    method: string = "GET",
    headers: Record<string, string> = {"Content-Type": "application/json"},
    timeout: number = 5000
): HttpOptions {
    return {
        method,
        headers,
        timeout
    };
}

// 4. Create a function to paginate data with default page size
function paginateArray<T>(
    data: T[], 
    page: number = 1, 
    pageSize: number = 10
): { items: T[], totalPages: number, currentPage: number } {
    const startIndex = (page - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    const items = data.slice(startIndex, endIndex);
    const totalPages = Math.ceil(data.length / pageSize);
    
    return {
        items,
        totalPages,
        currentPage: page
    };
}

// 5. Create a function to validate and sanitize input with default options
interface ValidationOptions {
    minLength: number;
    maxLength: number;
    allowSpecialChars: boolean;
    trim: boolean;
}

function validateInput(
    input: string,
    options: ValidationOptions = {
        minLength: 1,
        maxLength: 100,
        allowSpecialChars: false,
        trim: true
    }
): { isValid: boolean, sanitized: string, errors: string[] } {
    let sanitized = options.trim ? input.trim() : input;
    const errors: string[] = [];
    
    if (sanitized.length < options.minLength) {
        errors.push(`Input too short (minimum ${options.minLength} characters)`);
    }
    
    if (sanitized.length > options.maxLength) {
        errors.push(`Input too long (maximum ${options.maxLength} characters)`);
        sanitized = sanitized.substring(0, options.maxLength);
    }
    
    if (!options.allowSpecialChars && /[^a-zA-Z0-9\s]/.test(sanitized)) {
        errors.push("Special characters not allowed");
        sanitized = sanitized.replace(/[^a-zA-Z0-9\s]/g, '');
    }
    
    return {
        isValid: errors.length === 0,
        sanitized,
        errors
    };
}

// Test the implemented functions
console.log("Testing implemented functions:");

console.log(`formatCurrency(123.456) = ${formatCurrency(123.456)}`);
console.log(`formatCurrency(123.456, "EUR") = ${formatCurrency(123.456, "EUR")}`);
console.log(`formatCurrency(123.456, "JPY", 0) = ${formatCurrency(123.456, "JPY", 0)}`);

console.log(`generateRange(1, 5) = [${generateRange(1, 5).join(', ')}]`);
console.log(`generateRange(0, 10, 2) = [${generateRange(0, 10, 2).join(', ')}]`);

console.log(`createHttpRequest("https://api.example.com"):`, createHttpRequest("https://api.example.com"));
console.log(`createHttpRequest("https://api.example.com", "POST"):`, createHttpRequest("https://api.example.com", "POST"));

const testData = Array.from({length: 25}, (_, i) => `item${i + 1}`);
const page1 = paginateArray(testData);
const page2 = paginateArray(testData, 2, 5);

console.log(`paginateArray default: ${page1.items.length} items, page ${page1.currentPage}/${page1.totalPages}`);
console.log(`paginateArray(data, 2, 5): [${page2.items.join(', ')}]`);

const validation1 = validateInput("  Hello World!  ");
const validation2 = validateInput("Hi", { minLength: 5, maxLength: 10, allowSpecialChars: true, trim: true });

console.log(`validateInput("  Hello World!  "):`, validation1);
console.log(`validateInput("Hi", custom options):`, validation2);

// 6. Demonstrate default parameter evaluation timing
let counter = 0;
function getNextId(): number {
    return ++counter;
}

function createItem(name: string, id: number = getNextId()): object {
    return { name, id };
}

console.log("\nDefault parameter evaluation timing:");
console.log(`createItem("First"):`, createItem("First"));
console.log(`createItem("Second"):`, createItem("Second"));
console.log(`createItem("Third", 100):`, createItem("Third", 100));
console.log(`createItem("Fourth"):`, createItem("Fourth"));

// -----------------------------------------------------------------------------
// Expected Output
// -----------------------------------------------------------------------------
/*
--- Code Demonstration: Default Parameters ---
1. Basic default parameters:
greetWithDefault("Alice") = Hello, Alice!
greetWithDefault("Bob", "Hi") = Hi, Bob!
greetWithDefault("Charlie", "Good morning") = Good morning, Charlie!

2. Multiple default parameters:
createUser("John"): { name: 'John', age: 18, isActive: true, createdAt: '2025-08-15T...' }
createUser("Jane", 25): { name: 'Jane', age: 25, isActive: true, createdAt: '2025-08-15T...' }
createUser("Bob", 30, false): { name: 'Bob', age: 30, isActive: false, createdAt: '2025-08-15T...' }

3. Default parameters with expressions:
[2025-08-15T...] First message
[2025-08-15T...] Second message

4. Default parameters referencing other parameters:
createRectangle(5): { width: 5, height: 5, area: 25, isSquare: true }
createRectangle(4, 6): { width: 4, height: 6, area: 24, isSquare: false }

5. Default parameters with objects:
connectToDatabase("localhost"): { host: 'localhost', port: 5432, database: 'defaultdb', timeout: 30000 }
connectToDatabase("localhost", 3306, "myapp"): { host: 'localhost', port: 3306, database: 'myapp', timeout: 30000 }
connectToDatabase("localhost", 3306, "myapp", {timeout: 60000}): { host: 'localhost', port: 3306, database: 'myapp', timeout: 60000 }

6. Default vs optional parameters:
processData(sampleData) = apple,banana,cherry
processData(sampleData, " | ") = apple | banana | cherry
processData(sampleData, " | ", true) = 0 | apple | 1 | banana | 2 | cherry

--- Student Exercise ---
Testing implemented functions:
formatCurrency(123.456) = USD 123.46
formatCurrency(123.456, "EUR") = EUR 123.46
formatCurrency(123.456, "JPY", 0) = JPY 123
generateRange(1, 5) = [1, 2, 3, 4, 5]
generateRange(0, 10, 2) = [0, 2, 4, 6, 8, 10]
createHttpRequest("https://api.example.com"): { method: 'GET', headers: { 'Content-Type': 'application/json' }, timeout: 5000 }
createHttpRequest("https://api.example.com", "POST"): { method: 'POST', headers: { 'Content-Type': 'application/json' }, timeout: 5000 }
paginateArray default: 10 items, page 1/3
paginateArray(data, 2, 5): [item6, item7, item8, item9, item10]
validateInput("  Hello World!  "): { isValid: false, sanitized: 'Hello World', errors: ['Special characters not allowed'] }
validateInput("Hi", custom options): { isValid: false, sanitized: 'Hi', errors: ['Input too short (minimum 5 characters)'] }

Default parameter evaluation timing:
createItem("First"): { name: 'First', id: 1 }
createItem("Second"): { name: 'Second', id: 2 }
createItem("Third", 100): { name: 'Third', id: 100 }
createItem("Fourth"): { name: 'Fourth', id: 3 }
*/
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Common Mistakes & Tips
// -----------------------------------------------------------------------------
// - Mistake: Assuming default parameters are evaluated once when the function is defined. They're evaluated each time the function is called.
// - Mistake: Trying to reference parameters that come after the current one in default value expressions.
// - Tip: Default parameters make functions more flexible and reduce the need for function overloading.
// - Tip: Use default parameters instead of optional parameters when you have a sensible default value.
// - Tip: Default parameters can reference earlier parameters, enabling powerful patterns like making height default to width for squares.
// - Tip: Complex default objects should often use the spread operator to merge with provided values.
// -----------------------------------------------------------------------------
