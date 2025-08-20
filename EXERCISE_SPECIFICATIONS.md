# TypeScript Course: Exercise Specifications

This document provides a comprehensive specification for every exercise in the TypeScript course. It is the definitive reference for content creators, developers, and instructors, ensuring consistency and quality across all learning materials.

## 1. Exercise Overview Table

This master table provides a high-level overview of all exercises in the course.

| Exercise ID | Title | Concept Focus | Exercise Type | Difficulty | Estimated Time (min) |
| :---------- | :---- | :------------ | :------------ | :--------- | :------------------- |
| **Module 1: JavaScript Core** |
| m1-01 | Primitive Types | Identifying primitives | Prediction | Beginner | 5 |
| m1-02 | Typeof Operator | Using `typeof` | Prediction | Beginner | 5 |
| m1-03 | Strict Equality | `===` vs `==` | Debugging | Beginner | 10 |
| m1-04 | Primitive Immutability | String immutability | Prediction | Beginner | 10 |
| m1-05 | Type Checking Function | Implementing `isString` | Implementation | Beginner | 15 |
| m1-06 | `var` vs `let` Scoping | Function vs Block scope | Prediction | Beginner | 10 |
| m1-07 | `const` Declarations | `const` reassignment | Debugging | Beginner | 5 |
| m1-08 | Hoisting with `var` | Variable hoisting | Prediction | Intermediate | 10 |
| m1-09 | Temporal Dead Zone | `let`/`const` TDZ | Debugging | Intermediate | 10 |
| m1-10 | Global vs Function Scope | Scope chain | Implementation | Beginner | 15 |
| m1-11 | Stack Memory | Primitives on the stack | Prediction | Beginner | 10 |
| m1-12 | Heap Memory | Objects on the heap | Prediction | Intermediate | 10 |
| m1-13 | Reference vs Value | Copying references | Debugging | Intermediate | 15 |
| m1-14 | Call Stack Simulation | Tracing function calls | Prediction | Beginner | 10 |
| m1-15 | Call Stack Error | Stack overflow | Debugging | Intermediate | 10 |
| **Module 2: Control Flow & Operators** |
| m2-01 | Arithmetic Operators | Basic math operations | Implementation | Beginner | 5 |
| m2-02 | Operator Precedence | Order of operations | Prediction | Beginner | 10 |
| m2-03 | Comparison Operators | `>` vs `<` vs `===` | Implementation | Beginner | 10 |
| m2-04 | Logical Operators | `&&` and `||` short-circuiting | Prediction | Intermediate | 10 |
| m2-05 | Ternary Operator | Refactoring `if` to ternary | Implementation | Beginner | 10 |
| m2-06 | `if/else` Logic | Basic conditional branching | Implementation | Beginner | 10 |
| m2-07 | `switch` Statement | Multi-way branching | Implementation | Beginner | 15 |
| m2-08 | Nested Conditionals | Complex logic paths | Debugging | Intermediate | 15 |
| m2-09 | Falsy Values | Identifying falsy values | Prediction | Beginner | 10 |
| m2-10 | Conditional Logic Refactor | `switch` vs `if/else` | Implementation | Intermediate | 15 |
| m2-11 | `for` Loop Basics | Iterating N times | Implementation | Beginner | 10 |
| m2-12 | `while` Loop | Condition-based iteration | Implementation | Beginner | 10 |
| m2-13 | `do-while` Loop | Guaranteed first execution | Implementation | Intermediate | 10 |
| m2-14 | Manual Array `find` | Iterating with a `for` loop | Implementation | Beginner | 15 |
| m2-15 | Manual Array `filter` | Iterating and collecting | Implementation | Intermediate | 20 |
| **Module 3: Functions & Scope** |
| m3-01 | Function Declaration | Basic function definition | Implementation | Beginner | 5 |
| m3-02 | Function Expression | Assigning functions to vars | Implementation | Beginner | 10 |
| m3-03 | Declaration vs Expression | Hoisting differences | Prediction | Intermediate | 10 |
| m3-04 | Arrow Functions | Basic arrow function syntax | Implementation | Beginner | 10 |
| m3-05 | Default Parameters | Setting default values | Implementation | Beginner | 5 |
| m3-06 | Rest Parameters | Handling variable arguments | Implementation | Intermediate | 15 |
| m3-07 | Pass by Value | Primitives as arguments | Prediction | Beginner | 10 |
| m3-08 | Pass by Reference | Objects as arguments | Prediction | Intermediate | 15 |
| m3-09 | Basic Closure | Function remembering its scope | Prediction | Intermediate | 15 |
| m3-10 | Closure for Privacy | Private variable emulation | Implementation | Intermediate | 20 |
| m3-11 | Closure Counter | State management with closures | Implementation | Intermediate | 15 |
| m3-12 | Closure in Loops | Fixing the `var` in loop issue | Debugging | Advanced | 20 |
| m3-13 | Basic IIFE | Creating a private scope | Implementation | Beginner | 10 |
| m3-14 | IIFE with Parameters | Passing values into an IIFE | Implementation | Intermediate | 10 |
| m3-15 | IIFE for Module Pattern | Emulating a module | Implementation | Intermediate | 20 |
| **Module 4: Objects & Arrays** |
| m4-01 | Object Literals | Creating and accessing | Implementation | Beginner | 10 |
| m4-02 | Modifying Properties | Add, update, delete props | Implementation | Beginner | 10 |
| m4-03 | Bracket vs Dot Notation | Dynamic property access | Prediction | Beginner | 10 |
| m4-04 | `for...in` Loop | Iterating over object keys | Implementation | Intermediate | 15 |
| m4-05 | Object Equality | Reference checking | Debugging | Intermediate | 10 |
| m4-06 | Manual `Array.push` | Simulating `push` | Implementation | Beginner | 15 |
| m4-07 | Manual `Array.pop` | Simulating `pop` | Implementation | Beginner | 15 |
| m4-08 | Manual `Array.map` | Simulating `map` | Implementation | Intermediate | 20 |
| m4-09 | Manual `Array.reduce` | Simulating `reduce` | Implementation | Advanced | 25 |
| m4-10 | `for...of` Loop | Iterating over array values | Implementation | Beginner | 10 |
| m4-11 | Shallow Copy | Copying object references | Prediction | Intermediate | 15 |
| m4-12 | Deep Copy | Implementing a deep copy | Implementation | Advanced | 25 |
| m4-13 | Mutating vs Non-mutating | `slice` vs `splice` | Debugging | Intermediate | 15 |
| m4-14 | Array Destructuring | Unpacking array values | Implementation | Beginner | 10 |
| m4-15 | Object Destructuring | Unpacking object properties | Implementation | Beginner | 10 |
| **Module 5: Runtime Deep Dive** |
| m5-01 | Sync vs Async | `setTimeout` order | Prediction | Beginner | 10 |
| m5-02 | Event Loop: Macrotask | `setTimeout` vs sync code | Prediction | Intermediate | 15 |
| m5-03 | Event Loop: Microtask | `Promise.then` vs `setTimeout` | Prediction | Intermediate | 20 |
| m5-04 | Complex Event Loop | Mixed async operations | Prediction | Advanced | 25 |
| m5-05 | Creating a Promise | `new Promise` constructor | Implementation | Beginner | 15 |
| m5-06 | `async/await` Basics | Consuming promises | Implementation | Intermediate | 15 |
| m5-07 | `Promise.all` | Handling multiple promises | Implementation | Intermediate | 20 |
| m5-08 | `setTimeout` Behavior | Understanding `delay` | Prediction | Beginner | 10 |
| m5-09 | `setInterval` | Repeating execution | Implementation | Beginner | 15 |
| m5-10 | Clearing Timers | `clearInterval` | Debugging | Intermediate | 10 |
| m5-11 | Garbage Collection | Identifying unreachable objects | Prediction | Intermediate | 15 |
| m5-12 | Memory Leak: Closures | Dangling closure references | Debugging | Advanced | 20 |
| **Module 6: Introduction to TypeScript** |
| m6-01 | Basic Annotations | Typing variables | Implementation | Beginner | 5 |
| m6-02 | Function Parameter Types | Typing function arguments | Implementation | Beginner | 10 |
| m6-03 | Function Return Types | Typing function output | Implementation | Beginner | 10 |
| m6-04 | `any` vs `unknown` | Understanding type safety | Debugging | Intermediate | 15 |
| m6-05 | Array Typing | `string[]` vs `Array<string>` | Implementation | Beginner | 10 |
| m6-06 | Implicit `any` | Compiler option `noImplicitAny` | Debugging | Intermediate | 10 |
| m6-07 | Type Inference: Primitives | Let TS infer simple types | Prediction | Beginner | 5 |
| m6-08 | Type Inference: Functions | Let TS infer return types | Prediction | Beginner | 10 |
| m6-09 | `tsc` Compilation | Compiling `.ts` to `.js` | Cross-Runtime | Beginner | 10 |
| m6-10 | Type Stripping | Analyzing compiled output | Prediction | Intermediate | 15 |
| m6-11 | `tsconfig.json` Basics | Setting up a config file | Implementation | Beginner | 15 |
| m6-12 | Basic Type Error | Fixing a simple mismatch | Debugging | Beginner | 5 |
| m6-13 | Property Does Not Exist | Object shape errors | Debugging | Beginner | 10 |
| m6-14 | Argument Type Mismatch | Function call errors | Debugging | Beginner | 10 |
| m6-15 | Nullability Errors | `strictNullChecks` | Debugging | Intermediate | 15 |
| **Module 7: Advanced TypeScript** |
| m7-01 | Basic Interface | Defining an object shape | Implementation | Beginner | 10 |
| m7-02 | Optional Properties | `?` modifier | Implementation | Beginner | 10 |
| m7-03 | Readonly Properties | `readonly` modifier | Implementation | Beginner | 10 |
| m7-04 | Function Types in Interfaces | Typing methods | Implementation | Intermediate | 15 |
| m7-05 | Extending Interfaces | Interface inheritance | Implementation | Intermediate | 15 |
| m7-06 | Basic Type Alias | `type` for primitives | Implementation | Beginner | 5 |
| m7-07 | Type Alias for Objects | `type` for object shapes | Implementation | Beginner | 10 |
| m7-08 | `type` vs `interface` | Declaration merging | Prediction | Advanced | 20 |
| m7-09 | Numeric Enums | Default numeric values | Prediction | Beginner | 10 |
| m7-10 | String Enums | Using string values | Implementation | Beginner | 10 |
| m7-11 | Const Enums | Analyzing compiled output | Prediction | Intermediate | 15 |
| m7-12 | Enum Use Cases | Replacing magic strings | Implementation | Intermediate | 15 |
| m7-13 | Basic Class | Fields and constructor | Implementation | Beginner | 15 |
| m7-14 | Class Methods | Adding methods to classes | Implementation | Beginner | 10 |
| m7-15 | Class Inheritance | `extends` and `super` | Implementation | Intermediate | 20 |
| **Module 8: Runtime Environments** |
| m8-01 | `globalThis` | Universal global object | Cross-Runtime | Beginner | 10 |
| m8-02 | Runtime-Specific Globals | `window` vs `process` | Cross-Runtime | Prediction | Intermediate | 15 |
| m8-03 | `fetch` API | Browser vs Node `fetch` | Cross-Runtime | Intermediate | 20 |
| m8-04 | File System Access | `fs` vs Web File API | Cross-Runtime | Advanced | 25 |
| m8-05 | CommonJS `require` | Node.js module loading | Implementation | Beginner | 10 |
| m8-06 | ES Modules `import` | Modern module syntax | Implementation | Beginner | 10 |
| m8-07 | CJS vs ESM Interop | `require` vs `import` | Debugging | Advanced | 20 |
| m8-08 | Node `fs` Module | Reading a file with `fs` | Implementation | Beginner | 15 |
| m8-09 | Browser `localStorage` | Storing data in browser | Implementation | Beginner | 15 |
| m8-10 | Bun `Bun.file` API | Bun's file I/O | Implementation | Intermediate | 15 |

## 2. Module-by-Module Exercise Details

This section breaks down the exercises for each of the 8 modules.

### Module 1: JavaScript Core (~15 exercises)
*   **Primitives and Type Checking (5 exercises)**
    *   `m1-01`: Predict the output of `typeof` on different primitive values.
    *   `m1-02`: Use the `typeof` operator to check for specific primitive types.
    *   `m1-03`: Debug code that incorrectly uses `==` instead of `===` for checking types.
    *   `m1-04`: Predict the result of attempting to "mutate" a string, demonstrating immutability.
    *   `m1-05`: Implement a function `isNumber(value)` that correctly identifies all number types.
*   **Variables (var/let/const) and Scope (5 exercises)**
    *   `m1-06`: Predict the output of code that shows the difference between `var` (function scope) and `let` (block scope).
    *   `m1-07`: Debug code that attempts to reassign a `const` variable.
    *   `m1-08`: Predict the output of code that uses a `var`-declared variable before its declaration to show hoisting.
    *   `m1-09`: Debug code that fails due to the Temporal Dead Zone for `let` and `const`.
    *   `m1-10`: Implement a function that demonstrates the difference between global and function-scoped variables.
*   **Memory (stack vs heap) (3 exercises)**
    *   `m1-11`: Predict the outcome of assignments and reassignments of primitive types to illustrate stack behavior.
    *   `m1-12`: Predict the outcome of assignments for objects to illustrate heap behavior and references.
    *   `m1-13`: Debug code where an object is unintentionally mutated through a second reference.
*   **Call Stack (2 exercises)**
    *   `m1-14`: Manually trace the call stack for a set of nested function calls.
    *   `m1-15`: Debug a recursive function that causes a "Maximum call stack size exceeded" error.

### Module 2: Control Flow & Operators (~15 exercises)
*   **Operators (arithmetic, comparison, logical) (5 exercises)**
    *   `m2-01`: Implement a simple calculator function using basic arithmetic operators.
    *   `m2-02`: Predict the result of a complex expression to test understanding of operator precedence.
    *   `m2-03`: Implement a function that uses various comparison operators to compare two values.
    *   `m2-04`: Predict the output of expressions that use `&&` and `||` short-circuiting.
    *   `m2-05`: Refactor an `if/else` statement into a more concise ternary operator expression.
*   **Conditionals (if/else, switch, ternary) (5 exercises)**
    *   `m2-06`: Implement a function that uses `if/else if/else` to return different strings based on an input number.
    *   `m2-07`: Implement a function that uses a `switch` statement to handle different command strings.
    *   `m2-08`: Debug a complex nested `if` statement that has logical errors.
    *   `m2-09`: Predict which values from a given list are "falsy" and will not execute a block in an `if` statement.
    *   `m2-10`: Refactor a `switch` statement into an `if/else` chain and discuss the trade-offs.
*   **Loops (for, while, do-while, manual iteration) (5 exercises)**
    *   `m2-11`: Implement a `for` loop that prints numbers from 1 to 10.
    *   `m2-12`: Implement a `while` loop that continues as long as a random number is below a certain threshold.
    *   `m2-13`: Implement a `do-while` loop to create a simple menu that always executes at least once.
    *   `m2-14`: Manually implement the `find` array method using a `for` loop.
    *   `m2-15`: Manually implement the `filter` array method using a `for` loop and a new array.

### Module 3: Functions & Scope (~15 exercises)
*   **Function Declarations vs Expressions (4 exercises)**
    *   `m3-01`: Create a simple function using the `function` keyword.
    *   `m3-02`: Create a simple function by assigning an anonymous function to a variable.
    *   `m3-03`: Predict the output of code that calls a function declaration before it's defined vs. a function expression.
    *   `m3-04`: Convert a function expression to an arrow function.
*   **Parameters and Arguments (4 exercises)**
    *   `m3-05`: Create a function with default parameters and test it.
    *   `m3-06`: Create a function that uses rest parameters to accept any number of arguments and sum them.
    *   `m3-07`: Predict the output when a primitive type is passed to a function and modified within it.
    *   `m3-08`: Predict the output when an object is passed to a function and mutated within it.
*   **Closures (4 exercises)**
    *   `m3-09`: Predict the output of a function that returns another function, which has access to the outer function's variables.
    *   `m3-10`: Implement a "private" variable using a closure.
    *   `m3-11`: Create a counter function that uses a closure to maintain its state.
    *   `m3-12`: Fix a common bug where a `for` loop with `var` and `setTimeout` produces unexpected results due to closure behavior.
*   **IIFEs and Scope (3 exercises)**
    *   `m3-13`: Use an IIFE to create a scope and avoid polluting the global namespace.
    *   `m3-14`: Pass arguments into an IIFE.
    *   `m3-15`: Implement a simple module pattern using an IIFE, returning a public API object.

### Module 4: Objects & Arrays (~15 exercises)
*   **Object Manipulation (5 exercises)**
    *   `m4-01`: Create an object literal and access its properties using dot and bracket notation.
    *   `m4-02`: Add, update, and delete properties from an existing object.
    *   `m4-03`: Predict the output when using variables to access object properties with bracket notation.
    *   `m4-04`: Use a `for...in` loop to iterate over the keys of an object and print their values.
    *   `m4-05`: Debug code that incorrectly compares two distinct objects with the same properties.
*   **Array Methods (manual implementation) (5 exercises)**
    *   `m4-06`: Manually implement a function that behaves like `Array.prototype.push`.
    *   `m4-07`: Manually implement a function that behaves like `Array.prototype.pop`.
    *   `m4-08`: Manually implement a function that behaves like `Array.prototype.map`.
    *   `m4-09`: Manually implement a function that behaves like `Array.prototype.reduce`.
    *   `m4-10`: Use a `for...of` loop to iterate over the values of an array and sum them.
*   **Reference vs Value (3 exercises)**
    *   `m4-11`: Predict the result of modifying a copied object, demonstrating shallow copy.
    *   `m4-12`: Implement a simple recursive function to deep copy an object.
    *   `m4-13`: Debug code that incorrectly uses a mutating array method (`splice`) when a non-mutating one (`slice`) was needed.
*   **Destructuring (2 exercises)**
    *   `m4-14`: Use array destructuring to unpack values from an array into distinct variables.
    *   `m4-15`: Use object destructuring, including renaming and default values, to unpack properties from an object.

### Module 5: Runtime Deep Dive (~12 exercises)
*   **Event Loop Prediction (4 exercises)**
    *   `m5-01`: Predict the execution order of a simple script with `console.log` and a `setTimeout(..., 0)`.
    *   `m5-02`: Predict the execution order of synchronous code and multiple `setTimeout` calls (macrotasks).
    *   `m5-03`: Predict the execution order of `setTimeout` (macrotask) vs. `Promise.resolve().then()` (microtask).
    *   `m5-04`: Predict the output of a complex script with nested microtasks and macrotasks.
*   **Promises and async/await (3 exercises)**
    *   `m5-05`: Create a new `Promise` that resolves or rejects based on a random number.
    *   `m5-06`: Refactor a `.then()` chain into a cleaner `async/await` function.
    *   `m5-07`: Use `Promise.all` to wait for multiple promises to resolve before continuing.
*   **setTimeout/setInterval (3 exercises)**
    *   `m5-08`: Predict the behavior of `setTimeout` with a non-zero delay.
    *   `m5-09`: Implement a `setInterval` that logs a message to the console every second.
    *   `m5-10`: Debug a script where a `setInterval` is not properly cleared with `clearInterval`.
*   **Memory Management (2 exercises)**
    *   `m5-11`: Identify which objects in a script are eligible for garbage collection at different points in time.
    *   `m5-12`: Debug a memory leak caused by a closure holding a reference to a large object that is no longer needed.

### Module 6: Introduction to TypeScript (~15 exercises)
*   **Basic Type Annotations (5 exercises)**
    *   `m6-01`: Add basic type annotations (`string`, `number`, `boolean`) to variables.
    *   `m6-02`: Add type annotations to the parameters of a function.
    *   `m6-03`: Add a return type annotation to a function.
    *   `m6-04`: Debug code by replacing `any` with `unknown` and performing type checking.
    *   `m6-05`: Annotate an array of strings using both `string[]` and `Array<string>` syntax.
*   **Type Inference (3 exercises)**
    *   `m6-06`: Enable `noImplicitAny` and fix the resulting errors.
    *   `m6-07`: Remove unnecessary type annotations where TypeScript can infer the type correctly.
    *   `m6-08`: Predict the inferred return type of a function.
*   **Compilation Analysis (3 exercises)**
    *   `m6-09`: Compile a simple `.ts` file to `.js` using `tsc`.
    *   `m6-10`: Analyze the compiled JavaScript output to see how type annotations are stripped.
    *   `m6-11`: Create a `tsconfig.json` file and configure the `target` and `outDir` options.
*   **Type Errors and Fixes (4 exercises)**
    *   `m6-12`: Fix a basic type error where a number is assigned to a variable typed as a string.
    *   `m6-13`: Fix an error where code tries to access a property that doesn't exist on a typed object.
    *   `m6-14`: Fix an error where a function is called with arguments of the wrong type.
    *   `m6-15`: Enable `strictNullChecks` and fix errors related to potentially `null` or `undefined` values.

### Module 7: Advanced TypeScript (~15 exercises)
*   **Interfaces (5 exercises)**
    *   `m7-01`: Define an `interface` for a `User` object and create an object that conforms to it.
    *   `m7-02`: Add optional properties to an interface.
    *   `m7-03`: Add `readonly` properties to an interface and see the effect.
    *   `m7-04`: Define a function type within an interface for a method.
    *   `m7-05`: Create two interfaces and use `extends` to combine them.
*   **Type Aliases (3 exercises)**
    *   `m7-06`: Create a `type` alias for a union type of string literals.
    *   `m7-07`: Define an object shape using a `type` alias.
    *   `m7-08`: Predict the behavior of declaration merging with an `interface` vs. a `type` alias.
*   **Enums (4 exercises)**
    *   `m7-09`: Create a numeric `enum` and inspect its compiled JS output.
    *   `m7-10`: Create a string `enum` for better readability.
    *   `m7-11`: Use a `const enum` and analyze how it's inlined in the compiled JS.
    *   `m7-12`: Refactor code that uses "magic strings" to use an `enum` instead.
*   **Classes (3 exercises)**
    *   `m7-13`: Create a simple `class` with properties and a `constructor`.
    *   `m7-14`: Add methods to a class.
    *   `m7-15`: Create a `Car` class that `extends` a `Vehicle` class, using `super()`.

### Module 8: Runtime Environments (~10 exercises)
*   **Cross-Runtime Comparison (4 exercises)**
    *   `m8-01`: Write code that uses `globalThis` to log a message in both Node.js and a browser.
    *   `m8-02`: Write code that inspects `typeof window` and `typeof process` to determine the current runtime.
    *   `m8-03`: Use the `fetch` API to get data from a URL and observe its behavior in different runtimes.
    *   `m8-04`: Compare and contrast reading a file using Node's `fs` module vs. the browser's File API (conceptual).
*   **Module Systems (3 exercises)**
    *   `m8-05`: Create two files and use CommonJS (`require`/`module.exports`) to share code.
    *   `m8-06`: Create two files and use ES Modules (`import`/`export`) to share code.
    *   `m8-07`: Debug a file that attempts to use `import` in a CJS context or `require` in an ESM context.
*   **Environment-Specific APIs (3 exercises)**
    *   `m8-08`: Write a Node.js script that reads the content of a text file using `fs.readFileSync`.
    *   `m8-09`: Write a browser script that saves and retrieves a value from `localStorage`.
    *   `m8-10`: Write a Bun script that uses `Bun.file()` to read a text file efficiently.

## 3. Detailed Exercise Specifications

This section contains the full specification for each individual exercise.

---
### Exercise: m1-01 - Primitive Types
- **Setup Instructions**: Open the exercise file `m1-01-primitives.ts`. No other setup is needed.
- **Core Task**: The file contains several variables initialized with different primitive values (string, number, boolean, null, undefined, symbol, bigint). The student must predict the output of `console.log(typeof variable)` for each one.
- **Validation Steps**: Run the file using `bun run <filename>` and compare the predicted output with the actual console output.
- **Common Pitfalls**: Confusing `null` (which returns "object") and `undefined` (which returns "undefined"). Forgetting that `typeof` is an operator, not a function.
- **Extension Challenge**: Write a function that takes one argument and returns a string describing its type, correctly identifying `null` as "null" and an array as "array".
---
### Exercise: m1-02 - Typeof Operator
- **Setup Instructions**: Open the exercise file `m1-02-typeof.ts`.
- **Core Task**: Implement a function `checkType(value)` that uses the `typeof` operator to return a string indicating the type of the provided value.
- **Validation Steps**: The file includes several calls to the function with different values. The student should run the file and ensure the output matches the expected results.
- **Common Pitfalls**: Not handling the `typeof null === 'object'` edge case. Returning the `typeof` result directly without any custom logic.
- **Extension Challenge**: Modify the function to also identify and return "array" for arrays and "date" for Date objects, which `typeof` reports as "object".
---
### Exercise: m1-03 - Strict Equality
- **Setup Instructions**: Open the exercise file `m1-03-strict-equality.ts`.
- **Core Task**: The file contains several comparisons using loose equality (`==`). The student must debug the code by changing all instances of `==` to strict equality (`===`) and observe how the output changes.
- **Validation Steps**: After changing to `===`, the console output should correctly reflect that values of different types (e.g., `7` and `"7"`) are not equal.
- **Common Pitfalls**: Assuming `==` is sufficient for comparison. Not understanding that `===` checks both value and type without performing type coercion.
- **Extension Challenge**: Write a comment explaining why `[] == ![]` evaluates to `true` in JavaScript, detailing the type coercion steps involved.
---
### Exercise: m1-04 - Primitive Immutability
- **Setup Instructions**: Open the exercise file `m1-04-immutability.ts`.
- **Core Task**: The file contains a string variable. The student is asked to "change" a character in the string using bracket notation (e.g., `myString[0] = 'X'`). They must then predict the string's value in the subsequent `console.log`.
- **Validation Steps**: Running the file will show that the original string remains unchanged, demonstrating that primitives are immutable.
- **Common Pitfalls**: Believing that string methods like `toUpperCase()` modify the string in-place. Confusing reassignment (`myString = ...`) with mutation.
- **Extension Challenge**: Create a function that takes a string, a character, and an index, and returns a *new* string with the character at the specified index replaced.
---
### Exercise: m1-05 - Type Checking Function
- **Setup Instructions**: Open the exercise file `m1-05-type-checking.ts`.
- **Core Task**: Implement three functions: `isString(val)`, `isBoolean(val)`, and `isNumber(val)`. These functions should take a value and return `true` if the value is of the specified type, and `false` otherwise.
- **Validation Steps**: A series of `console.log` statements will test the functions with various inputs. All logs should output `true`.
- **Common Pitfalls**: Forgetting to handle edge cases like `NaN` (which has a `typeof` "number").
- **Extension Challenge**: Implement an `isObject(val)` function that returns `true` for objects, arrays, and dates, but `false` for `null`.
---
### Exercise: m1-06 - `var` vs `let` Scoping
- **Setup Instructions**: Open the exercise file `m1-06-scoping.ts`.
- **Core Task**: The file contains two blocks of code, one using `var` inside an `if` block and one using `let`. The student must predict whether the variables will be accessible outside the block.
- **Validation Steps**: Running the file will show that the `var`-declared variable is accessible outside its block, while the `let`-declared variable throws a `ReferenceError`.
- **Common Pitfalls**: Not understanding that `var` is function-scoped, not block-scoped. Thinking `let` behaves exactly like `var`.
- **Extension Challenge**: Write a code snippet that demonstrates the difference between global scope, function scope, and block scope using `var`, `let`, and `const`.
---
### Exercise: m1-07 - `const` Declarations
- **Setup Instructions**: Open the exercise file `m1-07-const.ts`.
- **Core Task**: The file contains a `const`-declared primitive and a `const`-declared object. The student must debug the code, which attempts to reassign the primitive and mutate the object.
- **Validation Steps**: The student should comment out the line that attempts to reassign the primitive (which causes a `TypeError`). Running the file will then show that the object's property was successfully mutated.
- **Common Pitfalls**: Believing `const` makes an object's properties immutable. Confusing reassignment with mutation.
- **Extension Challenge**: Explain in comments why `const` allows object properties to be changed but prevents the variable itself from being reassigned.
---
### Exercise: m1-08 - Hoisting with `var`
- **Setup Instructions**: Open the exercise file `m1-08-hoisting.ts`.
- **Core Task**: The file logs a `var`-declared variable before its declaration. The student must predict the output.
- **Validation Steps**: Running the file will log `undefined`, demonstrating that the declaration was hoisted but the initialization was not.
- **Common Pitfalls**: Expecting a `ReferenceError`. Thinking the value is also hoisted.
- **Extension Challenge**: Add a function declaration and a function expression to the file and predict the hoisting behavior for each.
---
### Exercise: m1-09 - Temporal Dead Zone
- **Setup Instructions**: Open the exercise file `m1-09-tdz.ts`.
- **Core Task**: The file attempts to access a `let`-declared variable before its declaration. The student must identify that this will cause a `ReferenceError` due to the Temporal Dead Zone (TDZ).
- **Validation Steps**: Running the file will throw a `ReferenceError`. The student should fix it by moving the `console.log` to after the declaration.
- **Common Pitfalls**: Expecting `undefined` as with `var`. Not understanding that `let` and `const` are hoisted but are not accessible until their declaration is reached.
- **Extension Challenge**: Write comments to label the start and end of the TDZ for a specific variable in the code.
---
### Exercise: m1-10 - Global vs Function Scope
- **Setup Instructions**: Open the exercise file `m1-10-scope.ts`.
- **Core Task**: Implement a function that declares a local variable with the same name as a global variable. The function should modify the local variable and log both, demonstrating that the global variable is unaffected.
- **Validation Steps**: The console output should show the modified local variable inside the function and the unchanged global variable outside the function.
- **Common Pitfalls**: Accidentally omitting the `let` or `var` keyword inside the function, which would lead to modifying the global variable instead.
- **Extension Challenge**: Create a nested function and demonstrate the scope chain by accessing variables from the outer function and the global scope.
---
### Exercise: m1-11 - Stack Memory
- **Setup Instructions**: Open the exercise file `m1-11-stack.ts`.
- **Core Task**: The file shows a primitive variable being assigned to another (`let b = a`). The first variable is then changed. The student must predict the value of the second variable.
- **Validation Steps**: The output will show that the second variable's value is unchanged, demonstrating that the value was copied on the stack.
- **Common Pitfalls**: Expecting the second variable to change, as if it were a reference.
- **Extension Challenge**: Draw a diagram in comments illustrating how the variables and their values exist on the call stack at each step of the script.
---
### Exercise: m1-12 - Heap Memory
- **Setup Instructions**: Open the exercise file `m1-12-heap.ts`.
- **Core Task**: The file shows an object variable being assigned to another (`let objB = objA`). A property of the object is then changed via the first variable. The student must predict the value of the property when accessed via the second variable.
- **Validation Steps**: The output will show that the change is visible through both variables, demonstrating they both reference the same object on the heap.
- **Common Pitfalls**: Expecting the objects to be independent copies. Not understanding that the variable holds a reference (memory address), not the object itself.
- **Extension Challenge**: Create a third variable and assign it a new object with identical properties. Then, use `===` to compare all three variables and explain the results.
---
### Exercise: m1-13 - Reference vs Value
- **Setup Instructions**: Open the exercise file `m1-13-ref-vs-value.ts`.
- **Core Task**: The file contains a function that accepts an argument. The student must debug two scenarios: one where a primitive passed to the function is modified, and one where an object's property is mutated.
- **Validation Steps**: The student should observe that changes to the primitive inside the function do not affect the original variable, while mutations to the object do.
- **Common Pitfalls**: Confusing parameter passing with direct assignment. Thinking all function arguments are "copied".
- **Extension Challenge**: Write a function `swap(a, b)` that attempts to swap two primitive variables. Explain in comments why it doesn't work as expected outside the function.
---
### Exercise: m1-14 - Call Stack Simulation
- **Setup Instructions**: Open the exercise file `m1-14-call-stack.ts`.
- **Core Task**: The file has three nested functions (`a`, `b`, `c`). The student must predict the exact order of `console.log` statements.
- **Validation Steps**: The output should match the LIFO (Last-In, First-Out) behavior of the call stack: "Entering a", "Entering b", "Entering c", "Leaving c", "Leaving b", "Leaving a".
- **Common Pitfalls**: Predicting the wrong order of execution, such as all "Entering" logs first.
- **Extension Challenge**: Use the browser's debugger (Sources panel) to place breakpoints and step through the function calls, observing the call stack visually.
---
### Exercise: m1-15 - Call Stack Error
- **Setup Instructions**: Open the exercise file `m1-15-stack-error.ts`.
- **Core Task**: The file contains a recursive function that lacks a base case, causing infinite recursion. The student must run the file and identify the "Maximum call stack size exceeded" error.
- **Validation Steps**: The student must add a proper base case (e.g., an `if` statement) to the recursive function so that it terminates correctly without throwing an error.
- **Common Pitfalls**: Not recognizing the signs of infinite recursion. Implementing a base case that is never reached.
- **Extension Challenge**: Modify the function to calculate a factorial, a classic example of a correct recursive implementation.
---
### Exercise: m2-01 - Arithmetic Operators
- **Setup Instructions**: Open the exercise file `m2-01-arithmetic.ts`.
- **Core Task**: Implement a function `calculate(a, b, operator)` that takes two numbers and a string (`'+'`, `'-'`, `'*'`, `'/'`, `'%'`). The function should perform the corresponding arithmetic operation and return the result.
- **Validation Steps**: The file includes test cases for all operators. Running the file should produce the correct mathematical results.
- **Common Pitfalls**: Integer division vs. floating-point division. Forgetting to handle the division by zero case (it can return `Infinity`).
- **Extension Challenge**: Add support for the exponentiation operator (`**`) and ensure the function handles invalid operator strings gracefully (e.g., by returning `null` or throwing an error).
---
### Exercise: m2-02 - Operator Precedence
- **Setup Instructions**: Open the exercise file `m2-02-precedence.ts`.
- **Core Task**: The file contains a complex mathematical expression without parentheses (e.g., `5 + 3 * 2 - 8 / 4`). The student must predict the final result by manually applying operator precedence rules (PEMDAS/BODMAS).
- **Validation Steps**: The student should add parentheses to the expression to make the order of operations explicit, then run the file to verify their prediction.
- **Common Pitfalls**: Applying operators from left-to-right instead of by precedence. Forgetting that multiplication/division (and addition/subtraction) have the same precedence and are evaluated left-to-right.
- **Extension Challenge**: Write a comment explaining the difference between operator precedence and associativity, providing an example for each.
---
### Exercise: m2-03 - Comparison Operators
- **Setup Instructions**: Open the exercise file `m2-03-comparison.ts`.
- **Core Task**: Implement a function `compare(a, b)` that returns one of three strings: "`a` is greater than `b`", "`a` is less than `b`", or "`a` is equal to `b`".
- **Validation Steps**: Test cases will call the function with various pairs of numbers. The output should correctly describe their relationship.
- **Common Pitfalls**: Using assignment (`=`) instead of comparison (`===`). Forgetting to handle the equality case.
- **Extension Challenge**: Modify the function to also handle greater/less than or equal to (`>=`, `<=`) and return appropriate strings.
---
### Exercise: m2-04 - Logical Operators
- **Setup Instructions**: Open the exercise file `m2-04-logical.ts`.
- **Core Task**: The file contains several `console.log` statements inside `if` conditions that are combined with `&&` and `||`. The student must predict which messages will be logged based on short-circuiting behavior.
- **Validation Steps**: Running the file will reveal the actual execution path. The student should compare this to their prediction.
- **Common Pitfalls**: Not realizing that the right-hand side of a logical operator may not be executed. Confusing the behavior of `&&` (stops at first falsy) with `||` (stops at first truthy).
- **Extension Challenge**: Implement a function that uses short-circuiting to provide a default value for a potentially null or undefined variable.
---
### Exercise: m2-05 - Ternary Operator
- **Setup Instructions**: Open the exercise file `m2-05-ternary.ts`.
- **Core Task**: The file contains a standard `if/else` statement that assigns a value to a variable. The student must refactor this into a single line using the conditional (ternary) operator.
- **Validation Steps**: The refactored code should produce the exact same output as the original `if/else` statement.
- **Common Pitfalls**: Making the ternary expression overly complex or nested, which harms readability. Forgetting the colon (`:`) or question mark (`?`).
- **Extension Challenge**: Chain two ternary operators to handle three possible cases (e.g., positive, negative, or zero). Discuss why this is often discouraged.
---
### Exercise: m2-06 - `if/else` Logic
- **Setup Instructions**: Open the exercise file `m2-06-if-else.ts`.
- **Core Task**: Implement a function `getTicketPrice(age)` that returns a ticket price based on age ranges using an `if/else if/else` structure (e.g., child, adult, senior).
- **Validation Steps**: Test cases will call the function with ages at the boundaries of the ranges to ensure the logic is correct.
- **Common Pitfalls**: Structuring the `if` conditions in a way that a case is missed or an incorrect price is returned (e.g., checking for `age > 18` before `age > 65`).
- **Extension Challenge**: Add logic to handle invalid inputs, such as a negative age, by returning an error message.
---
### Exercise: m2-07 - `switch` Statement
- **Setup Instructions**: Open the exercise file `m2-07-switch.ts`.
- **Core Task**: Implement a function `getDayOfWeek(dayNumber)` that takes a number (1-7) and returns the corresponding day name using a `switch` statement.
- **Validation Steps**: The function should be tested with numbers 1 through 7, as well as an invalid number to test the `default` case.
- **Common Pitfalls**: Forgetting the `break` statement after each `case`, leading to unintended "fall-through". Not including a `default` case to handle unexpected values.
- **Extension Challenge**: Modify the `switch` statement to group cases, where multiple day numbers (e.g., 1-5) fall through to return "Weekday" and others return "Weekend".
---
### Exercise: m2-08 - Nested Conditionals
- **Setup Instructions**: Open the exercise file `m2-08-nested.ts`.
- **Core Task**: The file contains a function with poorly structured nested `if` statements for a user permission system. The student must debug the logic to ensure the correct permissions are returned for different user roles and statuses.
- **Validation Steps**: Test cases will check various combinations of user roles (`admin`, `editor`, `guest`) and statuses (`active`, `inactive`) to verify the logic.
- **Common Pitfalls**: Overly deep nesting, making the code hard to follow. Logical flaws where conditions are mutually exclusive or overlap incorrectly.
- **Extension Challenge**: Refactor the nested `if` statements into a flatter structure, possibly using early returns or logical operators to simplify the code.
---
### Exercise: m2-09 - Falsy Values
- **Setup Instructions**: Open the exercise file `m2-09-falsy.ts`.
- **Core Task**: The file provides an array of various JavaScript values (`false`, `0`, `""`, `null`, `undefined`, `NaN`, and some truthy values). The student must predict which of these will be considered "falsy" and not execute an `if` block.
- **Validation Steps**: The student will write a loop that iterates through the array, and for each value, uses an `if (value)` block to log whether it's truthy or falsy. The output should be compared with their prediction.
- **Common Pitfalls**: Forgetting that empty objects (`{}`) and empty arrays (`[]`) are truthy. Not knowing that `NaN` is falsy.
- **Extension Challenge**: Write a function `countTruthy(arr)` that takes an array and returns the count of truthy values within it.
---
### Exercise: m2-10 - Conditional Logic Refactor
- **Setup Instructions**: Open the exercise file `m2-10-refactor.ts`.
- **Core Task**: The file contains a function implemented with a long `if/else if` chain. The student must refactor it into a `switch` statement. Then, they must refactor it again into an object lookup (map).
- **Validation Steps**: All three implementations (original, `switch`, and object map) should produce the identical output for a given set of inputs.
- **Common Pitfalls**: Making a syntax error in the `switch` or object literal. Not handling the default/fallback case in the new implementations.
- **Extension Challenge**: Write comments explaining the pros and cons of each approach (`if/else`, `switch`, object map) in terms of readability, performance, and scalability.
---
### Exercise: m2-11 - `for` Loop Basics
- **Setup Instructions**: Open the exercise file `m2-11-for-loop.ts`.
- **Core Task**: Implement a function that uses a `for` loop to calculate the sum of all numbers from 1 to a given number `n`.
- **Validation Steps**: The function will be tested with different values of `n`, and the output should match the known sum (e.g., for `n=10`, sum is 55).
- **Common Pitfalls**: Off-by-one errors in the loop condition (e.g., `i < n` vs. `i <= n`). Incorrectly initializing the accumulator variable.
- **Extension Challenge**: Modify the loop to sum only the even numbers between 1 and `n`.
---
### Exercise: m2-12 - `while` Loop
- **Setup Instructions**: Open the exercise file `m2-12-while-loop.ts`.
- **Core Task**: Implement a function that simulates flipping a coin (`Math.random()`) and uses a `while` loop to count how many flips it takes to get "heads" three times in a row.
- **Validation Steps**: Since the result is random, the student should run the file multiple times to see that it eventually terminates and logs a reasonable number of flips.
- **Common Pitfalls**: Creating an infinite loop by not updating the variable that the `while` condition depends on.
- **Extension Challenge**: Track the maximum number of consecutive "tails" seen during the simulation.
---
### Exercise: m2-13 - `do-while` Loop
- **Setup Instructions**: Open the exercise file `m2-13-do-while.ts`.
- **Core Task**: Implement a simple number guessing game where the user is prompted for a number. The code should use a `do-while` loop to ensure the user is prompted at least once, and the loop should continue until the correct number is guessed.
- **Validation Steps**: The game should start immediately, and should only exit when the correct, hardcoded number is entered.
- **Common Pitfalls**: Placing the loop condition check in the wrong place. Not providing feedback to the user (e.g., "guess higher" or "guess lower").
- **Extension Challenge**: This exercise requires user input, which is tricky in a simple script. The student can simulate it with a pre-made array of "guesses" and iterate through them.
---
### Exercise: m2-14 - Manual Array `find`
- **Setup Instructions**: Open the exercise file `m2-14-manual-find.ts`.
- **Core Task**: Implement a function `findInArray(arr, predicate)` that takes an array and a function. It should use a `for` loop to iterate through the array and return the first element for which the `predicate` function returns `true`.
- **Validation Steps**: Test cases will provide an array and a predicate (e.g., `(x) => x > 10`). The function should return the correct first matching element.
- **Common Pitfalls**: Continuing to loop after the element has been found. Forgetting to handle the case where no element matches the predicate (should return `undefined`).
- **Extension Challenge**: Implement `findLastInArray` which finds the *last* matching element instead of the first.
---
### Exercise: m2-15 - Manual Array `filter`
- **Setup Instructions**: Open the exercise file `m2-15-manual-filter.ts`.
- **Core Task**: Implement a function `filterArray(arr, predicate)` that takes an array and a function. It should use a `for` loop to iterate through the array, and return a *new* array containing only the elements for which the `predicate` function returns `true`.
- **Validation Steps**: Test cases will provide an array and a predicate. The function should return a new array with only the matching elements.
- **Common Pitfalls**: Modifying the original array instead of creating and returning a new one. Incorrectly adding elements to the new array.
- **Extension Challenge**: Implement the function without using `.push()`. Instead, pre-allocate an array of the correct size (after a first pass) or manage the index of the new array manually.
---
### Exercise: m3-01 - Function Declaration
- **Setup Instructions**: Open the exercise file `m3-01-declaration.ts`.
- **Core Task**: Write a simple function named `greet` using the `function` keyword. It should take one argument, `name`, and return the string "Hello, [name]!".
- **Validation Steps**: The file includes a `console.log` that calls the function. The output should be "Hello, World!".
- **Common Pitfalls**: Forgetting the `function` keyword or the parentheses for the arguments.
- **Extension Challenge**: Explain what hoisting is and how it applies to function declarations.
---
### Exercise: m3-02 - Function Expression
- **Setup Instructions**: Open the exercise file `m3-02-expression.ts`.
- **Core Task**: Create a constant `sayGoodbye` and assign to it an anonymous function that takes one argument, `name`, and returns "Goodbye, [name]!".
- **Validation Steps**: A `console.log` will call the function via the `sayGoodbye` constant, and the output should be "Goodbye, World!".
- **Common Pitfalls**: Trying to call the function before the constant is initialized. Forgetting the semicolon after the function expression assignment.
- **Extension Challenge**: Convert the function expression to use arrow function syntax.
---
### Exercise: m3-03 - Declaration vs Expression
- **Setup Instructions**: Open the exercise file `m3-03-hoisting.ts`.
- **Core Task**: The file attempts to call two functions before they are defined: one is a function declaration, the other is a function expression. The student must predict which call will succeed and which will fail.
- **Validation Steps**: Running the file will show that the declared function works due to hoisting, while the expression-based function throws a `TypeError` or `ReferenceError`.
- **Common Pitfalls**: Believing both are hoisted in the same way. Not understanding that for function expressions, only the variable declaration (`var`) is hoisted, not the function assignment itself.
- **Extension Challenge**: Rearrange the code so both function calls work correctly and explain why the new order is necessary.
---
### Exercise: m3-04 - Arrow Functions
- **Setup Instructions**: Open the exercise file `m3-04-arrow.ts`.
- **Core Task**: The file contains a simple function expression. The student must refactor it into an arrow function.
- **Validation Steps**: The output of the refactored arrow function should be identical to the original function's output.
- **Common Pitfalls**: Syntax errors, such as forgetting the `=>` arrow. Forgetting to use parentheses for multiple parameters.
- **Extension Challenge**: Write an arrow function that takes no arguments and one that has an implicit return (no curly braces).
---
### Exercise: m3-05 - Default Parameters
- **Setup Instructions**: Open the exercise file `m3-05-defaults.ts`.
- **Core Task**: Create a function `createGreeting(name, greeting)` where `greeting` has a default value of "Hello". The function should return "`greeting`, `name`!".
- **Validation Steps**: The file will call the function once with both arguments and once with only the `name` argument to test the default parameter.
- **Common Pitfalls**: Putting parameters with defaults before parameters without defaults.
- **Extension Challenge**: Create a function where a parameter's default value is the result of calling another function.
---
### Exercise: m3-06 - Rest Parameters
- **Setup Instructions**: Open the exercise file `m3-06-rest.ts`.
- **Core Task**: Implement a function `sum(...numbers)` that uses rest parameters to accept any number of numeric arguments and returns their sum.
- **Validation Steps**: The function will be called with different numbers of arguments. The output should be the correct sum in each case.
- **Common Pitfalls**: Trying to use more than one rest parameter in a function signature. Not placing the rest parameter as the last parameter.
- **Extension Challenge**: Create a function `average(firstValue, ...remainingValues)` that calculates the average of all provided numbers.
---
### Exercise: m3-07 - Pass by Value
- **Setup Instructions**: Open the exercise file `m3-07-pass-by-value.ts`.
- **Core Task**: The file contains a function that takes a number, reassigns it to a new value inside the function, and a variable that is passed to it. The student must predict the value of the original variable after the function call.
- **Validation Steps**: The `console.log` after the function call will show that the original variable's value is unchanged, demonstrating pass-by-value for primitives.
- **Common Pitfalls**: Expecting the original variable to be changed by the function.
- **Extension Challenge**: Explain in comments what "pass-by-value" means and how it relates to the call stack.
---
### Exercise: m3-08 - Pass by Reference
- **Setup Instructions**: Open the exercise file `m3-08-pass-by-reference.ts`.
- **Core Task**: The file contains a function that takes an object, mutates one of its properties, and an object variable that is passed to it. The student must predict the value of the object's property after the function call.
- **Validation Steps**: The `console.log` after the function call will show that the original object has been mutated, demonstrating pass-by-reference for objects.
- **Common Pitfalls**: Expecting the original object to be immune to changes within the function.
- **Extension Challenge**: Modify the function to reassign the parameter to a completely new object (`param = { ... }`). Predict and explain why this does *not* affect the original variable outside the function.
---
### Exercise: m3-09 - Basic Closure
- **Setup Instructions**: Open the exercise file `m3-09-closure.ts`.
- **Core Task**: The file contains a function `createGreeter` that takes a greeting and returns a new function. This inner function takes a name and uses the outer function's `greeting`. The student must predict the output of calls to the generated functions.
- **Validation Steps**: The output should show that each generated greeter function "remembers" the greeting it was created with.
- **Common Pitfalls**: Not understanding that the inner function maintains a reference to its parent's scope.
- **Extension Challenge**: Create a function `setupPower(power)` that returns a function to calculate `number` to the given `power`.
---
### Exercise: m3-10 - Closure for Privacy
- **Setup Instructions**: Open the exercise file `m3-10-privacy.ts`.
- **Core Task**: Implement a "wallet" object using a closure. It should have a private `balance` variable and public methods `deposit(amount)` and `checkBalance()`. It should not be possible to access or modify the balance directly from outside.
- **Validation Steps**: The test code will create a wallet, make a deposit, and check the balance. It will also attempt to access `wallet.balance`, which should be `undefined`.
- **Common Pitfalls**: Accidentally exposing the private variable.
- **Extension Challenge**: Add a `withdraw(amount)` method that prevents the balance from going below zero.
---
### Exercise: m3-11 - Closure Counter
- **Setup Instructions**: Open the exercise file `m3-11-counter.ts`.
- **Core Task**: Implement a function `makeCounter()` that returns a counter function. Each time the returned function is called, it should return the next number in the sequence, starting from 1. Each counter should have its own independent count.
- **Validation Steps**: The test code will create two separate counters and call them multiple times to show their counts are independent.
- **Common Pitfalls**: Creating the count variable in the global scope, causing all counters to share the same state.
- **Extension Challenge**: Modify `makeCounter()` to take a starting number as an argument.
---
### Exercise: m3-12 - Closure in Loops
- **Setup Instructions**: Open the exercise file `m3-12-loop-closure.ts`.
- **Core Task**: The file contains a `for` loop that uses `var` to create several `setTimeout` callbacks. The student must predict the incorrect output (all logs showing the final value of the loop counter) and then fix it.
- **Validation Steps**: The fix can be achieved by either changing `var` to `let` or by using an IIFE to create a new scope for each iteration. The corrected output should log the numbers 0, 1, 2, 3, 4.
- **Common Pitfalls**: Not understanding why `var` causes this behavior (all callbacks close over the same variable).
- **Extension Challenge**: Implement the fix using an IIFE instead of changing `var` to `let`, and explain how it works.
---
### Exercise: m3-13 - Basic IIFE
- **Setup Instructions**: Open the exercise file `m3-13-iife.ts`.
- **Core Task**: The file has a global variable. The student must create an IIFE that contains a local variable with the same name, demonstrating that the IIFE creates a new scope and does not affect the global variable.
- **Validation Steps**: `console.log` statements inside and outside the IIFE will show the different values of the variables with the same name.
- **Common Pitfalls**: Syntax errors in the IIFE structure, such as forgetting the enclosing or calling parentheses.
- **Extension Challenge**: Explain the two most common ways of writing an IIFE (`(function(){})()` vs `(function(){}())`).
---
### Exercise: m3-14 - IIFE with Parameters
- **Setup Instructions**: Open the exercise file `m3-14-iife-params.ts`.
- **Core Task**: Create an IIFE that takes a global variable (e.g., `window` or a custom object) as a parameter and assigns a new property to it from within the IIFE.
- **Validation Steps**: A `console.log` after the IIFE should show that the global object was successfully modified by the IIFE.
- **Common Pitfalls**: Confusing the parameter name inside the IIFE with the argument passed to it.
- **Extension Challenge**: Pass multiple arguments to the IIFE, such as `jQuery` as `$` and `window` as `global`.
---
### Exercise: m3-15 - IIFE for Module Pattern
- **Setup Instructions**: Open the exercise file `m3-15-module-pattern.ts`.
- **Core Task**: Implement a simple "module" using an IIFE that returns an object. The module should have a private variable and two public methods: one that modifies the private variable, and one that returns its value.
- **Validation Steps**: The test code will call the public methods on the returned object to show that the internal state can be manipulated correctly.
- **Common Pitfalls**: Forgetting to `return` the public API object from the IIFE.
- **Extension Challenge**: Create two modules using this pattern and have one of them take the other as a dependency (passed in as a parameter to the IIFE).
---
### Exercise: m4-01 - Object Literals
- **Setup Instructions**: Open the exercise file `m4-01-objects.ts`.
- **Core Task**: Create an object literal representing a `book` with properties like `title`, `author`, and `yearPublished`. Then, use both dot and bracket notation to access and log these properties.
- **Validation Steps**: The console output should correctly display the values of the book's properties.
- **Common Pitfalls**: Using invalid characters in property names with dot notation. Syntax errors in the object literal, like using semicolons instead of commas.
- **Extension Challenge**: Add a method to the object called `getSummary()` that returns a string summarizing the book's details.
---
### Exercise: m4-02 - Modifying Properties
- **Setup Instructions**: Open the exercise file `m4-02-modify-props.ts`.
- **Core Task**: The file contains a `user` object. The student must add a new property (`isLoggedIn`), update an existing property (`lastLogin`), and delete a property (`temporaryToken`).
- **Validation Steps**: `console.log` statements after each operation will verify that the object has been modified correctly.
- **Common Pitfalls**: Misspelling property names when trying to update them, which can lead to accidentally adding a new property instead.
- **Extension Challenge**: Use `Object.freeze()` on the object and observe what happens when you try to modify it again. Explain the result.
---
### Exercise: m4-03 - Bracket vs Dot Notation
- **Setup Instructions**: Open the exercise file `m4-03-bracket-notation.ts`.
- **Core Task**: Create a function `getProperty(obj, propName)` that takes an object and a property name string, and returns the value of that property using bracket notation.
- **Validation Steps**: The function will be tested by calling it with different objects and property name strings.
- **Common Pitfalls**: Trying to use dot notation with a variable (`obj.propName`) which looks for a property literally named "propName".
- **Extension Challenge**: Modify the function to handle cases where the property does not exist, returning a custom message instead of `undefined`.
---
### Exercise: m4-04 - `for...in` Loop
- **Setup Instructions**: Open the exercise file `m4-04-for-in.ts`.
- **Core Task**: The file contains an object. The student must use a `for...in` loop to iterate over all the properties of the object and log each key-value pair to the console.
- **Validation Steps**: The console should display each property name and its corresponding value.
- **Common Pitfalls**: Forgetting to check for own properties using `hasOwnProperty` if dealing with objects that might have inherited properties.
- **Extension Challenge**: Use a `for...in` loop to copy all properties from one object to a new empty object.
---
### Exercise: m4-05 - Object Equality
- **Setup Instructions**: Open the exercise file `m4-05-object-equality.ts`.
- **Core Task**: The file creates three objects: `objA`, `objB` (a reference to `objA`), and `objC` (a new object with identical properties). The student must predict the outcome of `objA === objB` and `objA === objC`.
- **Validation Steps**: Running the file will show that `objA === objB` is `true` and `objA === objC` is `false`, demonstrating reference equality.
- **Common Pitfalls**: Thinking that two objects with the same properties are equal (`===`).
- **Extension Challenge**: Write a function `areEqual(obj1, obj2)` that performs a shallow comparison to check if two objects have the same properties and values.
---
### Exercise: m4-06 - Manual `Array.push`
- **Setup Instructions**: Open the exercise file `m4-06-manual-push.ts`.
- **Core Task**: Implement a function `manualPush(arr, item)` that adds an item to the end of an array without using the built-in `.push()` method. Use the array's `length` property.
- **Validation Steps**: The function will be called, and a subsequent `console.log` of the array will show the new item at the end.
- **Common Pitfalls**: Using an incorrect index, potentially overwriting an existing element.
- **Extension Challenge**: Make the function return the new length of the array, just like the real `push` method.
---
### Exercise: m4-07 - Manual `Array.pop`
- **Setup Instructions**: Open the exercise file `m4-07-manual-pop.ts`.
- **Core Task**: Implement a function `manualPop(arr)` that removes and returns the last element of an array without using `.pop()`.
- **Validation Steps**: The function should return the last element, and a log of the array should show it has been removed.
- **Common Pitfalls**: Forgetting to decrease the array's `length`. Returning the wrong element.
- **Extension Challenge**: Handle the edge case of an empty array, returning `undefined` as the real `pop` method does.
---
### Exercise: m4-08 - Manual `Array.map`
- **Setup Instructions**: Open the exercise file `m4-08-manual-map.ts`.
- **Core Task**: Implement a function `manualMap(arr, transform)` that takes an array and a callback function. It should return a *new* array where each element is the result of applying the `transform` function to the corresponding element of the original array.
- **Validation Steps**: The function will be tested with a sample array and a transformation (e.g., doubling each number). The returned array should contain the transformed values.
- **Common Pitfalls**: Modifying the original array (mutation) instead of creating a new one.
- **Extension Challenge**: Pass the `index` and original `array` as the second and third arguments to the `transform` callback, just like the real `map` method.
---
### Exercise: m4-09 - Manual `Array.reduce`
- **Setup Instructions**: Open the exercise file `m4-09-manual-reduce.ts`.
- **Core Task**: Implement `manualReduce(arr, reducer, initialValue)`. This function should iterate through the array, applying the `reducer` function to accumulate a single value.
- **Validation Steps**: The function will be tested by summing an array of numbers.
- **Common Pitfalls**: Incorrectly handling the `initialValue` (especially when it's not provided). The logic of the accumulator and current value can be tricky.
- **Extension Challenge**: Modify the function to handle the case where `initialValue` is omitted, using the first element of the array as the starting value.
---
### Exercise: m4-10 - `for...of` Loop
- **Setup Instructions**: Open the exercise file `m4-10-for-of.ts`.
- **Core Task**: The file contains an array of strings. The student must use a `for...of` loop to iterate over the array and log each string to the console.
- **Validation Steps**: The console should display each element of the array on a new line.
- **Common Pitfalls**: Confusing `for...of` (iterates over values) with `for...in` (iterates over keys/indices).
- **Extension Challenge**: Compare and contrast the use of `for...of`, `for...in`, and a traditional `for` loop for iterating over an array, explaining the pros and cons of each in comments.
---
### Exercise: m4-11 - Shallow Copy
- **Setup Instructions**: Open the exercise file `m4-11-shallow-copy.ts`.
- **Core Task**: The file contains an object with a nested object property. The student will create a shallow copy using `...` spread syntax or `Object.assign`. They will then modify a property on the nested object in the copy and predict the effect on the original object.
- **Validation Steps**: A `console.log` of the original object will show that its nested object was also mutated, demonstrating the nature of a shallow copy.
- **Common Pitfalls**: Believing that a shallow copy creates a fully independent duplicate.
- **Extension Challenge**: Write a function that takes an object and modifies a nested property. Show how calling this function on a shallow copy affects the original.
---
### Exercise: m4-12 - Deep Copy
- **Setup Instructions**: Open the exercise file `m4-12-deep-copy.ts`.
- **Core Task**: Implement a simple recursive function `deepCopy(obj)` that can create a true, independent copy of a nested object.
- **Validation Steps**: The test code will create a deep copy, modify a nested property on the copy, and log the original object to show it remains unchanged.
- **Common Pitfalls**: Not handling non-object values in the recursion (the base case). Not handling arrays correctly.
- **Extension Challenge**: Improve the `deepCopy` function to also handle arrays within the object correctly.
---
### Exercise: m4-13 - Mutating vs Non-mutating
- **Setup Instructions**: Open the exercise file `m4-13-mutating.ts`.
- **Core Task**: The file contains two arrays. The student will use `splice` on one and `slice` on the other. They must predict the contents of the original arrays after these operations.
- **Validation Steps**: `console.log` statements will show that the array `splice` was used on has been changed, while the `slice` array is untouched.
- **Common Pitfalls**: Confusing the two methods. Not realizing that many array methods do not mutate the original array and instead return a new one.
- **Extension Challenge**: Create a list of common array methods, categorizing them as either mutating or non-mutating.
---
### Exercise: m4-14 - Array Destructuring
- **Setup Instructions**: Open the exercise file `m4-14-array-destructuring.ts`.
- **Core Task**: Given an array, use array destructuring to extract the first two elements into variables `first` and `second`. Use the rest pattern to capture the remaining elements into another variable.
- **Validation Steps**: `console.log` statements will verify that all variables hold the correct values from the array.
- **Common Pitfalls**: Syntax errors in the destructuring pattern.
- **Extension Challenge**: Use array destructuring to swap the values of two variables in a single line.
---
### Exercise: m4-15 - Object Destructuring
- **Setup Instructions**: Open the exercise file `m4-15-object-destructuring.ts`.
- **Core Task**: Given an object, use object destructuring to extract properties into variables. The student should also rename one of the extracted variables and provide a default value for a property that doesn't exist.
- **Validation Steps**: `console.log` statements will verify that all created variables have the correct values.
- **Common Pitfalls**: Using the wrong syntax for renaming (`:` not `=`). Forgetting that default values only apply if the property is `undefined`.
- **Extension Challenge**: Use destructuring on a nested object to extract a deeply located property.
---
### Exercise: m5-01 - Sync vs Async
- **Setup Instructions**: Open the exercise file `m5-01-sync-async.ts`.
- **Core Task**: The file contains three `console.log` statements: "Start", "End", and one inside a `setTimeout` with a 0ms delay. The student must predict the order of the output.
- **Validation Steps**: Running the file will log "Start", "End", and then "Async", demonstrating that `setTimeout` is always asynchronous, even with a zero delay.
- **Common Pitfalls**: Expecting the `setTimeout` callback to execute immediately after "Start".
- **Extension Challenge**: Add another `setTimeout` with a 10ms delay and predict its position in the output.
---
### Exercise: m5-02 - Event Loop: Macrotask
- **Setup Instructions**: Open the exercise file `m5-02-macrotask.ts`.
- **Core Task**: The file contains synchronous code and two `setTimeout` calls with different delays. The student must predict the exact output order.
- **Validation Steps**: The output will show all synchronous code runs first, followed by the `setTimeout` callbacks in the order of their delay times.
- **Common Pitfalls**: Thinking that a `setTimeout` with a shorter delay can interrupt running synchronous code.
- **Extension Challenge**: What happens if two `setTimeout` calls have the same delay? Explain how the task queue handles this.
---
### Exercise: m5-03 - Event Loop: Microtask
- **Setup Instructions**: Open the exercise file `m5-03-microtask.ts`.
- **Core Task**: The file contains a `setTimeout` (macrotask) and a `Promise.resolve().then()` (microtask). The student must predict which asynchronous operation runs first.
- **Validation Steps**: The output will show the microtask ("Promise") logs before the macrotask ("Timeout"), demonstrating the priority of the microtask queue.
- **Common Pitfalls**: Assuming all async operations are treated equally.
- **Extension Challenge**: Add multiple microtasks and macrotasks and predict the complex output, explaining the queue-draining behavior.
---
### Exercise: m5-04 - Complex Event Loop
- **Setup Instructions**: Open the exercise file `m5-04-complex-loop.ts`.
- **Core Task**: This file contains a mix of sync code, `setTimeout`, `Promise.then`, and a `Promise` that resolves inside a `setTimeout`. The student must predict the final, complex output order.
- **Validation Steps**: Running the file and comparing the output to the prediction will test the student's complete mental model of the event loop.
- **Common Pitfalls**: Getting the order of nested async operations wrong. Not understanding that a microtask queue is fully drained before the next macrotask is processed.
- **Extension Challenge**: Draw a complete diagram showing the state of the call stack, microtask queue, and macrotask queue at each step of the script's execution.
---
### Exercise: m5-05 - Creating a Promise
- **Setup Instructions**: Open the exercise file `m5-05-create-promise.ts`.
- **Core Task**: Implement a function `delay(ms)` that returns a promise. The promise should resolve after the specified number of milliseconds, using `setTimeout`.
- **Validation Steps**: The test code will use `.then()` on the returned promise, and the log inside should appear after the correct delay.
- **Common Pitfalls**: Forgetting to call the `resolve` function inside the `setTimeout` callback.
- **Extension Challenge**: Modify the function to randomly either resolve or reject the promise.
---
### Exercise: m5-06 - `async/await` Basics
- **Setup Instructions**: Open the exercise file `m5-06-async-await.ts`.
- **Core Task**: The file provides a function that uses `.then()` and `.catch()` to handle a promise. The student must refactor this function to use `async/await` with a `try...catch` block.
- **Validation Steps**: The refactored `async` function should produce the exact same output as the original promise chain for both success and failure cases.
- **Common Pitfalls**: Forgetting the `async` keyword on the function. Forgetting the `await` keyword when calling the promise-returning function. Not using a `try...catch` block to handle potential rejections.
- **Extension Challenge**: Explain in comments what the `await` keyword actually does in terms of pausing the function execution.
---
### Exercise: m5-07 - `Promise.all`
- **Setup Instructions**: Open the exercise file `m5-07-promise-all.ts`.
- **Core Task**: The file contains an array of promises that resolve at different times. The student must use `Promise.all` to wait for all of them to complete and then log the array of their resolved values.
- **Validation Steps**: The final `console.log` should show an array containing the resolved values of all the promises, and it should only log after the longest promise has resolved.
- **Common Pitfalls**: Not passing an array of promises to `Promise.all`. Not using `await` or `.then()` to get the result from `Promise.all`.
- **Extension Challenge**: What happens to `Promise.all` if one of the promises in the array rejects? Write code to demonstrate and handle this scenario.
---
### Exercise: m5-08 - `setTimeout` Behavior
- **Setup Instructions**: Open the exercise file `m5-08-settimeout-behavior.ts`.
- **Core Task**: The student is asked to predict the output of a `setTimeout` with a 1000ms delay, but with a long-running synchronous task (e.g., a `for` loop that runs for 2 seconds) blocking the main thread.
- **Validation Steps**: The output will show that the `setTimeout` callback only runs *after* the synchronous task is complete, demonstrating that the delay is a *minimum* time, not a guaranteed time.
- **Common Pitfalls**: Believing `setTimeout` runs on a separate thread and will execute exactly after its delay.
- **Extension Challenge**: Write a function that measures the actual delay of a `setTimeout` and compares it to the requested delay.
---
### Exercise: m5-09 - `setInterval`
- **Setup Instructions**: Open the exercise file `m5-09-setinterval.ts`.
- **Core Task**: Use `setInterval` to implement a simple clock that logs the current time to the console every second.
- **Validation Steps**: The console should display a new timestamp every second.
- **Common Pitfalls**: Forgetting to store the ID returned by `setInterval` so it can be cleared later.
- **Extension Challenge**: Modify the clock to stop automatically after 5 seconds using `setTimeout` and `clearInterval`.
---
### Exercise: m5-10 - Clearing Timers
- **Setup Instructions**: Open the exercise file `m5-10-clear-timers.ts`.
- **Core Task**: The file contains a `setInterval` that logs a message. The student must debug the code by correctly using `clearInterval` to stop the interval after a certain condition is met (e.g., a counter reaches 5).
- **Validation Steps**: The console output should stop after the condition is met, instead of running indefinitely.
- **Common Pitfalls**: Passing the wrong ID to `clearInterval`. Trying to clear an interval from a different scope where the ID is not available.
- **Extension Challenge**: Can you clear a `setTimeout` before it executes? Write code to demonstrate this using `clearTimeout`.
---
### Exercise: m5-11 - Garbage Collection
- **Setup Instructions**: Open the exercise file `m5-11-garbage-collection.ts`.
- **Core Task**: The file creates several objects and then reassigns variables to `null`. The student must add comments to indicate at which point each object becomes eligible for garbage collection.
- **Validation Steps**: This is a conceptual exercise. The student's comments should correctly identify that an object is eligible for GC when there are no more references pointing to it from the root (e.g., the global object or the current stack).
- **Common Pitfalls**: Thinking that setting a variable to `null` immediately deletes the object. Not considering all possible references to an object.
- **Extension Challenge**: Explain the concept of a "circular reference" and why older reference-counting garbage collectors struggled with it.
---
### Exercise: m5-12 - Memory Leak: Closures
- **Setup Instructions**: Open the exercise file `m5-12-memory-leak.ts`.
- **Core Task**: The file contains a function that creates a large object and then sets up a closure that unintentionally keeps a reference to that object. The student must identify this as a potential memory leak.
- **Validation Steps**: The student should fix the leak by modifying the closure to not hold a reference to the large object, for example by extracting only the needed primitive value from it.
- **Common Pitfalls**: Not seeing the implicit reference created by the closure.
- **Extension Challenge**: Another common source of memory leaks is event listeners on DOM elements that are later removed. Describe how this happens and how to prevent it.
---
### Exercise: m6-01 - Basic Annotations
- **Setup Instructions**: Open the exercise file `m6-01-annotations.ts`.
- **Core Task**: The file contains several variable declarations without types. The student must add explicit type annotations (`: string`, `: number`, `: boolean`) to each variable.
- **Validation Steps**: Compile the file with `tsc`. If it compiles without errors, the annotations are syntactically correct.
- **Common Pitfalls**: Using `=` instead of `:` for the type annotation. Using incorrect type names (e.g., `String` instead of `string`).
- **Extension Challenge**: Add a variable of type `any` and explain in a comment what `any` does and why it should generally be avoided.
---
### Exercise: m6-02 - Function Parameter Types
- **Setup Instructions**: Open the exercise file `m6-02-fn-params.ts`.
- **Core Task**: The file contains a function `add(a, b)` that adds two numbers. The student must add `number` type annotations to both parameters.
- **Validation Steps**: After adding the types, call the function with non-number arguments and observe the compile-time error from `tsc`.
- **Common Pitfalls**: Placing the type annotations after the closing parenthesis of the arguments list.
- **Extension Challenge**: Create a function that takes a callback as a parameter. Add a type annotation for the callback parameter, specifying its own parameters and return type.
---
### Exercise: m6-03 - Function Return Types
- **Setup Instructions**: Open the exercise file `m6-03-fn-return.ts`.
- **Core Task**: The file contains a function that should return a string. The student must add the correct return type annotation to the function signature.
- **Validation Steps**: Modify the function to incorrectly return a number and observe the compile-time error from `tsc`.
- **Common Pitfalls**: Forgetting the colon before the return type. Annotating the return type of an arrow function in the wrong place.
- **Extension Challenge**: What is the `void` return type? Write a function that has a `void` return type and explain what it means.
---
### Exercise: m6-04 - `any` vs `unknown`
- **Setup Instructions**: Open the exercise file `m6-04-any-unknown.ts`.
- **Core Task**: The file has two variables, one typed `any` and one `unknown`. The student must try to call a method on both. They will then need to use a type guard (like `typeof`) to safely use the `unknown` variable.
- **Validation Steps**: The code should only compile successfully after a proper type check is added before using the `unknown` variable. The `any` variable will not produce a compile-time error, demonstrating its lack of safety.
- **Common Pitfalls**: Treating `unknown` just like `any`. Writing an incorrect type guard.
- **Extension Challenge**: Explain the key difference between `any` and `unknown` and why `unknown` is the safer alternative when a type is not known.
---
### Exercise: m6-05 - Array Typing
- **Setup Instructions**: Open the exercise file `m6-05-arrays.ts`.
- **Core Task**: Declare an array of numbers using both possible syntaxes: `number[]` and `Array<number>`.
- **Validation Steps**: The code should compile. The student should try to `.push()` a string to the array and observe the compile-time error.
- **Common Pitfalls**: Trying to use `Number[]` (capital N). Incorrect syntax for the generic version (`Array[number]`).
- **Extension Challenge**: Declare a variable that holds an array of items that can be either strings or numbers.
---
### Exercise: m6-06 - Implicit `any`
- **Setup Instructions**: Open the exercise file `m6-06-implicit-any.ts` and open the `tsconfig.json` file.
- **Core Task**: The file has a function with an untyped parameter. The student must enable the `"noImplicitAny": true` compiler option in `tsconfig.json` and observe the new error.
- **Validation Steps**: After enabling the compiler option, `tsc` should report an error on the untyped parameter. The student must fix this by adding a type annotation.
- **Common Pitfalls**: Not knowing which compiler option controls this behavior.
- **Extension Challenge**: What is the difference between an implicit `any` and an explicit `any`? Provide an example of each.
---
### Exercise: m6-07 - Type Inference: Primitives
- **Setup Instructions**: Open the exercise file `m6-07-inference.ts`.
- **Core Task**: The file contains variables initialized with primitive values but with explicit type annotations. The student must remove the redundant annotations and let TypeScript infer the types.
- **Validation Steps**: The code should still compile correctly after removing the annotations. Hovering over the variable names in a code editor should show the correctly inferred type.
- **Common Pitfalls**: Removing annotations from uninitialized variables, which would then be inferred as `any` (if `noImplicitAny` is off).
- **Extension Challenge**: Declare a variable with `const` and see how its inferred type is more specific than a variable declared with `let`.
---
### Exercise: m6-08 - Type Inference: Functions
- **Setup Instructions**: Open the exercise file `m6-08-fn-inference.ts`.
- **Core Task**: The file contains a function with typed parameters but an explicit return type annotation. The student should remove the return type annotation and predict what type TypeScript will infer.
- **Validation Steps**: Hovering over the function name in a code editor should show the correctly inferred return type.
- **Common Pitfalls**: Assuming TypeScript can infer parameter types (it usually cannot).
- **Extension Challenge**: Create a function with multiple `return` statements that return different types. What type does TypeScript infer for the function's return type?
---
### Exercise: m6-09 - `tsc` Compilation
- **Setup Instructions**: Open the exercise file `m6-09-tsc.ts`.
- **Core Task**: The student must run the TypeScript compiler (`tsc`) from the command line to compile the `.ts` file into a `.js` file.
- **Validation Steps**: A new JavaScript file, `m6-09-tsc.js`, should appear in the same directory.
- **Common Pitfalls**: Not having TypeScript installed globally or as a dev dependency. Running `tsc` without specifying a file when no `tsconfig.json` is present.
- **Extension Challenge**: Run `tsc --watch` to have the compiler automatically re-compile the file whenever it changes.
---
### Exercise: m6-10 - Type Stripping
- **Setup Instructions**: Compile the file `m6-10-type-stripping.ts`.
- **Core Task**: The student must open the generated `.js` file and compare it to the original `.ts` file. They should observe how all type annotations have been removed.
- **Validation Steps**: This is an observation exercise. The student should be able to explain that types are a compile-time-only feature.
- **Common Pitfalls**: Expecting to see type information (like interfaces) in the runtime JavaScript code.
- **Extension Challenge**: Add an `enum` to the TypeScript file and see how it gets compiled into JavaScript. Contrast this with an `interface`, which disappears completely.
---
### Exercise: m6-11 - `tsconfig.json` Basics
- **Setup Instructions**: Create a `tsconfig.json` file in the root of the project.
- **Core Task**: The student must configure the `tsconfig.json` file, setting the `target` to `"ES2020"` and the `outDir` to `"./dist"`.
- **Validation Steps**: Running `tsc` from the root directory should now compile all `.ts` files and place the JavaScript output in a new `dist` directory, and the JS code should use ES2020 features.
- **Common Pitfalls**: JSON syntax errors in the config file. Not understanding that `tsc` will use the `tsconfig.json` in the current directory by default.
- **Extension Challenge**: Research and add the `strict` and `module` compiler options to the configuration file and explain what they do.
---
### Exercise: m6-12 - Basic Type Error
- **Setup Instructions**: Open the exercise file `m6-12-type-error.ts`.
- **Core Task**: The file contains a variable declared as a `string` but is assigned a `number`. The student must run `tsc`, read the error message, and fix the code.
- **Validation Steps**: The code should compile without errors after the incorrect assignment is fixed.
- **Common Pitfalls**: Not reading the error message carefully to understand the problem.
- **Extension Challenge**: Explain what a "type guard" is and how it could be used to handle a variable that might be a string or a number.
---
### Exercise: m6-13 - Property Does Not Exist
- **Setup Instructions**: Open the exercise file `m6-13-prop-error.ts`.
- **Core Task**: The file defines an object with a specific shape and then tries to access a property that is not part of that shape. The student must identify the error and fix it.
- **Validation Steps**: The code should compile after the reference to the non-existent property is removed or corrected.
- **Common Pitfalls**: Misspelling a property name.
- **Extension Challenge**: Add an index signature to the object's type to allow for arbitrary properties. Explain the pros and cons of this approach.
---
### Exercise: m6-14 - Argument Type Mismatch
- **Setup Instructions**: Open the exercise file `m6-14-arg-error.ts`.
- **Core Task**: The file contains a function that expects a `string` argument, but it is called with a `number`. The student must read the `tsc` error and fix the function call.
- **Validation Steps**: The code should compile after the function call is corrected to pass a string.
- **Common Pitfalls**: Not looking at the function's definition to see what type of argument it expects.
- **Extension Challenge**: Overload the function so it can accept either a `string` or a `number`.
---
### Exercise: m6-15 - Nullability Errors
- **Setup Instructions**: Open `m6-15-null-error.ts` and ensure `"strictNullChecks": true` is set in `tsconfig.json`.
- **Core Task**: A function in the file might return `string` or `null`. The calling code tries to access a method on the result directly, causing a "Object is possibly 'null'" error. The student must add a check to ensure the value is not `null` before using it.
- **Validation Steps**: The code should compile after a null check (e.g., an `if` statement) is added.
- **Common Pitfalls**: Using the non-null assertion operator (`!`) as a quick fix without understanding the implications.
- **Extension Challenge**: Use optional chaining (`?.`) to access the property safely in a more concise way.
---
### Exercise: m7-01 - Basic Interface
- **Setup Instructions**: Open the exercise file `m7-01-interface.ts`.
- **Core Task**: Define an `interface` named `User` with `id` (number) and `name` (string) properties. Then, create a variable of type `User` and assign a conforming object to it.
- **Validation Steps**: The code should compile without errors. Attempting to create a `User` object with a missing or incorrectly typed property should show a compile-time error.
- **Common Pitfalls**: Using `=` instead of `:` for property types within the interface. Confusing an interface with a runtime object.
- **Extension Challenge**: Create a function `printUser(user: User)` that takes a user object and logs its properties.
---
### Exercise: m7-02 - Optional Properties
- **Setup Instructions**: Open the exercise file `m7-02-optional.ts`.
- **Core Task**: Modify an `interface` to make one of its properties optional using the `?` modifier. Create two objects conforming to the interface: one with the optional property and one without.
- **Validation Steps**: Both object declarations should compile without errors.
- **Common Pitfalls**: Forgetting the `?` on the property name. Trying to access the optional property without first checking if it exists.
- **Extension Challenge**: Write a function that takes an object with an optional property and provides a default value for it if it's missing.
---
### Exercise: m7-03 - Readonly Properties
- **Setup Instructions**: Open the exercise file `m7-03-readonly.ts`.
- **Core Task**: Add the `readonly` modifier to a property in an interface (e.g., an `id`). After creating an object of that type, attempt to reassign the `readonly` property.
- **Validation Steps**: `tsc` should throw a compile-time error when the code attempts to reassign the readonly property.
- **Common Pitfalls**: Confusing `readonly` (a compile-time feature) with `const` (a runtime feature for variables). Thinking `readonly` makes a nested object's properties also readonly.
- **Extension Challenge**: Can `readonly` be applied to arrays? Create a `readonly string[]` and show what operations are and are not allowed.
---
### Exercise: m7-04 - Function Types in Interfaces
- **Setup Instructions**: Open the exercise file `m7-04-interface-methods.ts`.
- **Core Task**: Define an interface for a `Calculator` that includes a method signature for an `add` function which takes two numbers and returns a number. Then, implement an object that conforms to this interface.
- **Validation Steps**: The implementation object should be assignable to a variable of type `Calculator` without any compile errors. Calling the method should work as expected.
- **Common Pitfalls**: Incorrect syntax for the method signature in the interface.
- **Extension Challenge**: Add a `subtract` method to the interface and implementation.
---
### Exercise: m7-05 - Extending Interfaces
- **Setup Instructions**: Open the exercise file `m7-05-extending.ts`.
- **Core Task**: Create a base `Person` interface and a more specific `Employee` interface that `extends` `Person` and adds a new property, `employeeId`.
- **Validation Steps**: An object created with all properties from both `Person` and `Employee` should be assignable to a variable of type `Employee`.
- **Common Pitfalls**: Re-declaring properties from the base interface in the child interface.
- **Extension Challenge**: Can an interface extend multiple other interfaces? Demonstrate this by creating a third interface and having `Employee` extend it as well.
---
### Exercise: m7-06 - Basic Type Alias
- **Setup Instructions**: Open the exercise file `m7-06-type-alias.ts`.
- **Core Task**: Create a `type` alias named `UserID` for the `string | number` union type. Use this new type to annotate a variable.
- **Validation Steps**: The variable should be assignable to both a string and a number without compile errors.
- **Common Pitfalls**: Using `interface` for union types, which is not allowed.
- **Extension Challenge**: Create a type alias for a function signature.
---
### Exercise: m7-07 - Type Alias for Objects
- **Setup Instructions**: Open the exercise file `m7-07-type-object.ts`.
- **Core Task**: Define an object shape using a `type` alias instead of an `interface`.
- **Validation Steps**: The `type` alias should work just like an interface for defining the shape of an object.
- **Common Pitfalls**: Forgetting the `=` in the type alias declaration.
- **Extension Challenge**: Create a recursive type alias, for example, a `TreeNode` that can have a property `children` which is an array of `TreeNode`.
---
### Exercise: m7-08 - `type` vs `interface`
- **Setup Instructions**: Open the exercise file `m7-08-type-vs-interface.ts`.
- **Core Task**: The file contains two identical `interface` declarations, which TypeScript merges. The student must try to do the same with a `type` alias and observe the "Duplicate identifier" error.
- **Validation Steps**: This is an observation exercise. The student should see that interfaces are "open" (declaration merging) while type aliases are "closed".
- **Common Pitfalls**: Not understanding that this is a key difference between the two.
- **Extension Challenge**: Write comments explaining a scenario where using an `interface` is better, and another scenario where a `type` alias is preferable.
---
### Exercise: m7-09 - Numeric Enums
- **Setup Instructions**: Open the exercise file `m7-09-numeric-enum.ts`.
- **Core Task**: Create a numeric `enum` for `Direction` (North, South, East, West). Log the numeric value of one member and also find the string name from a numeric value.
- **Validation Steps**: The output should show the default numeric values (0, 1, 2, 3) and demonstrate the reverse mapping from number back to string name that numeric enums create.
- **Common Pitfalls**: Assuming the enum only works one way (name to value).
- **Extension Challenge**: Create a numeric enum where the first member is initialized to `1`. Predict the values of the subsequent members.
---
### Exercise: m7-10 - String Enums
- **Setup Instructions**: Open the exercise file `m7-10-string-enum.ts`.
- **Core Task**: Create a string `enum` for `LogLevel` with members `Info`, `Warning`, and `Error`, assigned to their own string values.
- **Validation Steps**: The code should log the string value of an enum member. The student should observe the compiled JavaScript to see that there is no reverse mapping like with numeric enums.
- **Common Pitfalls**: Not initializing the enum members with string values.
- **Extension Challenge**: Write a function that takes a `LogLevel` enum member and logs a message with different colors based on the level.
---
### Exercise: m7-11 - Const Enums
- **Setup Instructions**: Open the exercise file `m7-11-const-enum.ts`.
- **Core Task**: Create a `const enum`. Use it in the code. Then, compile the file and inspect the generated JavaScript.
- **Validation Steps**: The student should observe that the `const enum` is completely erased from the JavaScript output, and its values are inlined directly into the code where they were used.
- **Common Pitfalls**: Not understanding the performance benefit (no lookup object) and the trade-off (cannot be used in certain dynamic ways).
- **Extension Challenge**: Explain a scenario where a regular `enum` would be required over a `const enum`.
---
### Exercise: m7-12 - Enum Use Cases
- **Setup Instructions**: Open the exercise file `m7-12-enum-use-case.ts`.
- **Core Task**: The file contains a function that uses "magic strings" (e.g., `"PENDING"`, `"APPROVED"`). The student must refactor this code to use a string `enum` for better type safety and readability.
- **Validation Steps**: The refactored code should behave identically but be more robust. Trying to call the function with a random string should now produce a compile-time error.
- **Common Pitfalls**: Incorrectly referencing the enum members.
- **Extension Challenge**: Use the `keyof typeof` pattern to create a union type of the enum's keys.
---
### Exercise: m7-13 - Basic Class
- **Setup Instructions**: Open the exercise file `m7-13-class.ts`.
- **Core Task**: Create a `Player` class with public properties for `name` and `score`. The class should have a `constructor` that initializes these properties.
- **Validation Steps**: The test code will create a new instance of the `Player` class using the `new` keyword and log its properties.
- **Common Pitfalls**: Forgetting the `this` keyword when accessing properties inside the class.
- **Extension Challenge**: Add public, private, and protected modifiers to the class properties and demonstrate the difference in accessibility.
---
### Exercise: m7-14 - Class Methods
- **Setup Instructions**: Open the exercise file `m7-14-class-methods.ts`.
- **Core Task**: Add a method `incrementScore(points)` to the `Player` class from the previous exercise. This method should add the given number of points to the player's score.
- **Validation Steps**: The test code will create a player, call the new method, and then log the score to show it has been updated.
- **Common Pitfalls**: Forgetting the `this` keyword when accessing the `score` property from within the method.
- **Extension Challenge**: Add a "getter" for the score that returns it in a formatted string, e.g., `"Score: 100"`.
---
### Exercise: m7-15 - Class Inheritance
- **Setup Instructions**: Open the exercise file `m7-15-inheritance.ts`.
- **Core Task**: Create a `Character` base class and a `Warrior` class that `extends` `Character`. The `Warrior` class should add a `weapon` property and call `super()` in its constructor to initialize the base class properties.
- **Validation Steps**: An instance of `Warrior` should have properties from both its own class and the `Character` base class.
- **Common Pitfalls**: Forgetting to call `super()` in the derived class's constructor, which is a requirement.
- **Extension Challenge**: Override a method from the `Character` class in the `Warrior` class, and use `super.methodName()` to call the base implementation from within the override.
---
### Exercise: m8-01 - `globalThis`
- **Setup Instructions**: Open the exercise file `m8-01-globalthis.ts`.
- **Core Task**: Write a single line of code that logs a greeting and will execute without error in Node.js, Bun, and a browser. The student must use `globalThis` to access the global scope in a runtime-agnostic way.
- **Validation Steps**: The student should execute the compiled file in all three environments (Node, Bun, and a browser console) and see the same output.
- **Common Pitfalls**: Trying to use `window` or `global` directly, which will fail in one of the environments.
- **Extension Challenge**: Create a function that safely attaches a variable to the global object, regardless of the runtime.
---
### Exercise: m8-02 - Runtime-Specific Globals
- **Setup Instructions**: Open the exercise file `m8-02-runtime-globals.ts`.
- **Core Task**: Write code that checks for the existence of `window`, `process`, and `Bun` to determine and log the current JavaScript runtime environment.
- **Validation Steps**: Running the same file in Node.js, Bun, and a browser should cause it to log "Node.js", "Bun", and "Browser" respectively.
- **Common Pitfalls**: Checking for `process` when trying to identify Bun, as Bun also exposes the `process` object for Node.js compatibility. The check for `Bun` must come first.
- **Extension Challenge**: Log the `process.version` in Node.js and `Bun.version` in Bun.
---
### Exercise: m8-03 - `fetch` API
- **Setup Instructions**: Open the exercise file `m8-03-fetch.ts`.
- **Core Task**: Use the `fetch` API to make a GET request to a public JSON API (e.g., JSONPlaceholder). The code should work in all three runtimes.
- **Validation Steps**: The script, when run, should log the fetched data to the console, and it should do so successfully in Node, Bun, and a browser.
- **Common Pitfalls**: Forgetting that `fetch` is promise-based and requires `.then()` or `await`. Forgetting to call `.json()` on the response to parse the body.
- **Extension Challenge**: Perform a `POST` request using `fetch`, including setting the `method`, `headers`, and `body`.
---
### Exercise: m8-04 - File System Access
- **Setup Instructions**: Open the exercise file `m8-04-fs.ts`.
- **Core Task**: This is a conceptual, cross-runtime exercise. The student must write two separate code snippets in comments: one showing how to read a file in Node.js/Bun using the `fs` module, and another showing how a user would select a file in the browser using `<input type="file">` and the File API.
- **Validation Steps**: This is a written exercise. The code snippets should be syntactically correct and demonstrate the fundamental difference between server-side direct file access and client-side user-prompted file access.
- **Common Pitfalls**: Trying to use `fs` in the browser. Assuming the browser can access the local file system without user interaction.
- **Extension Challenge**: Write a small Node.js web server that can accept a file uploaded from a browser client.
---
### Exercise: m8-05 - CommonJS `require`
- **Setup Instructions**: Create two files, `m8-05-main.ts` and `m8-05-helper.ts`.
- **Core Task**: In `m8-05-helper.ts`, create a function and export it using `module.exports`. In `m8-05-main.ts`, import and use that function using `require`.
- **Validation Steps**: The student will need to configure their `tsconfig.json` with `"module": "CommonJS"`. Running the main file with `node` should execute the imported function correctly.
- **Common Pitfalls**: Using `export` instead of `module.exports` in the helper file. Using `import` instead of `require` in the main file.
- **Extension Challenge**: What is `exports` and how does it relate to `module.exports`? Provide a code example that shows the difference.
---
### Exercise: m8-06 - ES Modules `import`
- **Setup Instructions**: Create two files, `m8-06-main.ts` and `m8-06-helper.ts`.
- **Core Task**: In `m8-06-helper.ts`, create a function and export it using the `export` keyword. In `m8-06-main.ts`, import and use that function using the `import` statement.
- **Validation Steps**: The student will need `tsconfig.json` with `"module": "NodeNext"` or similar, and a `package.json` with `"type": "module"`. Running the main file should work correctly.
- **Common Pitfalls**: Forgetting the `.js` extension in the import path when using Node.js ES Modules.
- **Extension Challenge**: Demonstrate the difference between a named export and a default export.
---
### Exercise: m8-07 - CJS vs ESM Interop
- **Setup Instructions**: Open the exercise file `m8-07-interop.ts`.
- **Core Task**: The file will contain commented-out code that attempts to `require` an ES module and `import` a CommonJS module. The student must predict the errors and then run the code to confirm.
- **Validation Steps**: This is an observation exercise. The student should be able to explain the nature of the interoperability errors between the two module systems.
- **Common Pitfalls**: Not understanding the async nature of ES module loading vs. the sync nature of CommonJS.
- **Extension Challenge**: Use dynamic `import()` in a CommonJS module to successfully load an ES module.
---
### Exercise: m8-08 - Node `fs` Module
- **Setup Instructions**: Open the exercise file `m8-08-node-fs.ts`. Create a `test.txt` file with some text.
- **Core Task**: Write a Node.js-specific script that uses `fs.readFileSync` to read the contents of `test.txt` and log it to the console.
- **Validation Steps**: Running the script with `node` should print the contents of `test.txt`.
- **Common Pitfalls**: Providing an incorrect file path. Using the async version (`fs.readFile`) without providing a callback or using promises.
- **Extension Challenge**: Rewrite the script to use the asynchronous `fs.readFile` with a callback, and then again with `fs/promises`.
---
### Exercise: m8-09 - Browser `localStorage`
- **Setup Instructions**: Open the exercise file `m8-09-localstorage.ts` in a browser.
- **Core Task**: Write a script that saves a value to the browser's `localStorage` under a specific key. Then, write code that retrieves that value and logs it.
- **Validation Steps**: After running the script once, the value should be saved. Refreshing the page should show the script retrieving the saved value. The student can also inspect the stored value in the browser's developer tools (Application tab).
- **Common Pitfalls**: Trying to store non-string values without using `JSON.stringify`. Forgetting that `localStorage` is specific to a browser and origin.
- **Extension Challenge**: Create a simple "dark mode" toggle that saves the user's preference in `localStorage` and applies it on page load.
---
### Exercise: m8-10 - Bun `Bun.file` API
- **Setup Instructions**: Open the exercise file `m8-10-bun-file.ts`. Create a `test.txt` file.
- **Core Task**: Write a Bun-specific script that uses the `Bun.file()` API to read the contents of `test.txt` and log it to the console.
- **Validation Steps**: Running the script with `bun run` should print the contents of `test.txt`.
- **Common Pitfalls**: Trying to run the script with `node`, which will fail as `Bun` is not defined.
- **Extension Challenge**: Use `Bun.write()` to write new content to a different file.
---

## 4. Exercise Progression Patterns

This section defines the pedagogical patterns used to structure the learning experience.

### Complexity Progression
- **Within Modules**: Exercises in each module start with simple `Prediction` tasks to test foundational knowledge. They then move to `Implementation` tasks where students write code based on the concept. Finally, they often conclude with `Debugging` tasks that present common errors related to the concept, or more advanced `Implementation` tasks that require combining ideas.
- **Across Modules**: The course follows a strict linear progression. Concepts from earlier modules are prerequisites for later ones. For example, manual array manipulation in Module 4 is built upon the understanding of loops from Module 2. TypeScript modules (6 & 7) assume complete mastery of the JavaScript concepts from Modules 1-5.

### Prerequisite Chains
- **Direct Dependencies**: A specific exercise may directly depend on the one before it. For example, `m7-14` (Class Methods) adds to the class created in `m7-13` (Basic Class).
- **Conceptual Dependencies**: Later exercises assume knowledge of concepts from previous modules. For example, any exercise involving asynchronous code in Module 5 assumes a solid understanding of functions and scope from Module 3. `m5-12` (Memory Leak: Closures) is a direct combination of concepts from Module 3 (Closures) and Module 5 (Memory Management).

### Review and Checkpoints
- **Review Exercises**: The final exercises in many modules (e.g., `m2-15`, `m4-09`) are mini-projects that require combining several concepts from that module. Manually implementing `filter` requires understanding loops, conditionals, arrays, and functions.
- **Checkpoint Exercises**: Key exercises serve as checkpoints for understanding. `m5-04` (Complex Event Loop) is a critical checkpoint for asynchronous JavaScript. `m7-15` (Class Inheritance) is a checkpoint for object-oriented programming in TypeScript.

## 5. Code Snippet Examples

This section provides concrete examples of the initial, modified, and final code for select exercises in each module.

### Module 1: JavaScript Core (m1-13)
*   **Initial Code**:
    ```typescript
    function modify(obj) {
      obj.value = 200;
    }
    let myObject = { value: 100 };
    console.log("Before:", myObject.value); // Prediction: ?
    modify(myObject);
    console.log("After:", myObject.value); // Prediction: ?
    ```
*   **Expected Modifications**: The student does not modify the code, but predicts the output.
*   **Final Working Solution**:
    ```typescript
    function modify(obj) {
      obj.value = 200;
    }
    let myObject = { value: 100 };
    console.log("Before:", myObject.value); // Prediction: 100
    modify(myObject);
    console.log("After:", myObject.value); // Prediction: 200
    ```
*   **Console Output**:
    ```
    Before: 100
    After: 200
    ```

### Module 3: Functions & Scope (m3-12)
*   **Initial Code**:
    ```typescript
    for (var i = 0; i < 5; i++) {
      setTimeout(function() {
        console.log(i);
      }, 10);
    }
    ```
*   **Expected Modifications**: The student must change `var` to `let`.
*   **Final Working Solution**:
    ```typescript
    for (let i = 0; i < 5; i++) {
      setTimeout(function() {
        console.log(i);
      }, 10);
    }
    ```
*   **Console Output**:
    ```
    0
    1
    2
    3
    4
    ```

### Module 7: Advanced TypeScript (m7-12)
*   **Initial Code**:
    ```typescript
    function processStatus(status: string) {
      if (status === "PENDING") {
        console.log("Status is pending...");
      } else if (status === "APPROVED") {
        console.log("Status is approved!");
      }
    }
    processStatus("APPROVED");
    ```
*   **Expected Modifications**: The student must create a string enum and use it to type the function parameter and the function call.
*   **Final Working Solution**:
    ```typescript
    enum Status {
      Pending = "PENDING",
      Approved = "APPROVED",
      Rejected = "REJECTED",
    }

    function processStatus(status: Status) {
      if (status === Status.Pending) {
        console.log("Status is pending...");
      } else if (status === Status.Approved) {
        console.log("Status is approved!");
      }
    }
    processStatus(Status.Approved);
    ```
*   **Console Output**:
    ```
    Status is approved!
    ```

## 6. Exercise Metadata

This section provides technical metadata for implementation and execution.

### Required npm Packages
- **`typescript`**: Required for all modules to compile `.ts` files.
- **`@types/node`**: Recommended for Modules 5 and 8 to provide type definitions for Node.js-specific APIs like `process` and `fs`.
- No other external packages are required. The course focuses on the core language and runtime features.

### TypeScript Compiler Settings (`tsconfig.json`)
A base `tsconfig.json` should be provided at the root of the project with the following settings:
```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "noImplicitAny": true,
    "strictNullChecks": true
  },
  "include": ["modules/**/*.ts"]
}
```
- **`noImplicitAny`**: Will be set to `false` for early exercises and enabled in Module 6 (`m6-06`) to teach its importance.
- **`strictNullChecks`**: Will be set to `false` for early exercises and enabled in Module 6 (`m6-15`) to teach null-safe coding.

### Node.js Version Requirements
- **Recommended**: Node.js v18.x or higher.
- **Rationale**: This ensures support for modern JavaScript features and top-level `await`, which may be used in later examples. The `fetch` API is also built-in to Node.js v18+, simplifying cross-runtime exercises in Module 8.

### File Size and Execution Time
- **File Size Estimates**: Each exercise `.ts` file should be small, typically between 1KB and 5KB.
- **Execution Time Expectations**: All exercises should execute nearly instantaneously. Any exercise involving intentional delays (e.g., `setTimeout`) should use small delay values (e.g., < 100ms) to avoid frustrating waits.
