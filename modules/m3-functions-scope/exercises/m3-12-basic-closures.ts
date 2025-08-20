/**
 * @file m3-12-basic-closures.ts
 * @author TypeScript Course <course@example.com>
 * @date 2025-08-15
 *
 * @description This exercise introduces the fundamental concept of closures in JavaScript/TypeScript.
 * It demonstrates how inner functions can access variables from their outer scope even after
 * the outer function has finished executing, creating powerful patterns for data encapsulation.
 */

// @learning-objective: Be able to understand how closures work, create functions that use closures to remember their environment, and explain the memory implications of closures.

// -----------------------------------------------------------------------------
// Instructions
// -----------------------------------------------------------------------------
// 1. Read the 'Code Demonstration' section to understand basic closures.
// 2. Predict the output of all `console.log` statements.
// 3. Complete the 'Student Exercise' section by implementing closure-based functions.
// 4. Run the file using `bun run <path_to_file>` and verify your predictions.
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Code Demonstration
// -----------------------------------------------------------------------------
console.log("--- Code Demonstration: Basic Closures ---");

// Part 1: Simple Closure Example
function createGreeter(name: string): () => string {
    // This variable will be "remembered" by the returned function
    const greeting = `Hello, ${name}!`;
    
    // The returned function forms a closure over the 'greeting' variable
    return function(): string {
        return greeting;
    };
}

console.log("1. Simple closure:");
const greetAlice = createGreeter("Alice");
const greetBob = createGreeter("Bob");

console.log(`greetAlice(): ${greetAlice()}`);
console.log(`greetBob(): ${greetBob()}`);

// Part 2: Closure with Mutable State
function createCounter(): () => number {
    let count = 0; // This variable persists between function calls
    
    return function(): number {
        count++; // Each call modifies the same 'count' variable
        return count;
    };
}

console.log("\n2. Closure with mutable state:");
const counter1 = createCounter();
const counter2 = createCounter(); // Creates a separate closure with its own 'count'

console.log(`counter1(): ${counter1()}`); // 1
console.log(`counter1(): ${counter1()}`); // 2
console.log(`counter2(): ${counter2()}`); // 1 (separate closure)
console.log(`counter1(): ${counter1()}`); // 3
console.log(`counter2(): ${counter2()}`); // 2

// Part 3: Closure Accessing Multiple Variables
function createCalculator(initialValue: number): (operation: string, value: number) => number {
    let current = initialValue;
    let history: string[] = [];
    
    return function(operation: string, value: number): number {
        const oldValue = current;
        
        switch (operation) {
            case 'add':
                current += value;
                break;
            case 'subtract':
                current -= value;
                break;
            case 'multiply':
                current *= value;
                break;
            case 'divide':
                current /= value;
                break;
        }
        
        history.push(`${oldValue} ${operation} ${value} = ${current}`);
        console.log(`Calculator: ${history[history.length - 1]}`);
        
        return current;
    };
}

console.log("\n3. Closure accessing multiple variables:");
const calc = createCalculator(10);
calc('add', 5);
calc('multiply', 2);
calc('subtract', 3);

// Part 4: Closure in Loops (Common Gotcha)
function demonstrateLoopClosure(): void {
    console.log("\n4. Closure in loops:");
    
    const functions: (() => void)[] = [];
    
    // Using let creates a new binding for each iteration
    for (let i = 0; i < 3; i++) {
        functions.push(function() {
            console.log(`Function ${i}`);
        });
    }
    
    console.log("Calling functions created with let:");
    functions.forEach(fn => fn());
}

demonstrateLoopClosure();

// Part 5: Closure with Parameters
function createMultiplier(factor: number): (value: number) => number {
    // The 'factor' parameter is captured by the closure
    return function(value: number): number {
        return value * factor;
    };
}

console.log("\n5. Closure with parameters:");
const double = createMultiplier(2);
const triple = createMultiplier(3);

console.log(`double(5): ${double(5)}`);
console.log(`triple(4): ${triple(4)}`);

// Part 6: Nested Closures
function createNestedClosure(outerValue: string): () => () => string {
    const outerVar = `Outer: ${outerValue}`;
    
    return function(): () => string {
        const middleVar = `Middle: ${outerValue}`;
        
        return function(): string {
            const innerVar = `Inner: ${outerValue}`;
            return `${outerVar}, ${middleVar}, ${innerVar}`;
        };
    };
}

console.log("\n6. Nested closures:");
const outerFunc = createNestedClosure("test");
const middleFunc = outerFunc();
const innerFunc = middleFunc();
console.log(`innerFunc(): ${innerFunc()}`);

// -----------------------------------------------------------------------------
// Student Exercise
// -----------------------------------------------------------------------------
console.log("\n--- Student Exercise ---");

// TODO: Implement the following functions using closures

// 1. Create a function that returns a personalized greeting function
function createPersonalGreeting(name: string, timeOfDay: string): () => string {
    return function(): string {
        return `Good ${timeOfDay}, ${name}!`;
    };
}

// 2. Create a function that maintains a running total
function createAccumulator(initialValue: number = 0): (value: number) => number {
    let total = initialValue;
    
    return function(value: number): number {
        total += value;
        return total;
    };
}

// 3. Create a function that remembers the last N values
function createMemory<T>(size: number): (value: T) => T[] {
    const memory: T[] = [];
    
    return function(value: T): T[] {
        memory.push(value);
        if (memory.length > size) {
            memory.shift(); // Remove oldest value
        }
        return [...memory]; // Return a copy
    };
}

// 4. Create a function that creates a validator with custom rules
function createValidator(minLength: number, maxLength: number): (input: string) => { isValid: boolean; errors: string[] } {
    return function(input: string): { isValid: boolean; errors: string[] } {
        const errors: string[] = [];
        
        if (input.length < minLength) {
            errors.push(`Input too short (minimum ${minLength} characters)`);
        }
        
        if (input.length > maxLength) {
            errors.push(`Input too long (maximum ${maxLength} characters)`);
        }
        
        return {
            isValid: errors.length === 0,
            errors
        };
    };
}

// 5. Create a function that creates a rate limiter
function createRateLimiter(maxCalls: number, timeWindow: number): () => boolean {
    const calls: number[] = [];
    
    return function(): boolean {
        const now = Date.now();
        
        // Remove calls outside the time window
        while (calls.length > 0 && calls[0] < now - timeWindow) {
            calls.shift();
        }
        
        if (calls.length < maxCalls) {
            calls.push(now);
            return true; // Call allowed
        }
        
        return false; // Rate limit exceeded
    };
}

// 6. Create a function that creates a memoized function
function createMemoized<T, R>(fn: (arg: T) => R): (arg: T) => R {
    const cache = new Map<T, R>();
    
    return function(arg: T): R {
        if (cache.has(arg)) {
            console.log(`Cache hit for: ${arg}`);
            return cache.get(arg)!;
        }
        
        console.log(`Computing result for: ${arg}`);
        const result = fn(arg);
        cache.set(arg, result);
        return result;
    };
}

// Test the implemented functions
console.log("Testing implemented functions:");

const morningGreeting = createPersonalGreeting("John", "morning");
const eveningGreeting = createPersonalGreeting("Jane", "evening");
console.log(`morningGreeting(): ${morningGreeting()}`);
console.log(`eveningGreeting(): ${eveningGreeting()}`);

const accumulator = createAccumulator(10);
console.log(`accumulator(5): ${accumulator(5)}`);
console.log(`accumulator(3): ${accumulator(3)}`);
console.log(`accumulator(-2): ${accumulator(-2)}`);

const memory = createMemory<string>(3);
console.log(`memory("first"): [${memory("first").join(', ')}]`);
console.log(`memory("second"): [${memory("second").join(', ')}]`);
console.log(`memory("third"): [${memory("third").join(', ')}]`);
console.log(`memory("fourth"): [${memory("fourth").join(', ')}]`); // Should drop "first"

const validator = createValidator(3, 10);
console.log(`validator("hi"):`, validator("hi"));
console.log(`validator("hello"):`, validator("hello"));
console.log(`validator("this is too long"):`, validator("this is too long"));

const rateLimiter = createRateLimiter(3, 1000); // 3 calls per second
console.log(`rateLimiter() call 1: ${rateLimiter()}`);
console.log(`rateLimiter() call 2: ${rateLimiter()}`);
console.log(`rateLimiter() call 3: ${rateLimiter()}`);
console.log(`rateLimiter() call 4: ${rateLimiter()}`); // Should be false

// Test memoization
const expensiveFunction = (n: number): number => {
    // Simulate expensive computation
    return n * n;
};

const memoizedSquare = createMemoized(expensiveFunction);
console.log(`memoizedSquare(5): ${memoizedSquare(5)}`);
console.log(`memoizedSquare(5): ${memoizedSquare(5)}`); // Should use cache
console.log(`memoizedSquare(3): ${memoizedSquare(3)}`);

// 7. Demonstrate closure memory persistence
function demonstrateMemoryPersistence(): void {
    console.log("\nDemonstrating closure memory persistence:");
    
    function createPersistentCounter(): () => number {
        let count = 0;
        console.log("Counter created with initial count:", count);
        
        return function(): number {
            count++;
            console.log("Counter incremented to:", count);
            return count;
        };
    }
    
    const persistentCounter = createPersistentCounter();
    
    // Even though createPersistentCounter has finished executing,
    // the 'count' variable persists in the closure
    setTimeout(() => {
        console.log("After 100ms delay:");
        persistentCounter();
        persistentCounter();
    }, 100);
}

demonstrateMemoryPersistence();

// -----------------------------------------------------------------------------
// Expected Output
// -----------------------------------------------------------------------------
/*
--- Code Demonstration: Basic Closures ---
1. Simple closure:
greetAlice(): Hello, Alice!
greetBob(): Hello, Bob!

2. Closure with mutable state:
counter1(): 1
counter1(): 2
counter2(): 1
counter1(): 3
counter2(): 2

3. Closure accessing multiple variables:
Calculator: 10 add 5 = 15
Calculator: 15 multiply 2 = 30
Calculator: 30 subtract 3 = 27

4. Closure in loops:
Calling functions created with let:
Function 0
Function 1
Function 2

5. Closure with parameters:
double(5): 10
triple(4): 12

6. Nested closures:
innerFunc(): Outer: test, Middle: test, Inner: test

--- Student Exercise ---
Testing implemented functions:
morningGreeting(): Good morning, John!
eveningGreeting(): Good evening, Jane!
accumulator(5): 15
accumulator(3): 18
accumulator(-2): 16
memory("first"): [first]
memory("second"): [first, second]
memory("third"): [first, second, third]
memory("fourth"): [second, third, fourth]
validator("hi"): { isValid: false, errors: ['Input too short (minimum 3 characters)'] }
validator("hello"): { isValid: true, errors: [] }
validator("this is too long"): { isValid: false, errors: ['Input too long (maximum 10 characters)'] }
rateLimiter() call 1: true
rateLimiter() call 2: true
rateLimiter() call 3: true
rateLimiter() call 4: false
Computing result for: 5
memoizedSquare(5): 25
Cache hit for: 5
memoizedSquare(5): 25
Computing result for: 3
memoizedSquare(3): 9

Demonstrating closure memory persistence:
Counter created with initial count: 0
After 100ms delay:
Counter incremented to: 1
Counter incremented to: 2
*/
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Common Mistakes & Tips
// -----------------------------------------------------------------------------
// - Mistake: Thinking that variables in closures are copied rather than referenced - they maintain a live reference.
// - Mistake: Creating closures in loops with var instead of let, causing all closures to share the same variable.
// - Tip: Closures are created every time a function is created, capturing the environment at that time.
// - Tip: Each closure maintains its own copy of the captured variables - they don't share state unless explicitly designed to.
// - Tip: Closures can lead to memory leaks if they hold references to large objects that are no longer needed.
// - Tip: Use closures to create private variables and methods, as JavaScript doesn't have built-in private access modifiers.
// -----------------------------------------------------------------------------
