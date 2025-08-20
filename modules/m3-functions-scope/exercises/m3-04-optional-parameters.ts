/**
 * @file m3-04-optional-parameters.ts
 * @author TypeScript Course <course@example.com>
 * @date 2025-08-15
 *
 * @description This exercise demonstrates optional parameters in TypeScript functions.
 * It covers the `?` syntax, parameter ordering rules, and how to handle optional
 * parameters safely with proper type checking and default behaviors.
 */

// @learning-objective: Be able to define and use optional parameters correctly, understanding their type implications and proper ordering in function signatures.

// -----------------------------------------------------------------------------
// Instructions
// -----------------------------------------------------------------------------
// 1. Read the 'Code Demonstration' section to understand optional parameters.
// 2. Predict the output of all `console.log` statements.
// 3. Complete the 'Student Exercise' section by implementing functions with optional parameters.
// 4. Run the file using `bun run <path_to_file>` and verify your predictions.
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Code Demonstration
// -----------------------------------------------------------------------------
console.log("--- Code Demonstration: Optional Parameters ---");

// Part 1: Basic Optional Parameters
// Optional parameters are marked with `?` and must come after required parameters
function greetUser(name: string, title?: string): string {
    if (title) {
        return `Hello, ${title} ${name}!`;
    } else {
        return `Hello, ${name}!`;
    }
}

console.log("1. Basic optional parameters:");
console.log(`greetUser("Alice") = ${greetUser("Alice")}`);
console.log(`greetUser("Bob", "Dr.") = ${greetUser("Bob", "Dr.")}`);

// Part 2: Multiple Optional Parameters
function createMessage(text: string, prefix?: string, suffix?: string): string {
    let message = text;
    
    if (prefix) {
        message = prefix + message;
    }
    
    if (suffix) {
        message = message + suffix;
    }
    
    return message;
}

console.log("\n2. Multiple optional parameters:");
console.log(`createMessage("Hello") = ${createMessage("Hello")}`);
console.log(`createMessage("Hello", "[INFO] ") = ${createMessage("Hello", "[INFO] ")}`);
console.log(`createMessage("Hello", "[INFO] ", " - End") = ${createMessage("Hello", "[INFO] ", " - End")}`);

// Part 3: Optional Parameters with Type Unions
// Optional parameters have type `T | undefined`
function processValue(value: number, formatter?: (n: number) => string): string {
    if (formatter) {
        return formatter(value);
    } else {
        return value.toString();
    }
}

const currencyFormatter = (n: number): string => `$${n.toFixed(2)}`;
const percentFormatter = (n: number): string => `${(n * 100).toFixed(1)}%`;

console.log("\n3. Optional function parameters:");
console.log(`processValue(42) = ${processValue(42)}`);
console.log(`processValue(42.567, currencyFormatter) = ${processValue(42.567, currencyFormatter)}`);
console.log(`processValue(0.75, percentFormatter) = ${processValue(0.75, percentFormatter)}`);

// Part 4: Optional Object Properties
interface UserProfile {
    name: string;
    email: string;
    age?: number;        // Optional property
    phone?: string;      // Optional property
}

function displayProfile(profile: UserProfile): string {
    let info = `Name: ${profile.name}, Email: ${profile.email}`;
    
    if (profile.age !== undefined) {
        info += `, Age: ${profile.age}`;
    }
    
    if (profile.phone) {
        info += `, Phone: ${profile.phone}`;
    }
    
    return info;
}

console.log("\n4. Optional object properties:");
const user1: UserProfile = { name: "John", email: "john@example.com" };
const user2: UserProfile = { name: "Jane", email: "jane@example.com", age: 30 };
const user3: UserProfile = { name: "Bob", email: "bob@example.com", age: 25, phone: "555-1234" };

console.log(`displayProfile(user1) = ${displayProfile(user1)}`);
console.log(`displayProfile(user2) = ${displayProfile(user2)}`);
console.log(`displayProfile(user3) = ${displayProfile(user3)}`);

// Part 5: Optional Parameters vs Undefined
// Optional parameters can be omitted or explicitly passed as undefined
function logMessage(message: string, level?: string): void {
    const logLevel = level || "INFO";
    console.log(`[${logLevel}] ${message}`);
}

console.log("\n5. Optional vs undefined:");
logMessage("System started");
logMessage("Warning occurred", "WARN");
logMessage("Error detected", undefined); // Explicitly passing undefined

// -----------------------------------------------------------------------------
// Student Exercise
// -----------------------------------------------------------------------------
console.log("\n--- Student Exercise ---");

// TODO: Implement the following functions with optional parameters

// 1. Create a function to format a person's name with optional middle name
function formatFullName(firstName: string, lastName: string, middleName?: string): string {
    if (middleName) {
        return `${firstName} ${middleName} ${lastName}`;
    } else {
        return `${firstName} ${lastName}`;
    }
}

// 2. Create a function to calculate area with optional precision
function calculateCircleArea(radius: number, precision?: number): number {
    const area = Math.PI * radius * radius;
    if (precision !== undefined) {
        return Number(area.toFixed(precision));
    } else {
        return area;
    }
}

// 3. Create a function to build a URL with optional query parameters
interface QueryParams {
    [key: string]: string | number;
}

function buildUrl(baseUrl: string, path?: string, params?: QueryParams): string {
    let url = baseUrl;
    
    if (path) {
        url += path.startsWith('/') ? path : '/' + path;
    }
    
    if (params) {
        const queryString = Object.keys(params)
            .map(key => `${key}=${params[key]}`)
            .join('&');
        url += '?' + queryString;
    }
    
    return url;
}

// 4. Create a function to send notifications with optional settings
interface NotificationSettings {
    sound?: boolean;
    vibrate?: boolean;
    priority?: 'low' | 'normal' | 'high';
}

function sendNotification(message: string, title?: string, settings?: NotificationSettings): string {
    let notification = `Notification: ${message}`;
    
    if (title) {
        notification = `${title} - ${notification}`;
    }
    
    if (settings) {
        const features: string[] = [];
        if (settings.sound) features.push('sound');
        if (settings.vibrate) features.push('vibrate');
        if (settings.priority) features.push(`priority: ${settings.priority}`);
        
        if (features.length > 0) {
            notification += ` [${features.join(', ')}]`;
        }
    }
    
    return notification;
}

// 5. Create a function to search arrays with optional criteria
function searchArray<T>(
    array: T[], 
    predicate: (item: T) => boolean, 
    limit?: number
): T[] {
    const results: T[] = [];
    
    for (let i = 0; i < array.length; i++) {
        if (predicate(array[i])) {
            results.push(array[i]);
            if (limit !== undefined && results.length >= limit) {
                break;
            }
        }
    }
    
    return results;
}

// Test the implemented functions
console.log("Testing implemented functions:");

console.log(`formatFullName("John", "Doe") = ${formatFullName("John", "Doe")}`);
console.log(`formatFullName("John", "Doe", "Michael") = ${formatFullName("John", "Doe", "Michael")}`);

console.log(`calculateCircleArea(5) = ${calculateCircleArea(5)}`);
console.log(`calculateCircleArea(5, 2) = ${calculateCircleArea(5, 2)}`);

console.log(`buildUrl("https://api.example.com") = ${buildUrl("https://api.example.com")}`);
console.log(`buildUrl("https://api.example.com", "/users") = ${buildUrl("https://api.example.com", "/users")}`);
console.log(`buildUrl("https://api.example.com", "/users", {page: 1, limit: 10}) = ${buildUrl("https://api.example.com", "/users", {page: 1, limit: 10})}`);

console.log(`sendNotification("Hello World") = ${sendNotification("Hello World")}`);
console.log(`sendNotification("Hello World", "Greeting") = ${sendNotification("Hello World", "Greeting")}`);
console.log(`sendNotification("Hello World", "Greeting", {sound: true, priority: "high"}) = ${sendNotification("Hello World", "Greeting", {sound: true, priority: "high"})}`);

const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const evenNumbers = searchArray(numbers, n => n % 2 === 0);
const firstThreeEvens = searchArray(numbers, n => n % 2 === 0, 3);

console.log(`searchArray for even numbers: [${evenNumbers.join(', ')}]`);
console.log(`searchArray for first 3 even numbers: [${firstThreeEvens.join(', ')}]`);

// -----------------------------------------------------------------------------
// Expected Output
// -----------------------------------------------------------------------------
/*
--- Code Demonstration: Optional Parameters ---
1. Basic optional parameters:
greetUser("Alice") = Hello, Alice!
greetUser("Bob", "Dr.") = Hello, Dr. Bob!

2. Multiple optional parameters:
createMessage("Hello") = Hello
createMessage("Hello", "[INFO] ") = [INFO] Hello
createMessage("Hello", "[INFO] ", " - End") = [INFO] Hello - End

3. Optional function parameters:
processValue(42) = 42
processValue(42.567, currencyFormatter) = $42.57
processValue(0.75, percentFormatter) = 75.0%

4. Optional object properties:
displayProfile(user1) = Name: John, Email: john@example.com
displayProfile(user2) = Name: Jane, Email: jane@example.com, Age: 30
displayProfile(user3) = Name: Bob, Email: bob@example.com, Age: 25, Phone: 555-1234

5. Optional vs undefined:
[INFO] System started
[WARN] Warning occurred
[INFO] Error detected

--- Student Exercise ---
Testing implemented functions:
formatFullName("John", "Doe") = John Doe
formatFullName("John", "Doe", "Michael") = John Michael Doe
calculateCircleArea(5) = 78.53981633974483
calculateCircleArea(5, 2) = 78.54
buildUrl("https://api.example.com") = https://api.example.com
buildUrl("https://api.example.com", "/users") = https://api.example.com/users
buildUrl("https://api.example.com", "/users", {page: 1, limit: 10}) = https://api.example.com/users?page=1&limit=10
sendNotification("Hello World") = Notification: Hello World
sendNotification("Hello World", "Greeting") = Greeting - Notification: Hello World
sendNotification("Hello World", "Greeting", {sound: true, priority: "high"}) = Greeting - Notification: Hello World [sound, priority: high]
searchArray for even numbers: [2, 4, 6, 8, 10]
searchArray for first 3 even numbers: [2, 4, 6]
*/
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Common Mistakes & Tips
// -----------------------------------------------------------------------------
// - Mistake: Placing optional parameters before required ones. Optional parameters must come after required parameters.
// - Mistake: Not checking if optional parameters are defined before using them, leading to potential undefined errors.
// - Tip: Use type guards (`if (param)` or `if (param !== undefined)`) to safely handle optional parameters.
// - Tip: Remember that optional parameters have type `T | undefined`, so TypeScript will enforce proper checking.
// - Tip: Consider using default parameters (next exercise) when you want to provide fallback values.
// - Tip: Optional object properties work the same way as optional function parameters.
// -----------------------------------------------------------------------------
