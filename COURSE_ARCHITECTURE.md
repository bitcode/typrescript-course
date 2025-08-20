# TypeScript Course Architecture

This document outlines the complete architecture for the self-paced, low-level TypeScript course. It serves as the blueprint for all content, exercises, and supporting materials.

## 1. Course Directory Structure

The directory structure is designed for simplicity, clarity, and ease of navigation. It adheres to a maximum depth of two levels to keep the focus on the content.

```
typescript-course/
├── modules/
│   ├── m1-javascript-core/
│   │   ├── exercises/
│   │   │   ├── m1-01-primitives.ts
│   │   │   ├── m1-02-variables.ts
│   │   │   └── ... (15+ exercises)
│   │   └── README.md
│   ├── m2-control-flow-operators/
│   │   ├── exercises/
│   │   │   └── ...
│   │   └── README.md
│   ├── m3-functions-scope/
│   │   ├── exercises/
│   │   │   └── ...
│   │   └── README.md
│   ├── m4-objects-arrays/
│   │   ├── exercises/
│   │   │   └── ...
│   │   └── README.md
│   ├── m5-runtime-deep-dive/
│   │   ├── exercises/
│   │   │   └── ...
│   │   └── README.md
│   ├── m6-intro-to-typescript/
│   │   ├── exercises/
│   │   │   └── ...
│   │   └── README.md
│   ├── m7-advanced-typescript/
│   │   ├── exercises/
│   │   │   └── ...
│   │   └── README.md
│   └── m8-runtime-environments/
│       ├── exercises/
│       │   └── ...
│       └── README.md
├── research/
│   └── TypeScript Syllabus_ Deep Dive.md
├── .gitignore
├── package.json
├── README.md
└── tsconfig.json
```

### Structure Rationale:

*   **`modules/`**: The top-level directory containing all learning content, clearly separating it from project configuration files.
*   **`m<number>-<topic>/`**: Each module has its own directory, named with a module number for sequence and a descriptive title for clarity. This keeps all related materials for a module self-contained.
*   **`exercises/`**: A dedicated subdirectory within each module for all exercise files. This cleanly separates the hands-on work from the module's explanatory `README.md`.
*   **`README.md` (inside module directory)**: Each module will have its own `README.md` file containing the detailed module specifications (learning objectives, concepts, etc.).
*   **Root Files**: Standard project files like `.gitignore`, `package.json` (for managing dependencies like TypeScript), `README.md` (for overall project setup), and `tsconfig.json` (for TypeScript compiler options) are at the root level.


## 2. Exercise File Naming Convention

A consistent naming convention is crucial for navigating the course content. The convention is as follows:

**`m<module_number>-<exercise_number>-<concept-name>.ts`**

*   **`m<module_number>`**: Indicates the module number (e.g., `m1`, `m2`).
*   **`<exercise_number>`**: A two-digit sequential number for the exercise within the module (e.g., `01`, `02`, `15`).
*   **`<concept-name>`**: A short, descriptive, kebab-case name for the core concept being taught (e.g., `primitives`, `call-stack`, `manual-array-pop`).
*   **`.ts`**: The TypeScript file extension.

### Examples:

*   `m1-01-primitives.ts`
*   `m2-04-manual-array-ops.ts`
*   `m6-02-basic-annotations.ts`

This convention makes it easy to identify, sequence, and execute exercises directly from the command line (e.g., `bun run modules/m1-javascript-core/exercises/m1-01-primitives.ts`).

## 3. Detailed Module Specifications

Each module's `README.md` file will contain the following detailed specifications.

---

### **Module 1: JavaScript Core - The Bare Metal of Execution**

*   **Description**: This foundational module systematically dissects the core building blocks of JavaScript, focusing on how data is represented, stored, and managed at the most fundamental levels accessible to a developer. It establishes the mental model for code execution.
*   **Learning Objectives**:
    1.  Distinguish between JavaScript's primitive data types and comprehend their value semantics and inherent immutability.
    2.  Thoroughly understand the distinctions between `var`, `let`, and `const` declarations, including their specific scoping rules and hoisting behaviors.
    3.  Grasp the conceptual model of stack and heap memory, explaining how JavaScript engines allocate and manage memory for primitives and objects.
    4.  Understand the JavaScript Call Stack as the fundamental mechanism for orchestrating and managing function execution flow.
*   **Prerequisites**: None. This is the starting point.
*   **Estimated Time**: 4 hours
*   **Core Concepts**:
    1.  Primitive Data Types (Number, String, Boolean, Null, Undefined, Symbol, BigInt)
    2.  Value vs. Reference Semantics (Introduction)
    3.  Immutability of Primitives
    4.  Variable Declarations (`var`, `let`, `const`)
    5.  Scope (Global, Function, Block)
    6.  Hoisting and the Temporal Dead Zone (TDZ)
    7.  Memory Allocation: Stack vs. Heap
    8.  The Call Stack and Execution Context
*   **Exercise Count & Types**:
    *   **Count**: ~15 exercises
    *   **Types**:
        *   **Prediction (50%)**: Predict the output of code snippets to test mental models of execution, scope, and memory.
        *   **Implementation (30%)**: Write small pieces of code to demonstrate understanding of variable declaration and types.
        *   **Debugging (20%)**: Identify and fix common errors related to scope, hoisting, and type misuse.


---

### **Module 2: Control Flow & Operators - Directing Program Logic**

*   **Description**: This module systematically examines the fundamental mechanisms by which JavaScript programs make decisions and repeat actions, focusing on the direct, step-by-step execution implications of each construct.
*   **Learning Objectives**:
    1.  Master the various types of operators, understanding their precedence, associativity, and impact on data manipulation.
    2.  Implement conditional logic using `if/else if/else` and `switch` statements, precisely tracing their execution paths.
    3.  Control program flow using `while`, `do...while`, and `for` loops, emphasizing manual iteration techniques.
    4.  Perform array manipulations exclusively using fundamental loop constructs and direct index access, without relying on higher-order array methods.
*   **Prerequisites**: Module 1
*   **Estimated Time**: 5 hours
*   **Core Concepts**:
    1.  Arithmetic, Assignment, and Comparison Operators
    2.  Strict Equality (`===`) vs. Loose Equality (`==`)
    3.  Logical Operators (`&&`, `||`, `!`) and Short-Circuiting
    4.  Ternary Operator
    5.  Conditional Statements (`if/else`, `switch`)
    6.  Looping Constructs (`for`, `while`, `do...while`)
    7.  Manual Array Iteration and Manipulation (simulating `push`, `pop`, `filter`, etc.)
*   **Exercise Count & Types**:
    *   **Count**: ~18 exercises
    *   **Types**:
        *   **Implementation (60%)**: Write functions that manually replicate array methods and solve problems using loops and conditionals.
        *   **Prediction (30%)**: Trace the execution of complex loops and nested conditional logic.
        *   **Refactoring (10%)**: Convert `if/else` chains to `switch` statements or vice-versa.

---

### **Module 3: Functions & Scope - Building Reusable Logic**

*   **Description**: This module explores functions as the primary mechanism for abstracting and reusing code, with a particular focus on their execution context, parameter handling, and the profound concept of closures and their memory implications.
*   **Learning Objectives**:
    1.  Differentiate between function declarations and function expressions, understanding their respective hoisting behaviors.
    2.  Comprehend how parameters are passed, distinguishing between pass-by-value (primitives) and pass-by-reference (objects).
    3.  Master the concept of function scope and the lexical environment as the basis for closures.
    4.  Understand closures: how inner functions "remember" their outer scope and the associated memory implications.
    5.  Utilize Immediately Invoked Function Expressions (IIFEs) to create private scopes.
*   **Prerequisites**: Module 1, Module 2
*   **Estimated Time**: 6 hours
*   **Core Concepts**:
    1.  Function Declarations vs. Function Expressions
    2.  Hoisting of Functions
    3.  Parameters and Arguments
    4.  Pass-by-Value vs. Pass-by-Reference
    5.  Return Values
    6.  Lexical Scoping
    7.  Closures and Private State
    8.  Immediately Invoked Function Expressions (IIFEs)
*   **Exercise Count & Types**:
    *   **Count**: ~15 exercises
    *   **Types**:
        *   **Implementation (50%)**: Create functions that demonstrate closure (e.g., counters, factories) and use IIFEs.
        *   **Prediction (40%)**: Predict the output of code involving closures, scope chains, and pass-by-reference mutations.
        *   **Conceptual (10%)**: Write explanations of how closures affect memory.

---

### **Module 4: Objects & Arrays - Structured Data**

*   **Description**: This module delves into JavaScript's primary data structures, objects and arrays, emphasizing their underlying implementation as dynamic collections and reinforcing manual manipulation techniques.
*   **Learning Objectives**:
    1.  Understand JavaScript objects as dynamic collections of key-value pairs and grasp the implications of their reference semantics.
    2.  Comprehend the true nature of JavaScript arrays as special objects with numeric keys and their sparse characteristics.
    3.  Master manual array manipulation techniques using direct index access and loops.
    4.  Accurately differentiate between `for...of` and `for...in` loops and apply them appropriately.
*   **Prerequisites**: Module 1, Module 2, Module 3
*   **Estimated Time**: 5 hours
*   **Core Concepts**:
    1.  Object Literals
    2.  Property Access (Dot vs. Bracket Notation)
    3.  Adding, Modifying, and Deleting Properties
    4.  Object Reference Semantics and Mutation
    5.  Arrays as Objects (Numeric Keys, `length` property)
    6.  Sparse Arrays
    7.  Iteration: `for...of` for values vs. `for...in` for keys
*   **Exercise Count & Types**:
    *   **Count**: ~18 exercises
    *   **Types**:
        *   **Implementation (60%)**: Write functions that manually manipulate objects and arrays (e.g., deep copy, reverse array in-place).
        *   **Prediction (30%)**: Trace how object mutations affect different references.
        *   **Debugging (10%)**: Fix issues arising from incorrect loop choices (`for...in` on an array) or misunderstanding of references.

---

### **Module 5: Runtime Deep Dive - The Event Loop & Async**

*   **Description**: This module uncovers the single-threaded nature of JavaScript and the sophisticated mechanism of the Event Loop, which enables non-blocking asynchronous operations. It also delves into automatic memory management via garbage collection.
*   **Learning Objectives**:
    1.  Understand JavaScript's single-threaded execution model and the role of the Call Stack.
    2.  Describe the components of the Event Loop (Call Stack, Web APIs, Task Queue, Microtask Queue) and their interplay.
    3.  Accurately predict the execution order of synchronous code, microtasks (Promises), and macrotasks (`setTimeout`).
    4.  Grasp the core principles of garbage collection (Mark-and-Sweep, reachability).
    5.  Recognize common scenarios that can lead to memory leaks.
*   **Prerequisites**: All previous modules.
*   **Estimated Time**: 6 hours
*   **Core Concepts**:
    1.  Single-Threaded Execution Model
    2.  The Event Loop
    3.  Call Stack, Web APIs, Task Queue (Macrotasks), Microtask Queue
    4.  Execution Order: Sync > Microtask > Macrotask
    5.  Introduction to Asynchronous Callbacks (`setTimeout`)
    6.  Introduction to Promises (`.then` as a microtask)
    7.  Garbage Collection: Mark-and-Sweep Algorithm
    8.  Memory Leaks (Closures, Event Listeners)
*   **Exercise Count & Types**:
    *   **Count**: ~15 exercises
    *   **Types**:
        *   **Prediction (80%)**: Given complex scenarios involving `setTimeout`, Promises, and synchronous code, predict the exact console output.
        *   **Conceptual (20%)**: Explain garbage collection concepts and identify potential memory leaks in code snippets.

---

### **Module 6: Introduction to TypeScript**

*   **Description**: This module introduces TypeScript as a superset of JavaScript, focusing on its primary purpose: adding static type checking to improve code robustness and developer experience, while critically examining its compilation process.
*   **Learning Objectives**:
    1.  Define TypeScript's role as a superset of JavaScript and articulate its benefits.
    2.  Understand the TypeScript compilation process (`tsc`) and the concept of "type stripping."
    3.  Apply basic type annotations for primitives (`string`, `number`, `boolean`) and special types (`any`, `unknown`, `void`).
    4.  Recognize when TypeScript can automatically infer types versus when explicit annotations are needed.
    5.  Correctly apply type annotations to arrays.
*   **Prerequisites**: All previous modules.
*   **Estimated Time**: 4 hours
*   **Core Concepts**:
    1.  What is TypeScript? (Superset of JS)
    2.  The `tsc` Compiler and `tsconfig.json`
    3.  Type Stripping: The Compile-Time vs. Runtime Divide
    4.  Basic Type Annotations
    5.  Type Inference
    6.  Special Types: `any`, `unknown`, `void`, `null`, `undefined`
    7.  Typing Arrays (`string[]` or `Array<string>`)
*   **Exercise Count & Types**:
    *   **Count**: ~15 exercises
    *   **Types**:
        *   **Implementation (60%)**: Add type annotations to existing JavaScript code.
        *   **Debugging (30%)**: Fix TypeScript compiler errors by correcting type annotations.
        *   **Execution (10%)**: Compile TypeScript files and inspect the JavaScript output to observe type stripping.

---

### **Module 7: Advanced TypeScript Types**

*   **Description**: This module delves into TypeScript's more advanced type system features, including structural typing with interfaces, named constants with enums, and object-oriented programming constructs with classes.
*   **Learning Objectives**:
    1.  Utilize interfaces to define object shapes, including optional and readonly properties.
    2.  Understand the key differences and use cases for `type` aliases versus `interface`.
    3.  Define and use numeric, string, and `const` enums, analyzing how each compiles to JavaScript.
    4.  Implement OOP concepts using TypeScript classes (fields, constructors, methods, inheritance).
    5.  Comprehend how TypeScript classes compile down to JavaScript's prototype-based inheritance model.
*   **Prerequisites**: Module 6
*   **Estimated Time**: 6 hours
*   **Core Concepts**:
    1.  Interfaces (Object Shapes, Optional/Readonly Properties)
    2.  Type Aliases
    3.  `interface` vs. `type`
    4.  Union Types (`|`) and Intersection Types (`&`)
    5.  Enums (Numeric, String, and Const)
    6.  Classes (Fields, Constructor, Methods, Accessors)
    7.  Inheritance (`extends`, `super()`)
    8.  How Classes Compile to Prototypes
*   **Exercise Count & Types**:
    *   **Count**: ~20 exercises
    *   **Types**:
        *   **Implementation (70%)**: Build small systems using classes, interfaces, and enums to model real-world scenarios.
        *   **Comparison (20%)**: Refactor code from using a `type` to an `interface` (or vice-versa) and explain the trade-offs.
        *   **Execution (10%)**: Compile files with enums and classes to inspect the generated JavaScript.

---

### **Module 8: Runtime Environments**

*   **Description**: This module provides a critical examination of the key distinctions and commonalities between major JavaScript runtimes, focusing on their impact on code execution and developer experience.
*   **Learning Objectives**:
    1.  Identify the fundamental characteristics of Node.js, Bun, and browser environments.
    2.  Understand the differences in global objects (`window`, `global`, `globalThis`).
    3.  Differentiate between CommonJS and ES Modules and their loading mechanisms.
    4.  Compare the behavior of common built-in APIs (`fetch`, `fs`) across runtimes.
*   **Prerequisites**: All previous modules.
*   **Estimated Time**: 4 hours
*   **Core Concepts**:
    1.  Runtime Overview (Node.js, Bun, Browser)
    2.  JavaScript Engines (V8, JavaScriptCore)
    3.  Global Objects (`window`, `global`, `globalThis`)
    4.  Runtime-Specific Globals (`process`, `__dirname`)
    5.  Module Systems: CommonJS (`require`) vs. ES Modules (`import`)
    6.  Bun's Hybrid Module Approach
    7.  Built-in APIs: `fetch`
    8.  Server-Side APIs: `fs` (File System)
*   **Exercise Count & Types**:
    *   **Count**: ~12 exercises
    *   **Types**:
        *   **Execution & Observation (80%)**: Run the same code in Node.js, Bun, and a browser to observe and document differences in output, global variables, and API availability.
        *   **Implementation (20%)**: Write a simple script that uses a runtime-specific API like `fs` to read a file.


---

## 4. Exercise Template Structure

To ensure consistency and a focused learning experience, every `.ts` exercise file will follow this standard template.

```typescript
/**
 * @file m<module_number>-<exercise_number>-<concept-name>.ts
 * @author Your Name <you@example.com>
 * @date YYYY-MM-DD
 *
 * @description A brief, one-sentence summary of the exercise's purpose.
 * This section provides a more detailed (2-4 lines) explanation of the core
 * concept being demonstrated, including its relevance and importance in the
 * broader context of JavaScript/TypeScript.
 */

// @learning-objective: A clear, single-sentence statement of what the student should be able to do after completing the exercise.

// -----------------------------------------------------------------------------
// Instructions
// -----------------------------------------------------------------------------
// 1. Read the 'Code Demonstration' section to understand the concept.
// 2. Predict the output of the `console.log` statements.
// 3. Complete the 'Student Exercise' section by implementing the required logic.
// 4. Run the file using `bun run <path_to_file>` or `node <path_to_js_file>`
//    and compare your prediction with the actual output.
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Code Demonstration
// -----------------------------------------------------------------------------
// This section contains clear, executable code that directly demonstrates the
// concept. It is heavily commented to explain each step of the process.

console.log("--- Code Demonstration ---");
// Example code goes here...

// -----------------------------------------------------------------------------
// Student Exercise
// -----------------------------------------------------------------------------
// This section presents a problem or a task for the student to solve. It may
// involve filling in a function, fixing a bug, or writing new code from scratch.

console.log("\n--- Student Exercise ---");
// Student's code goes here...

// -----------------------------------------------------------------------------
// Expected Output
// -----------------------------------------------------------------------------
// A commented-out block showing the exact output the student's terminal should
// display after correctly completing the exercise. This provides immediate
// feedback for self-assessment.
/*
--- Code Demonstration ---
(Demonstration output here)

--- Student Exercise ---
(Correct exercise output here)
*/
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Common Mistakes & Tips
// -----------------------------------------------------------------------------
// - Mistake 1: A common pitfall related to the concept (e.g., "Confusing `==` with `===` can lead to unexpected type coercion.").
// - Tip 1: A helpful hint or best practice (e.g., "Always use `===` for comparisons unless you have a specific reason for type coercion.").
// -----------------------------------------------------------------------------
```

## 5. Progression Map

This map illustrates the intended learning path, dependencies between modules, and key milestones. The course is designed to be strictly linear to ensure foundational concepts are mastered before advancing.

```mermaid
graph TD
    subgraph "JavaScript Fundamentals"
        M1["M1: JS Core<br/>(Primitives, Memory, Stack)"]
        M2["M2: Control Flow & Operators<br/>(Loops, Conditionals)"]
        M3["M3: Functions & Scope<br/>(Closures, Pass-by-Reference)"]
        M4["M4: Objects & Arrays<br/>(Manual Manipulation)"]
    end

    subgraph "Runtime & Asynchronicity"
        M5["M5: Runtime Deep Dive<br/>(Event Loop, GC)"]
    end

    subgraph "TypeScript Layer"
        M6["M6: Intro to TypeScript<br/>(Types, Compilation)"]
        M7["M7: Advanced Types<br/>(Interfaces, Classes, Enums)"]
    end

    subgraph "Ecosystem & Runtimes"
        M8["M8: Runtime Environments<br/>(Node, Bun, Browser)"]
    end

    %% Dependencies
    M1 --> M2
    M2 --> M3
    M3 --> M4
    M4 --> M5

    M5 --> M6

    M6 --> M7
    M7 --> M8

    %% Milestones
    style M4 fill:#f9f,stroke:#333,stroke-width:2px
    style M5 fill:#ccf,stroke:#333,stroke-width:2px
    style M7 fill:#9f9,stroke:#333,stroke-width:2px
    style M8 fill:#f96,stroke:#333,stroke-width:2px

    classDef milestone fill:#f9f,stroke:#333,stroke-width:2px
```

### Progression Milestones:

1.  **End of M4 (JS Mastery)**: The student has a solid, low-level understanding of core JavaScript. They can manipulate data structures manually and have a strong mental model of scope and functions.
2.  **End of M5 (Runtime Guru)**: The student understands *how* JavaScript executes code asynchronously. They can predict the order of operations in complex async scenarios and are aware of memory management.
3.  **End of M7 (TypeScript Proficiency)**: The student is proficient in using TypeScript's type system to build robust, well-structured applications using interfaces, classes, and other advanced features.
4.  **End of M8 (Ecosystem Ready)**: The student is aware of the different JavaScript runtimes and can write code that is mindful of its execution environment.

## 6. Implementation Guidelines

These guidelines ensure consistency, quality, and adherence to the course philosophy across all content.

*   **Code Style**:
    *   Follow a standard, modern style (e.g., Prettier with default settings).
    *   Use 4-space indentation for readability.
    *   Use semicolons.
    *   Prefer single quotes for strings unless template literals are needed.
*   **Comment Density**:
    *   **High**: Every logical block of code in the "Code Demonstration" section must be preceded by a comment explaining its purpose.
    *   **Clarity over Conciseness**: Comments should explain the "why" as much as the "what."
    *   Use JSDoc-style comments for file headers and functions.
*   **Complexity Progression**:
    *   **Intra-Module**: Exercises within a module should build on each other, starting with simple prediction and moving to more complex implementation.
    *   **Inter-Module**: Concepts from previous modules are considered prerequisite knowledge and can be used without re-explanation in later modules.
*   **Output/Feedback Requirements**:
    *   Every exercise file must be executable and produce console output.
    *   The `console.log` statements should be descriptive (e.g., `console.log("Mutated object:", myObject);`).
    *   The "Expected Output" section is mandatory and must be accurate.
*   **Error Handling Approach**:
    *   For the most part, exercises should focus on the "happy path" to avoid cognitive overload.
    *   Where error handling is the core concept (e.g., `try...catch`), it should be explicitly taught.
    *   TypeScript compiler errors are a key part of the learning process in Modules 6 and 7. Exercises should be designed to intentionally cause and then fix these errors.


---

## 7. Sample Exercise Specifications

This section provides three complete exercise examples (beginner, intermediate, advanced) to serve as a concrete reference for content creation. Each example is presented as if it were the actual exercise file.

---

### **Beginner Example**

```typescript
/**
 * @file m1-04-stack-vs-heap.ts
 * @author Your Name <you@example.com>
 * @date 2025-08-14
 *
 * @description This exercise demonstrates the fundamental difference between stack and heap memory allocation in JavaScript.
 * It visually contrasts how primitive types (stored on the stack) are copied by value,
 * while objects (stored on the heap) are copied by reference.
 */

// @learning-objective: Be able to predict how changes to a variable will affect another variable based on whether the data is a primitive or an object.

// -----------------------------------------------------------------------------
// Instructions
// -----------------------------------------------------------------------------
// 1. Read the 'Code Demonstration' section to understand the concept.
// 2. Predict the output of all `console.log` statements.
// 3. Complete the 'Student Exercise' section.
// 4. Run the file and compare your prediction with the actual output.
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Code Demonstration
// -----------------------------------------------------------------------------
console.log("--- Code Demonstration ---");

// Part 1: Primitives on the Stack (Copy by Value)
let scoreA = 100;
let scoreB = scoreA; // The value 100 is COPIED from scoreA to scoreB.

console.log(`Initial scores: scoreA = ${scoreA}, scoreB = ${scoreB}`);

scoreB = 95; // This changes only scoreB's value. scoreA is unaffected.
console.log(`After changing scoreB: scoreA = ${scoreA}, scoreB = ${scoreB}`);


// Part 2: Objects on the Heap (Copy by Reference)
let playerA = { name: "Alice", score: 100 };
// A REFERENCE (memory address) to the object is COPIED to playerB.
// Both variables now point to the SAME object on the heap.
let playerB = playerA;

console.log(`\nInitial players: playerA.name = ${playerA.name}, playerB.name = ${playerB.name}`);

// Mutating the object through playerB's reference...
playerB.name = "Bob";
// ...affects the single object that both variables point to.
console.log(`After changing playerB.name: playerA.name = ${playerA.name}, playerB.name = ${playerB.name}`);


// -----------------------------------------------------------------------------
// Student Exercise
// -----------------------------------------------------------------------------
console.log("\n--- Student Exercise ---");

let bookA = { title: "The Hobbit", pages: 310 };
let bookB = bookA;
let bookC = { title: "The Hobbit", pages: 310 };

// TODO: Predict the output of the following console.log statements.
// Write your predictions in the comments.

// Prediction for bookB.title:
console.log(`1. bookB.title: ${bookB.title}`);

// Prediction for bookA === bookB:
console.log(`2. Is bookA the same object as bookB? ${bookA === bookB}`);

// Prediction for bookA === bookC:
console.log(`3. Is bookA the same object as bookC? ${bookA === bookC}`);

bookA.pages = 320; // Mutate the object using the bookA reference

// Prediction for bookB.pages:
console.log(`4. After mutation, bookB.pages: ${bookB.pages}`);

// Prediction for bookC.pages:
console.log(`5. After mutation, bookC.pages: ${bookC.pages}`);


// -----------------------------------------------------------------------------
// Expected Output
// -----------------------------------------------------------------------------
/*
--- Code Demonstration ---
Initial scores: scoreA = 100, scoreB = 100
After changing scoreB: scoreA = 100, scoreB = 95

Initial players: playerA.name = Alice, playerB.name = Alice
After changing playerB.name: playerA.name = Bob, playerB.name = Bob

--- Student Exercise ---
1. bookB.title: The Hobbit
2. Is bookA the same object as bookB? true
3. Is bookA the same object as bookC? false
4. After mutation, bookB.pages: 320
5. After mutation, bookC.pages: 310
*/
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Common Mistakes & Tips
// -----------------------------------------------------------------------------
// - Mistake: Thinking that `{ a: 1 } === { a: 1 }` is true. They are two separate objects in memory, so their references are different.
// - Tip: The `===` operator checks for reference equality when used on objects. It checks if two variables point to the exact same location in memory.
// -----------------------------------------------------------------------------
```

---

### **Intermediate Example**

```typescript
/**
 * @file m3-08-closure-privacy.ts
 * @author Your Name <you@example.com>
 * @date 2025-08-14
 *
 * @description This exercise demonstrates how closures can be used to create private state and public methods.
 * It implements a counter using an Immediately Invoked Function Expression (IIFE) to encapsulate
 * the internal `count` variable, exposing only the necessary control functions.
 */

// @learning-objective: Be able to create a function that uses a closure to maintain a private state that can only be manipulated through a public API.

// -----------------------------------------------------------------------------
// Instructions
// -----------------------------------------------------------------------------
// 1. Read the 'Code Demonstration' to see how a closure can protect a variable.
// 2. Predict the output of the demonstration.
// 3. Complete the 'Student Exercise' by creating a `safeDepositBox` object with private items and public methods.
// 4. Run the file and verify your implementation against the 'Expected Output'.
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Code Demonstration
// -----------------------------------------------------------------------------
console.log("--- Code Demonstration: Private Counter ---");

const counter = (function() {
  let privateCount = 0; // This variable is "private" to the IIFE's scope.

  // The returned object's methods form closures over `privateCount`.
  return {
    increment: () => {
      privateCount++;
      console.log(`Count is now ${privateCount}`);
    },
    getValue: () => {
      return privateCount;
    }
  };
})();

// We can only interact with `privateCount` through the public methods.
counter.increment();
counter.increment();
console.log(`Final value from getValue(): ${counter.getValue()}`);
// console.log(counter.privateCount); // This would be undefined, as `privateCount` is not accessible.


// -----------------------------------------------------------------------------
// Student Exercise
// -----------------------------------------------------------------------------
console.log("\n--- Student Exercise: Safe Deposit Box ---");

// TODO: Implement the safeDepositBox using the IIFE/closure pattern.
// It should have:
// - A private `items` array, initialized with ["gold watch", "passport"].
// - A public `addItem(item)` method that adds a new item to the array.
// - A public `getItems()` method that returns a *copy* of the items array,
//   to prevent external code from mutating the original private array.
// - A public `checkItem(item)` method that returns true if the item is in the
//   array, and false otherwise.

const safeDepositBox = (function() {
  // Student implementation here
  const privateItems = ["gold watch", "passport"];

  return {
    addItem: function(item) {
      privateItems.push(item);
      console.log(`Added "${item}" to the box.`);
    },
    getItems: function() {
      // Return a copy to prevent mutation of the original array
      return [...privateItems];
    },
    checkItem: function(item) {
      for (let i = 0; i < privateItems.length; i++) {
        if (privateItems[i] === item) {
          return true;
        }
      }
      return false;
    }
  };
})();


// Verification
console.log(`Initial items: ${JSON.stringify(safeDepositBox.getItems())}`);
safeDepositBox.addItem("diamond ring");
console.log(`Current items: ${JSON.stringify(safeDepositBox.getItems())}`);
console.log(`Is "passport" in the box? ${safeDepositBox.checkItem("passport")}`);
console.log(`Is "silver coin" in the box? ${safeDepositBox.checkItem("silver coin")}`);

// Attempt to mutate the private state from outside
let itemsCopy = safeDepositBox.getItems();
itemsCopy.push("stolen item");
console.log(`Mutated copy: ${JSON.stringify(itemsCopy)}`);
console.log(`Original items are safe: ${JSON.stringify(safeDepositBox.getItems())}`);


// -----------------------------------------------------------------------------
// Expected Output
// -----------------------------------------------------------------------------
/*
--- Code Demonstration: Private Counter ---
Count is now 1
Count is now 2
Final value from getValue(): 2

--- Student Exercise: Safe Deposit Box ---
Initial items: ["gold watch","passport"]
Added "diamond ring" to the box.
Current items: ["gold watch","passport","diamond ring"]
Is "passport" in the box? true
Is "silver coin" in the box? false
Mutated copy: ["gold watch","passport","diamond ring","stolen item"]
Original items are safe: ["gold watch","passport","diamond ring"]
*/
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Common Mistakes & Tips
// -----------------------------------------------------------------------------
// - Mistake: Returning the private array directly (`return privateItems;`) from `getItems()`. This would allow external code to mutate the internal state.
// - Tip: Use the spread syntax (`[...privateItems]`) or `privateItems.slice()` to create a shallow copy of an array, protecting the original.
// -----------------------------------------------------------------------------
```

---

### **Advanced Example**

```typescript
/**
 * @file m7-15-class-compilation.ts
 * @author Your Name <you@example.com>
 * @date 2025-08-14
 *
 * @description This exercise demonstrates how TypeScript classes, including inheritance, are compiled into JavaScript's prototype-based model.
 * It highlights that `class` is syntactic sugar over constructor functions and prototypes.
 */

// @learning-objective: Be able to explain how a TypeScript `class` with `extends` is represented in the compiled JavaScript output using constructor functions and prototype chaining.

// -----------------------------------------------------------------------------
// Instructions
// -----------------------------------------------------------------------------
// 1. Read the `Vehicle` and `Car` class definitions.
// 2. Predict what the compiled JavaScript for these classes will look like.
//    Think about constructor functions and `prototype`.
// 3. Compile this file using `tsc m7-15-class-compilation.ts`.
// 4. Open the generated `.js` file and compare it with your prediction.
// 5. Complete the 'Student Exercise' by explaining the key parts of the compiled output.
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Code Demonstration
// -----------------------------------------------------------------------------
console.log("--- Code Demonstration ---");

interface IVehicle {
    start(): void;
}

class Vehicle implements IVehicle {
    constructor(protected wheels: number) {}

    start(): void {
        console.log(`Vehicle with ${this.wheels} wheels is starting.`);
    }
}

class Car extends Vehicle {
    constructor(public make: string, public model: string) {
        super(4); // Call the parent constructor
    }

    // Override the parent method
    start(): void {
        console.log(`Starting the ${this.make} ${this.model}...`);
        super.start(); // Call the parent's start method
    }
}

const myCar = new Car("Toyota", "Camry");
myCar.start();


// -----------------------------------------------------------------------------
// Student Exercise
// -----------------------------------------------------------------------------
console.log("\n--- Student Exercise ---");

// After compiling this file, inspect the generated `.js` file and answer
// the following questions in comments here.

// 1. How is the `Vehicle` class represented in the compiled JS?
//    (Look for a constructor function).
//    Your Answer:

// 2. Where is the `start` method of the `Vehicle` class attached?
//    (Look for the `.prototype` property).
//    Your Answer:

// 3. How is the inheritance from `Vehicle` to `Car` implemented in the JS?
//    (Look for helper functions like `__extends` or `Object.create`).
//    Your Answer:

// 4. How is the `super(4)` call from the `Car` constructor represented?
//    (Look for a call to the parent constructor function).
//    Your Answer:


// -----------------------------------------------------------------------------
// Expected Output
// -----------------------------------------------------------------------------
/*
--- Code Demonstration ---
Starting the Toyota Camry...
Vehicle with 4 wheels is starting.

--- Student Exercise ---
(No output from this section, the exercise is to analyze the compiled file)
*/
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Common Mistakes & Tips
// -----------------------------------------------------------------------------
// - Mistake: Assuming `class` creates a new, distinct "type" of thing in JavaScript at runtime. It's still just objects and functions.
// - Tip: The compiled output can look complex, but focus on the core patterns: a function for the class, `YourClass.prototype.yourMethod` for methods, and helper logic for `extends`.
// -----------------------------------------------------------------------------
```
